from rest_framework import generics, status, serializers
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.contrib.auth.models import User
from accounts.models import UserProfile
from django.core.mail import send_mail
from django.conf import settings
from .models import CartItem, Order, OrderItem, Enrollment, Coupon, InstallmentSchedule
from .serializers import CartItemSerializer
from courses.models import Course, Batch
from books.models import Book
import uuid
import secrets
import string
from .utils import PaystationService, find_best_bundle
from utils.meta_api import send_fb_purchase

import logging
logger = logging.getLogger(__name__)

class CartView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        items = CartItem.objects.filter(user=request.user)
        
        # 🏹 DYNAMIC BUNDLE LOGIC
        book_ids = [i.book.id for i in items if i.item_type == 'BOOK' and i.book]
        course_ids = [i.course.id for i in items if i.item_type == 'COURSE' and i.course]
        
        best_bundle = find_best_bundle(book_ids, course_ids)
        bundle_savings = float(best_bundle.savings) if best_bundle else 0
        
        serializer = CartItemSerializer(items, many=True, context={'request': request})
        requires_shipping = any(item.requires_shipping for item in items)
        
        return Response({
            "items": serializer.data,
            "requires_shipping": requires_shipping,
            "applied_bundle": {
                "id": best_bundle.id,
                "title": best_bundle.title,
                "savings": bundle_savings
            } if best_bundle else None,
            "bundle_savings": bundle_savings
        })

    def post(self, request):
        item_type = request.data.get('item_type')
        item_id = request.data.get('item_id')
        
        if not item_type or not item_id:
            return Response({"detail": "item_type and item_id required"}, status=status.HTTP_400_BAD_REQUEST)
            
        course = None
        batch = None
        book = None
        
        if item_type == 'COURSE':
            try:
                course = Course.objects.get(id=item_id)
            except Course.DoesNotExist:
                return Response({"detail": "Course not found"}, status=status.HTTP_404_NOT_FOUND)
        elif item_type == 'BATCH':
            try:
                batch = Batch.objects.get(id=item_id)
            except Batch.DoesNotExist:
                return Response({"detail": "Batch not found"}, status=status.HTTP_404_NOT_FOUND)
        elif item_type == 'BOOK':
            try:
                book = Book.objects.get(id=item_id)
            except Book.DoesNotExist:
                return Response({"detail": "Book not found"}, status=status.HTTP_404_NOT_FOUND)
        elif item_type == 'BUNDLE':
            from bundles.models import Bundle
            try:
                bundle_obj = Bundle.objects.get(id=item_id)
                # 🏹 UNIFIED CART LOGIC: Expand bundle into individual items
                created_items = []
                
                # Add all books from the bundle
                for b in bundle_obj.books.all():
                    if not CartItem.objects.filter(user=request.user, item_type='BOOK', book=b).exists():
                        new_item = CartItem.objects.create(user=request.user, item_type='BOOK', book=b)
                        created_items.append(new_item)
                
                # Add all courses from the bundle
                for c in bundle_obj.courses.all():
                    if not CartItem.objects.filter(user=request.user, item_type='COURSE', course=c).exists():
                        new_item = CartItem.objects.create(user=request.user, item_type='COURSE', course=c)
                        created_items.append(new_item)
                
                if not created_items:
                    return Response({"detail": "All items from this bundle are already in your cart"}, status=status.HTTP_400_BAD_REQUEST)
                
                return Response({"detail": f"Added {len(created_items)} items from {bundle_obj.title}"}, status=status.HTTP_201_CREATED)
                
            except Bundle.DoesNotExist:
                return Response({"detail": "Bundle not found"}, status=status.HTTP_404_NOT_FOUND)
                
        # Handle individual items (Course, Batch, Book)
        if CartItem.objects.filter(user=request.user, item_type=item_type, course=course, batch=batch, book=book).exists():
            return Response({"detail": "Already in cart"}, status=status.HTTP_400_BAD_REQUEST)
            
        item = CartItem.objects.create(
            user=request.user,
            item_type=item_type,
            course=course,
            batch=batch,
            book=book
        )
        serializer = CartItemSerializer(item, context={'request': request})
        return Response(serializer.data, status=status.HTTP_201_CREATED)

class CartItemDeleteView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):
        try:
            item = CartItem.objects.get(pk=pk, user=request.user)
            item.delete()
            return Response(status=status.HTTP_204_NO_CONTENT)
        except CartItem.DoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)

class CartClearView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request):
        CartItem.objects.filter(user=request.user).delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

