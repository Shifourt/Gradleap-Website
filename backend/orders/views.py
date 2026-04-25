from rest_framework import generics, status, serializers
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.throttling import ScopedRateThrottle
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
from django.db import transaction
logger = logging.getLogger(__name__)

class CartView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        # 🏹 Optimized query with select_related to avoid N+1 issues
        items = CartItem.objects.filter(user=request.user).select_related('course', 'batch', 'book', 'bundle')
        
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
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'payment_init'

    def post(self, request):
        from .services.checkout_service import CheckoutService
        user = request.user if request.user.is_authenticated else None
        data = request.data
        
        email = data.get('email')
        name = data.get('shipping_name', 'Customer')
        
        # 1. Determine requirements & guest handling
        requires_shipping = False
        cart_items_data = data.get('cart_items', []) if not user else []
        
        # Shipping check for physical goods
        if not user:
            if not email:
                return Response({"message": "Email is required"}, status=status.HTTP_400_BAD_REQUEST)
            for item in cart_items_data:
                if item.get('item_type') == 'BOOK':
                    try:
                        book = Book.objects.get(id=item.get('item_id'))
                        if book.product_type == 'PHYSICAL': requires_shipping = True
                    except: continue
                elif item.get('item_type') == 'BUNDLE':
                    try:
                        from bundles.models import Bundle
                        bundle = Bundle.objects.get(id=item.get('item_id'))
                        if any(b.product_type == 'PHYSICAL' for b in bundle.books.all()): requires_shipping = True
                    except: continue
        else:
            requires_shipping = any(item.requires_shipping for item in CartItem.objects.filter(user=user))

        if requires_shipping and not all([data.get('shipping_address'), data.get('shipping_city')]):
            return Response({"message": "Shipping info required"}, status=status.HTTP_400_BAD_REQUEST)

        # 2. Get/Create User (Service Layer)
        token = None
        if not user:
            phone = data.get('shipping_phone')
            user, token = CheckoutService.get_or_create_customer(email, name, phone=phone)

        # 3. Process Order & Payment (Service Layer)
        result = CheckoutService.process_checkout(user, data, cart_items_data, email)
        
        if result['success']:
            return Response({
                "id": result['order_id'],
                "token": token, # 🏹 Return token for auto-login
                "payment_info": {"GatewayPageURL": result['payment_url']}
            }, status=status.HTTP_200_OK)
        
        return Response({"message": result['message']}, status=status.HTTP_400_BAD_REQUEST)

class VerifyPaymentView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'payment_init'

    def post(self, request):
        from .services.payment_service import PaymentService
        tran_id = request.data.get('tran_id')
        
        if not tran_id:
            return Response({"status": "failed", "message": "Missing tran_id"}, status=status.HTTP_400_BAD_REQUEST)
            
        result = PaymentService.verify_and_fulfill(tran_id, request=request)
        
        if result['success']:
            order = result['order']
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
            
        return Response({"status": "failed", "message": result.get('message', 'Verification failed')}, status=status.HTTP_400_BAD_REQUEST)

class PaymentWebhookView(APIView):
    """
    🏹 Paystation Webhook Listener
    Paystation calls this URL to confirm payment even if the user closes their browser.
    """
    permission_classes = [AllowAny]

    def post(self, request):
        from .services.payment_service import PaymentService
        # Paystation sends data as Form-Data or JSON depending on config
        tran_id = request.data.get('invoice_number') or request.data.get('tran_id')
        
        if not tran_id:
            return Response({"status": "error", "message": "No transaction ID found"}, status=status.HTTP_400_BAD_REQUEST)
            
        logger.info(f"🔔 Received Payment Webhook for {tran_id}")
        
        # Verify and Fulfill
        result = PaymentService.verify_and_fulfill(tran_id)
        
        if result['success']:
            return Response({"status": "success", "message": "Order fulfilled"}, status=status.HTTP_200_OK)
            
        return Response({"status": "error", "message": result.get('message')}, status=status.HTTP_400_BAD_REQUEST)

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
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'payment_init'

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

            # 🚀 ASYNC Meta CAPI: Offload to background
            from django_q.tasks import async_task
            browser_data = {
                'ip': request.META.get('REMOTE_ADDR'),
                'user_agent': request.META.get('HTTP_USER_AGENT'),
                'fbp': request.COOKIES.get('_fbp'),
                'fbc': request.COOKIES.get('_fbc'),
            }
            async_task('utils.meta_api.send_fb_purchase', browser_data, installment=installment)
            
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
                    order = Order.objects.select_related('user', 'user__profile').filter(transaction_id=invoice_number).first()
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
                            
                            # 🚀 ASYNC Meta CAPI: Offload to background
                            from django_q.tasks import async_task
                            browser_data = {
                                'ip': request.META.get('REMOTE_ADDR'),
                                'user_agent': request.META.get('HTTP_USER_AGENT'),
                                'fbp': request.COOKIES.get('_fbp'),
                                'fbc': request.COOKIES.get('_fbc'),
                            }
                            async_task('utils.meta_api.send_fb_purchase', browser_data, order=order)
                            
                            logger.info(f"✅ [SUCCESS] - Enrollment activated for Order: {invoice_number}")
                        else:
                            logger.error(f"❌ [FAILED] - Verification failed for Order: {invoice_number}")
                
                # 2. Installments
                else:
                    installment = InstallmentSchedule.objects.select_related('enrollment', 'enrollment__user').filter(transaction_id=invoice_number).first()
                    if installment and installment.status != 'PAID':
                        verification_res = PaystationService.verify_transaction(invoice_number)
                        if verification_res.get('status_code') == '200' and \
                           verification_res.get('data', {}).get('trx_status', '').lower() in ['success', 'successful']:
                            installment.status = 'PAID'
                            installment.paid_at = timezone.now()
                            installment.save()
                            
                            # 🚀 ASYNC Meta CAPI: Offload to background
                            from django_q.tasks import async_task
                            browser_data = {
                                'ip': request.META.get('REMOTE_ADDR'),
                                'user_agent': request.META.get('HTTP_USER_AGENT'),
                                'fbp': request.COOKIES.get('_fbp'),
                                'fbc': request.COOKIES.get('_fbc'),
                            }
                            async_task('utils.meta_api.send_fb_purchase', browser_data, installment=installment)
                            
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
