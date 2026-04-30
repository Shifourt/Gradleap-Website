import logging
import uuid
import secrets
from django.contrib.auth.models import User
from accounts.models import UserProfile
from django.db import transaction
from rest_framework.authtoken.models import Token
from django.conf import settings
from orders.models import Order, OrderItem, CartItem
from orders.utils import PaystationService
from orders.services.pricing_service import PricingService
from orders.services.notification_service import NotificationService

from books.models import Book

logger = logging.getLogger(__name__)

class CheckoutService:
    @staticmethod
    def get_or_create_customer(email, name, phone=None):
        """
        Handles guest account creation or retrieval.
        Returns the user and their Auth Token for auto-login.
        """
        user = User.objects.filter(email=email).first()
        is_new = False
        
        if not user:
            password = "".join(secrets.choice("abcdefghijklmnopqrstuvwxyz0123456789") for _ in range(10))
            user = User.objects.create_user(username=email, email=email, password=password)
            profile, _ = UserProfile.objects.get_or_create(user=user)
            profile.name = name
            if phone:
                profile.phone = phone
            profile.save()
            
            # Send credentials asynchronously
            from django.core.mail import EmailMultiAlternatives
            from django.template.loader import render_to_string
            from django.utils.html import strip_tags
            
            subject = 'Welcome to GradLeap - Your Account Details'
            html_content = render_to_string('emails/account_details.html', {'email': email, 'password': password})
            NotificationService._send_async_email(subject, strip_tags(html_content), html_content, [email])
            is_new = True
        else:
            NotificationService.send_order_initiated_reminder(email)
            
        # 🏹 Generate or get Token for auto-login
        token, _ = Token.objects.get_or_create(user=user)
        return user, token.key

    @staticmethod
    def validate_shipping_requirements(user, data, cart_items_data=None):
        """
        Validates if shipping info is required and present.
        Returns (requires_shipping, error_message)
        """
        requires_shipping = False
        
        if not user:
            # Check for physical books in guest cart
            if not cart_items_data:
                return False, None
                
            for item in cart_items_data:
                if item.get('item_type') == 'BOOK':
                    try:
                        book = Book.objects.get(id=item.get('item_id'))
                        if book.product_type == 'PHYSICAL':
                            requires_shipping = True
                            break
                    except Book.DoesNotExist:
                        continue
                elif item.get('item_type') == 'BUNDLE':
                    try:
                        from bundles.models import Bundle
                        bundle = Bundle.objects.get(id=item.get('item_id'))
                        if any(b.product_type == 'PHYSICAL' for b in bundle.books.all()):
                            requires_shipping = True
                            break
                    except Exception as e:
                        logger.warning(f"Error checking bundle shipping requirements: {str(e)}")
                        continue
        else:
            # Check for physical books in user cart
            requires_shipping = any(item.requires_shipping for item in CartItem.objects.filter(user=user))

        if requires_shipping and not all([data.get('shipping_address'), data.get('shipping_city')]):
            return True, "Shipping address and city are required for physical items."

        return requires_shipping, None

    @staticmethod
    @transaction.atomic
    def process_checkout(user, data, cart_items_data, email):
        # ... rest of the method as it was, but ensuring it's robust
        """
        Main orchestration logic for checkout.
        """
        is_installment_plan = (data.get('payment_plan') == 'installment')
        
        # 1. Price Calculation
        raw_total, items_to_process = PricingService.process_cart_items(
            user=user,
            cart_items_data=cart_items_data,
            is_installment_plan=is_installment_plan
        )
        
        total, final_discount, applied_coupon = PricingService.calculate_discounts(
            total=raw_total,
            items_to_process=items_to_process,
            promo_code=data.get('promo_code'),
            is_installment_plan=is_installment_plan
        )

        # 2. Order Creation
        tran_id = f"PS-{uuid.uuid4().hex[:10].upper()}"
        order = Order.objects.create(
            user=user,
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
            payment_method=data.get('payment_method', 'paystation'),
            is_installment_plan=is_installment_plan
        )
        
        # 3. Items Creation
        for item_data in items_to_process:
            OrderItem.objects.create(
                order=order,
                item_type=item_data['item_type'],
                course=item_data['course'],
                batch=item_data['batch'],
                book=item_data['book'],
                bundle=item_data.get('bundle'),
                price=item_data['price']
            )
            
        # 4. Payment Initialization
        customer_info = {
            "name": data.get('shipping_name') or (user.first_name if user else "Customer"),
            "phone": data.get('shipping_phone') or "0000000000",
            "email": email
        }
        
        paystation_res = PaystationService.initiate_payment(order, total, customer_info)
        
        if paystation_res.get('status') == 'success':
            return {
                "success": True,
                "order_id": order.id,
                "payment_url": paystation_res.get('payment_url')
            }
        else:
            order.status = 'FAILED'
            order.save()
            return {
                "success": False,
                "message": paystation_res.get('message', 'Gateway initialization failed')
            }