class ValidatePromoCodeView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        code = request.data.get('code')
        cart_items = request.data.get('cart_items', []) # expect list of {item_id, item_type}
        
        if not code:
            return Response({"valid": False, "message": "Code is required"}, status=status.HTTP_400_BAD_REQUEST)
            
        try:
            coupon = Coupon.objects.prefetch_related('courses', 'books').get(code=code)
        except Coupon.DoesNotExist:
            return Response({"valid": False, "message": "Invalid promo code"}, status=status.HTTP_404_NOT_FOUND)
            
        valid, message = coupon.is_valid()
        if not valid:
            return Response({"valid": False, "message": message}, status=status.HTTP_400_BAD_REQUEST)
            
        # Calculate discount
        discount_amount = 0
        applicable_total = 0
        found_applicable_item = False
        
        has_restrictions = coupon.courses.exists() or coupon.books.exists()
        
        for item in cart_items:
            item_type = item.get('item_type')
            item_id = item.get('item_id')
            item_price = 0
            is_applicable = not has_restrictions
            
            try:
                if item_type == 'COURSE':
                    obj = Course.objects.get(id=item_id)
                    item_price = obj.final_price
                    if has_restrictions and coupon.courses.filter(id=item_id).exists():
                        is_applicable = True
                elif item_type == 'BATCH':
                    obj = Batch.objects.get(id=item_id)
                    item_price = obj.discounted_price or obj.price
                    # Batches follow course restrictions if applicable
                    if has_restrictions and obj.course and coupon.courses.filter(id=obj.course.id).exists():
                        is_applicable = True
                elif item_type == 'BOOK':
                    obj = Book.objects.get(id=item_id)
                    item_price = obj.final_price
                    if has_restrictions and coupon.books.filter(id=item_id).exists():
                        is_applicable = True
                elif item_type == 'BUNDLE':
                    from bundles.models import Bundle
                    obj = Bundle.objects.get(id=item_id)
                    item_price = obj.bundle_price
                    is_applicable = not has_restrictions # Bundles usually standard applicable if no constraints
                
                if is_applicable:
                    applicable_total += item_price
                    found_applicable_item = True
            except:
                continue
                
        if has_restrictions and not found_applicable_item:
            return Response({"valid": False, "message": "This code is not valid for the items in your cart"}, status=status.HTTP_400_BAD_REQUEST)
            
        # Check min purchase
        if coupon.min_purchase > 0 and applicable_total < coupon.min_purchase:
            return Response({
                "valid": False, 
                "message": f"Minimum purchase of ৳{coupon.min_purchase} required for this code"
            }, status=status.HTTP_400_BAD_REQUEST)
            
        if coupon.discount_type == 'PERCENTAGE':
            discount_amount = (applicable_total * coupon.discount_value) / 100
        else: # FIXED
            discount_amount = coupon.discount_value
            
        return Response({
            "valid": True,
            "discount_amount": float(discount_amount),
            "discount_type": coupon.discount_type,
            "discount_value": float(coupon.discount_value),
            "code": coupon.code
        })

class CheckoutView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        user = request.user if request.user.is_authenticated else None
        data = request.data
        
        email = data.get('email')
        name = data.get('shipping_name', 'Customer')
        
        # Calculate shipping requirement server-side
        cart_items_data = [] # For guests
        cart_items_db = [] # For authenticated users
        requires_shipping = False
        
        if user:
            cart_items_db = CartItem.objects.filter(user=user)
            requires_shipping = any(item.requires_shipping for item in cart_items_db)
            if not cart_items_db.exists():
                return Response({"message": "Cart is empty"}, status=status.HTTP_400_BAD_REQUEST)
        else:
            if not email:
                return Response({"message": "Email is required for guest checkout"}, status=status.HTTP_400_BAD_REQUEST)
            cart_items_data = data.get('cart_items', [])
            if not cart_items_data:
                return Response({"message": "Cart is empty"}, status=status.HTTP_400_BAD_REQUEST)
            
            # Check requires_shipping for guest items
            for item in cart_items_data:
                if item.get('item_type') == 'BOOK':
                    try:
                        book = Book.objects.get(id=item.get('item_id'))
                        if book.product_type == 'PHYSICAL':
                            requires_shipping = True
                            break
                    except:
                        continue
                elif item.get('item_type') == 'BUNDLE':
                    from bundles.models import Bundle
                    try:
                        bundle = Bundle.objects.get(id=item.get('item_id'))
                        if any(b.product_type == 'PHYSICAL' for b in bundle.books.all()):
                            requires_shipping = True
                            break
                    except:
                        continue

        # 🛡️ GUEST USER CREATION: Create account and SEND EMAIL IMMEDIATELY
        if not user:
            user = User.objects.filter(email=email).first()
            if not user:
                import secrets
                password = "".join(secrets.choice("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789") for _ in range(10))
                user = User.objects.create_user(username=email, email=email, password=password)
                try:
                    profile, created = UserProfile.objects.get_or_create(user=user)
                    if created:
                        profile.name = name
                        profile.save()
                except Exception as e:
                    logger.error(f"Failed to create profile: {str(e)}")
                
                # 🚀 Send Login Credentials Email Immediately
                try:
                    from django.core.mail import EmailMultiAlternatives
                    from django.template.loader import render_to_string
                    from django.utils.html import strip_tags
                    
                    subject = 'Welcome to GradLeap - Your Account Details'
                    html_content = render_to_string('emails/account_details.html', {
                        'email': email,
                        'password': password
                    })
                    text_content = strip_tags(html_content)
                    
                    email_msg = EmailMultiAlternatives(subject, text_content, settings.DEFAULT_FROM_EMAIL, [email])
                    email_msg.attach_alternative(html_content, "text/html")
                    email_msg.send(fail_silently=False) # Turned off for debugging
                    logger.info(f"✅ SUCCESS: Welcome email sent to {email}")
                except Exception as e:
                    logger.error(f"❌ ERROR: Failed to send welcome email to {email}: {str(e)}")
            else:
                logger.info(f"ℹ️ INFO: User {email} already exists. Sending 'Order Started' professional reminder.")
                try:
                    from django.core.mail import EmailMultiAlternatives
                    from django.template.loader import render_to_string
                    from django.utils.html import strip_tags

                    subject = 'GradLeap Order Initiated'
                    context = {
                        'email': email
                    }
                    html_content = render_to_string('emails/order_initiated.html', context)
                    text_content = strip_tags(html_content)

                    email_msg = EmailMultiAlternatives(subject, text_content, settings.DEFAULT_FROM_EMAIL, [email])
                    email_msg.attach_alternative(html_content, "text/html")
                    email_msg.send(fail_silently=True)
                except Exception as e:
                    logger.error(f"Failed to send professional reminder: {str(e)}")

        # Store guest info
        guest_email = email
        guest_name = name

        # Enforce shipping details if required
        if requires_shipping:
            if not all([data.get('shipping_address'), data.get('shipping_city'), data.get('shipping_postcode')]):
                return Response({"message": "Shipping information is required for physical products."}, status=status.HTTP_400_BAD_REQUEST)

        # 🏹 HARDENED PRICING ENGINE (Decimal Safe)
        from decimal import Decimal
        total = Decimal('0.00')
        items_to_process = []
        is_installment_plan = (data.get('payment_plan') == 'installment')
        
        if request.user.is_authenticated:
            cart_items = CartItem.objects.filter(user=request.user)
            for item in cart_items:
                course = item.course
                batch = item.batch
                book = item.book
                
                if item.item_type == 'COURSE' and course:
                    if is_installment_plan and course.allow_installments and course.installment_count > 0:
                        total += Decimal(str(course.installment_total_price or course.final_price)) / Decimal(str(course.installment_count))
                    else:
                        total += Decimal(str(course.final_price))
                elif item.item_type == 'BATCH' and batch:
                    if is_installment_plan and batch.allow_installments and batch.installment_count > 0:
                        total += Decimal(str(batch.installment_total_price or (batch.discounted_price or batch.price))) / Decimal(str(batch.installment_count))
                    else:
                        total += Decimal(str(batch.discounted_price or batch.price))
                elif item.item_type == 'BOOK' and book:
                    total += Decimal(str(book.final_price))
                elif item.item_type == 'BUNDLE' and item.bundle:
                    total += Decimal(str(item.bundle.bundle_price))
                    
                items_to_process.append({
                    'item_type': item.item_type,
                    'course': course,
                    'batch': batch,
                    'book': book,
                    'bundle': item.bundle
                })
        else:
            for item in cart_items_data:
                item_type = item.get('item_type')
                item_id = item.get('item_id')
                course = None
                batch = None
                book = None
                bundle = None
                if item_type == 'COURSE':
                    try:
                        course = Course.objects.get(id=item_id)
                        if is_installment_plan and course.allow_installments and course.installment_count > 0:
                            total += Decimal(str(course.installment_total_price or course.final_price)) / Decimal(str(course.installment_count))
                        else:
                            total += Decimal(str(course.final_price))
                    except Course.DoesNotExist:
                        continue
                elif item_type == 'BATCH':
                    try:
                        batch = Batch.objects.get(id=item_id)
                        if is_installment_plan and batch.allow_installments and batch.installment_count > 0:
                            total += Decimal(str(batch.installment_total_price or (batch.discounted_price or batch.price))) / Decimal(str(batch.installment_count))
                        else:
                            total += Decimal(str(batch.discounted_price or batch.price))
                    except Batch.DoesNotExist:
                        continue
                elif item_type == 'BOOK':
                    try:
                        book = Book.objects.get(id=item_id)
                        total += Decimal(str(book.final_price))
                    except Book.DoesNotExist:
                        continue
                elif item_type == 'BUNDLE':
                    from bundles.models import Bundle
                    try:
                        bundle = Bundle.objects.get(id=item_id)
                        total += Decimal(str(bundle.bundle_price))
                    except Bundle.DoesNotExist:
                        continue
                    
                items_to_process.append({
                    'item_type': item_type,
                    'course': course,
                    'batch': batch,
                    'book': book,
                    'bundle': bundle
                })
                
        # 🏹 DYNAMIC BUNDLE DETECTION (Checkout)
        book_ids = [item['book'].id for item in items_to_process if item['item_type'] == 'BOOK' and item['book']]
        course_ids = [item['course'].id for item in items_to_process if item['item_type'] == 'COURSE' and item['course']]
        best_dynamic_bundle = find_best_bundle(book_ids, course_ids)
        dynamic_bundle_savings = Decimal(str(best_dynamic_bundle.savings if best_dynamic_bundle else '0.00'))

        # Handle promo code in checkout
        promo_code = data.get('promo_code')
        applied_coupon = None
        coupon_discount = Decimal('0.00')
        
        if promo_code:
            try:
                coupon = Coupon.objects.get(code=promo_code)
                is_valid, _ = coupon.is_valid()
                if is_valid:
                    applicable_total = Decimal('0.00')
                    has_restrictions = coupon.courses.exists() or coupon.books.exists()
                    
                    for item in items_to_process:
                        is_applicable = not has_restrictions
                        item_price = Decimal('0.00')
                        if item['item_type'] == 'COURSE' and item['course']:
                            if is_installment_plan and item['course'].allow_installments and item['course'].installment_count > 0:
                                item_price = Decimal(str(item['course'].installment_total_price or item['course'].final_price)) / Decimal(str(item['course'].installment_count))
                            else:
                                item_price = Decimal(str(item['course'].final_price))
                            if has_restrictions and coupon.courses.filter(id=item['course'].id).exists():
                                is_applicable = True
                        elif item['item_type'] == 'BATCH' and item['batch']:
                            item_price = Decimal(str(item['batch'].discounted_price or item['batch'].price))
                            if has_restrictions and item['batch'].course and coupon.courses.filter(id=item['batch'].course.id).exists():
                                is_applicable = True
                        elif item['item_type'] == 'BOOK' and item['book']:
                            item_price = Decimal(str(item['book'].final_price))
                            if has_restrictions and coupon.books.filter(id=item['book'].id).exists():
                                is_applicable = True
                        elif item['item_type'] == 'BUNDLE' and item['bundle']:
                            item_price = Decimal(str(item['bundle'].bundle_price))
                            is_applicable = not has_restrictions
                                
                        if is_applicable:
                            applicable_total += item_price
                    
                    if applicable_total >= Decimal(str(coupon.min_purchase)):
                        if coupon.discount_type == 'PERCENTAGE':
                            coupon_discount = (applicable_total * Decimal(str(coupon.discount_value))) / Decimal('100.00')
                        else:
                            coupon_discount = min(Decimal(str(coupon.discount_value)), total)
                        applied_coupon = coupon
            except Coupon.DoesNotExist:
                pass

        # Final Total Calculation
        final_discount = dynamic_bundle_savings + coupon_discount
        total = max(Decimal('0.00'), total - final_discount)
        tran_id = f"PS-{uuid.uuid4().hex[:10].upper()}"
        
        order = Order.objects.create(
            user=request.user if request.user.is_authenticated else None,
            total_amount=total,
            discount_amount=final_discount,
            applied_coupon=applied_coupon,
            status='PENDING',
            transaction_id=tran_id,
            shipping_name=data.get('shipping_name'),
            shipping_address=data.get('shipping_address'),
            shipping_city=data.get('shipping_city'),
            shipping_postcode=data.get('shipping_postcode'),
            shipping_country=data.get('shipping_country'),
            shipping_phone=data.get('shipping_phone'),
            payment_method=data.get('payment_method'),
            is_installment_plan=is_installment_plan
        )
        
        for item_data in items_to_process:
            price = 0
            if item_data['item_type'] == 'COURSE' and item_data['course']:
                if is_installment_plan and item_data['course'].allow_installments and item_data['course'].installment_count > 0:
                    price = (item_data['course'].installment_total_price or item_data['course'].final_price) / item_data['course'].installment_count
                else:
                    price = item_data['course'].final_price
            elif item_data['item_type'] == 'BATCH' and item_data['batch']:
                if is_installment_plan and item_data['batch'].allow_installments and item_data['batch'].installment_count > 0:
                    price = (item_data['batch'].installment_total_price or (item_data['batch'].discounted_price or item_data['batch'].price)) / item_data['batch'].installment_count
                else:
                    price = item_data['batch'].discounted_price or item_data['batch'].price
            elif item_data['item_type'] == 'BOOK' and item_data['book']:
                price = item_data['book'].final_price
            elif item_data['item_type'] == 'BUNDLE' and item_data['bundle']:
                price = item_data['bundle'].bundle_price
                
            OrderItem.objects.create(
                order=order,
                item_type=item_data['item_type'],
                course=item_data['course'],
                batch=item_data['batch'],
                book=item_data['book'],
                bundle=item_data.get('bundle'),
                price=price
            )
            
        # PayStation Integration
        customer_info = {
            "name": data.get('shipping_name', 'Customer'),
            "phone": data.get('shipping_phone', '0000000000'),
            "email": email or (user.email if user else 'customer@example.com')
        }
        
        paystation_res = PaystationService.initiate_payment(order, total, customer_info)
        
        if paystation_res.get('status') == 'success':
            return Response({
                "id": order.id,
                "payment_info": {
                    "GatewayPageURL": paystation_res.get('payment_url')
                }
            }, status=status.HTTP_200_OK)
        else:
            order.status = 'FAILED'
            order.save()
            return Response({
                "message": paystation_res.get('message', 'Failed to initiate payment with PayStation')
            }, status=status.HTTP_400_BAD_REQUEST)

class VerifyPaymentView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        tran_id = request.data.get('tran_id')
        status_val = request.data.get('status', '').upper()
        
        if not tran_id:
            return Response({"status": "failed", "message": "Missing tran_id"}, status=status.HTTP_400_BAD_REQUEST)
            
        try:
            # For guests, we might not have request.user. We must verify by tran_id alone.
            order = Order.objects.get(transaction_id=tran_id)
        except Order.DoesNotExist:
            return Response({"status": "failed", "message": "Order not found"}, status=status.HTTP_404_NOT_FOUND)
            
        # Phase 3: Independent Verification with PayStation
        verification_res = PaystationService.verify_transaction(order.transaction_id)
        
        # Verify status_code is 200 and data.trx_status is success or successful
        is_verified = (
            verification_res.get('status_code') == '200' and 
            verification_res.get('data', {}).get('trx_status', '').lower() in ['success', 'successful']
        )

        # Also match the amount for extra security
        if is_verified:
            paystation_amount = float(verification_res.get('data', {}).get('payment_amount', 0))
            if abs(paystation_amount - float(order.total_amount)) > 1.0: # Allow 1 BDT difference for rounding
                is_verified = False
                print(f"⚠️ Security Alert: Amount mismatch for order {order.transaction_id}. Expected {order.total_amount}, got {paystation_amount}")

        if is_verified:
            order.status = 'PAID'
            order.save()

            # ⚡️ Facebook CAPI: Track Purchase (Server Side)
            send_fb_purchase(request, order=order)
            
            # Update coupon usage if applicable
            if order.applied_coupon:
                order.applied_coupon.times_used += 1
                order.applied_coupon.save()
            
            # Enroll user manually to avoid duplicate creation bugs
            user = order.user
            if user:
                for item in order.items.all():
                    if item.item_type == 'COURSE' and item.course:
                        if not Enrollment.objects.filter(user=user, course=item.course).exists():
                            enrollment = Enrollment.objects.create(user=user, course=item.course, order=order)
                            if order.is_installment_plan and item.course.allow_installments and item.course.installment_count > 0:
                                from django.utils import timezone
                                from datetime import timedelta
                                
                                now = timezone.now()
                                total_installments = item.course.installment_count
                                duration_days = item.course.installment_duration_days
                                amount_per_installment = (item.course.installment_total_price or item.course.final_price) / total_installments
                                
                                InstallmentSchedule.objects.create(
                                    enrollment=enrollment,
                                    amount=amount_per_installment,
                                    due_date=now,
                                    status='PAID',
                                    paid_at=now,
                                    transaction_id=tran_id
                                )
                                for i in range(1, total_installments):
                                    InstallmentSchedule.objects.create(
                                        enrollment=enrollment,
                                        amount=amount_per_installment,
                                        due_date=now + timedelta(days=duration_days * i),
                                        status='PENDING'
                                    )
                    elif item.item_type == 'BATCH' and item.batch:
                        if not Enrollment.objects.filter(user=user, batch=item.batch).exists():
                            enrollment = Enrollment.objects.create(user=user, batch=item.batch, order=order)
                            if order.is_installment_plan and item.batch.allow_installments and item.batch.installment_count > 0:
                                from django.utils import timezone
                                from datetime import timedelta
                                
                                now = timezone.now()
                                total_installments = item.batch.installment_count
                                duration_days = item.batch.installment_duration_days
                                amount_per_installment = (item.batch.installment_total_price or (item.batch.discounted_price or item.batch.price)) / total_installments
                                
                                InstallmentSchedule.objects.create(
                                    enrollment=enrollment,
                                    amount=amount_per_installment,
                                    due_date=now,
                                    status='PAID',
                                    paid_at=now,
                                    transaction_id=tran_id
                                )
                                for i in range(1, total_installments):
                                    InstallmentSchedule.objects.create(
                                        enrollment=enrollment,
                                        amount=amount_per_installment,
                                        due_date=now + timedelta(days=duration_days * i),
                                        status='PENDING'
                                    )
                    elif item.item_type == 'BOOK' and item.book:
                        if not Enrollment.objects.filter(user=user, book=item.book).exists():
                            Enrollment.objects.create(user=user, book=item.book, order=order)
                    elif item.item_type == 'BUNDLE' and item.bundle:
                        # 🎁 Recursive Enrollment: Give the user everything inside the bundle
                        for bundle_course in item.bundle.courses.all():
                            if not Enrollment.objects.filter(user=user, course=bundle_course).exists():
                                Enrollment.objects.create(user=user, course=bundle_course, order=order)
                        for bundle_book in item.bundle.books.all():
                            if not Enrollment.objects.filter(user=user, book=bundle_book).exists():
                                Enrollment.objects.create(user=user, book=bundle_book, order=order)
                        
                # Clear cart if authenticated
                CartItem.objects.filter(user=user).delete()

                # Send Professional HTML Confirmation Email
                from django.core.mail import EmailMultiAlternatives
                from django.template.loader import render_to_string
                from django.utils.html import strip_tags
                from django.utils import timezone

                try:
                    name = order.shipping_name or user.profile.name or user.get_full_name() or "Customer"
                    subject = f'Order Confirmation - {order.transaction_id}'
                    
                    context = {
                        'name': name,
                        'tran_id': order.transaction_id,
                        'total': order.total_amount,
                        'date': timezone.now().strftime("%B %d, %Y")
                    }
                    
                    html_content = render_to_string('emails/order_success.html', context)
                    text_content = strip_tags(html_content)
                    
                    email_msg = EmailMultiAlternatives(subject, text_content, settings.DEFAULT_FROM_EMAIL, [user.email])
                    email_msg.attach_alternative(html_content, "text/html")
                    email_msg.send(fail_silently=True)
                except Exception as e:
                    print(f"Failed to send order email: {str(e)}")
            
            # ✅ Restore items for high-fidelity Pixel tracking
            order_items = []
            for item in order.items.all():
                order_items.append({
                    "id": item.id,
                    "item_details": {
                        "slug": item.course.slug if item.course else item.batch.slug if item.batch else item.book.slug if item.book else "unknown"
                    }
                })

            return Response({
                "status": "success",
                "is_guest": not request.user.is_authenticated,
                "amount": float(order.total_amount),
                "tran_id": order.transaction_id,
                "order_items": order_items
            }, status=status.HTTP_200_OK)
            
        return Response({"status": "failed", "message": "Payment was not successful"}, status=status.HTTP_400_BAD_REQUEST)

class InstallmentScheduleSerializer(serializers.ModelSerializer):
    course_name = serializers.CharField(source='enrollment.course.title', read_only=True)
    class Meta:
        model = InstallmentSchedule
        fields = ['id', 'course_name', 'amount', 'due_date', 'status', 'paid_at', 'transaction_id']

class MyInstallmentPlansView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        enrollments = Enrollment.objects.filter(
            user=request.user, 
            installments__isnull=False
        ).distinct()

        plans = []
        for enrollment in enrollments:
            installments = enrollment.installments.all().order_by('due_date')
            total = sum(i.amount for i in installments)
            paid = sum(i.amount for i in installments if i.status == 'PAID')
            remaining = total - paid
            
            plans.append({
                "enrollment_id": enrollment.id,
                "course_title": enrollment.course.title if enrollment.course else (enrollment.batch.course.title if enrollment.batch and enrollment.batch.course else "Course"),
                "course_thumbnail": enrollment.course.thumbnail.url if enrollment.course and enrollment.course.thumbnail else (enrollment.batch.course.thumbnail.url if enrollment.batch and enrollment.batch.course and enrollment.batch.course.thumbnail else None),
                "total_amount": str(total),
                "paid_amount": str(paid),
                "remaining_amount": str(remaining),
                "is_access_locked": enrollment.is_access_locked,
                "installments": [
                    {
                        "id": inst.id,
                        "amount": str(inst.amount),
                        "due_date": inst.due_date,
                        "status": inst.status,
                        "paid_at": inst.paid_at
                    } for inst in installments
                ]
            })

        return Response(plans, status=status.HTTP_200_OK)

class PayInstallmentView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        try:
            installment = InstallmentSchedule.objects.get(pk=pk, enrollment__user=request.user)
        except InstallmentSchedule.DoesNotExist:
            return Response({"detail": "Installment not found."}, status=status.HTTP_404_NOT_FOUND)
            
        if installment.status == 'PAID':
            return Response({"detail": "This installment is already paid."}, status=status.HTTP_400_BAD_REQUEST)
            
        from .utils import PaystationService
        import uuid
        
        tran_id = f"INST-{uuid.uuid4().hex[:10].upper()}"
        installment.transaction_id = tran_id
        installment.save()

        # Prepare customer info
        customer_info = {
            'name': f"{request.user.first_name} {request.user.last_name}".strip() or request.user.username,
            'email': request.user.email,
            'phone': getattr(request.user.profile, 'phone', '0000000000')
        }

        # Override default callback for installments
        from django.conf import settings
        frontend_url = getattr(settings, 'FRONTEND_URL', 'http://localhost:5173')
        
        # Paystation will redirect to this URL after payment
        # Our PaymentCallbackView handles the redirect from Paystation back to the frontend
        # But we need to tell Paystation where to send the user eventually.
        # However, Paystation only takes one callback URL.
        
        # We use a custom callback URL that our backend handles
        # OR we let Paystation go to the default and we handle the logic in the Frontend.
        # The best way: Use our backend callback that then redirects to /installment-verify
        
        # Determine correct callback for installments
        from django.conf import settings
        frontend_url = getattr(settings, 'FRONTEND_URL', 'http://localhost:5173')
        # We tell Paystation to send the user back to OUR backend callback first, 
        # so we can process it and then redirect to the frontend.
        # But for direct reliability, we can also try sending them directly to the frontend
        # if the gateway allows it. However, the backend callback is safer for status syncing.
        
        # Let's use our existing API callback route
        api_base = request.build_absolute_uri('/')[:-1] # Get base URL of current API
        callback_url = f"{api_base}/api/v1/order/payment/callback/"
        
        res = PaystationService.initiate_payment(installment, installment.amount, customer_info, callback_url=callback_url)
        
        if res.get('status_code') == '200':
            return Response({
                "payment_info": {
                    "GatewayPageURL": res.get('payment_url')
                }
            }, status=status.HTTP_200_OK)
            
        return Response({"detail": res.get('message', 'Failed to initiate payment')}, status=status.HTTP_400_BAD_REQUEST)

class VerifyInstallmentPaymentView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        tran_id = request.data.get('tran_id')
        inst_id = request.data.get('inst_id')
        
        if not tran_id or not inst_id:
            return Response({"status": "failed", "message": "Missing arguments"}, status=status.HTTP_400_BAD_REQUEST)
            
        try:
            installment = InstallmentSchedule.objects.get(id=inst_id, transaction_id=tran_id, enrollment__user=request.user)
        except InstallmentSchedule.DoesNotExist:
            return Response({"status": "failed", "message": "Installment not found"}, status=status.HTTP_404_NOT_FOUND)
            
        # Phase 3: Independent Verification with PayStation
        verification_res = PaystationService.verify_transaction(tran_id)
        
        is_verified = (
            verification_res.get('status_code') == '200' and 
            verification_res.get('data', {}).get('trx_status', '').lower() in ['success', 'successful']
        )
        
        if is_verified:
            from django.utils import timezone
            installment.status = 'PAID'
            installment.paid_at = timezone.now()
            installment.save()

            # ⚡️ Facebook CAPI: Track Installment Purchase (Server Side)
            send_fb_purchase(request, installment=installment)
            return Response({"status": "success"}, status=status.HTTP_200_OK)
            
        return Response({"status": "failed", "message": "Payment verification failed"}, status=status.HTTP_400_BAD_REQUEST)

class PaymentCallbackView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        # 🕵️‍♂️ STRUCTURED LOGGING
        logger.info(f"🔗 [GATEWAY CALLBACK] - Params: {request.query_params}")
        
        status_val = request.query_params.get('status')
        status_code = request.query_params.get('status_code')
        invoice_number = request.query_params.get('invoice_number') or request.query_params.get('order_id')
        trx_id = request.query_params.get('trx_id')

        frontend_url = getattr(settings, 'FRONTEND_URL', 'http://localhost:5173')
        
        # Paystation uses 'Successful' or status_code '200'
        is_success_signal = (status_val in ['Successful', 'Success']) or (status_code == '200')
        redirect_status = 'SUCCESS' if is_success_signal else 'FAILED'

        # 🛡️ SILENT BACKGROUND FULFILLMENT
        if is_success_signal and invoice_number:
            logger.info(f"⚡️ [BACKGROUND] - Attempting fulfillment for: {invoice_number}")
            try:
                from .models import Order, InstallmentSchedule
                from .utils import handle_successful_payment
                from backend.utils.meta_api import send_fb_purchase
                from django.utils import timezone

                # 1. Standard Orders
                if not invoice_number.startswith('INST-'):
                    order = Order.objects.filter(transaction_id=invoice_number).first()
                    if order and order.status != 'PAID':
                        # ✅ Check gateway status (Double security)
                        verification_res = PaystationService.verify_transaction(invoice_number)
                        is_verified = (
                            verification_res.get('status_code') == '200' and 
                            verification_res.get('data', {}).get('trx_status', '').lower() in ['success', 'successful']
                        )
                        if is_verified:
                            order.status = 'PAID'
                            order.save()
                            handle_successful_payment(order)
                            send_fb_purchase(request, order=order)
                            logger.info(f"✅ [SUCCESS] - Enrollment activated for Order: {invoice_number}")
                        else:
                            logger.error(f"❌ [FAILED] - Verification failed for Order: {invoice_number}")
                
                # 2. Installments
                else:
                    installment = InstallmentSchedule.objects.filter(transaction_id=invoice_number).first()
                    if installment and installment.status != 'PAID':
                        verification_res = PaystationService.verify_transaction(invoice_number)
                        if verification_res.get('status_code') == '200' and \
                           verification_res.get('data', {}).get('trx_status', '').lower() in ['success', 'successful']:
                            installment.status = 'PAID'
                            installment.paid_at = timezone.now()
                            installment.save()
                            send_fb_purchase(request, installment=installment)
                            logger.info(f"✅ [SUCCESS] - Installment paid for: {invoice_number}")

            except Exception as e:
                logger.error(f"🔥 [CRITICAL ERROR] - Background fulfillment failed: {str(e)}")

        # Redirect mapping
        if invoice_number and invoice_number.startswith('INST-'):
            try:
                installment = InstallmentSchedule.objects.get(transaction_id=invoice_number)
                target_url = f"{frontend_url}/installment-verify?status={redirect_status}&tran_id={invoice_number}&inst_id={installment.id}&amount={installment.amount}"
            except Exception:
                target_url = f"{frontend_url}/installment-verify?status=FAILED"
        else:
            target_url = f"{frontend_url}/order-verify?status={redirect_status}&tran_id={invoice_number}"
        
        if trx_id:
            target_url += f"&trx_id={trx_id}"
            
        logger.info(f"🚀 [REDIRECT] - Sending user to Frontend: {target_url}")
        from django.shortcuts import redirect
        return redirect(target_url)
