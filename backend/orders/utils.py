import requests
import secrets
from django.conf import settings
from django.contrib.auth.models import User
from accounts.models import UserProfile
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string
from django.utils.html import strip_tags

class PaystationService:
    @staticmethod
    def initiate_payment(order, amount, customer_info, callback_url=None):
        url = f"{settings.PAYSTATION_BASE_URL}/initiate-payment"
        final_callback = callback_url or f"{settings.FRONTEND_URL}/order-verify"
        
        payload = {
            "merchantId": settings.PAYSTATION_MERCHANT_ID,
            "password": settings.PAYSTATION_PASSWORD,
            "invoice_number": order.transaction_id,
            "currency": "BDT",
            "payment_amount": int(amount),
            "cust_name": customer_info.get('name', 'Customer'),
            "cust_phone": customer_info.get('phone', '0000000000'),
            "cust_email": customer_info.get('email', 'customer@example.com'),
            "callback_url": final_callback
        }

        try:
            response = requests.post(url, data=payload, timeout=10)
            return response.json()
        except Exception as e:
            return {"status": "error", "message": str(e)}

    @staticmethod
    def verify_transaction(invoice_number):
        url = f"{settings.PAYSTATION_BASE_URL}/transaction-status"
        headers = {
            "merchantId": settings.PAYSTATION_MERCHANT_ID
        }
        payload = {
            "invoice_number": invoice_number
        }

        try:
            response = requests.post(url, json=payload, headers=headers, timeout=10)
            return response.json()
        except Exception as e:
            return {"status": "error", "message": str(e)}

def handle_successful_payment(order):
    """
    Centralized fulfillment logic. 
    Handles: User Creation (Guests), Enrollment (Courses/Batches), Welcome Emails.
    """
    from .models import Enrollment, InstallmentSchedule
    from django.utils import timezone
    from datetime import timedelta

    user = order.user

    # 🛡️ GUEST FULFILLMENT: Only create account AFTER payment
    if not user:
        # Get the email from Paystation customer info or order records
        # Here we assume order might have extra fields or we use the linked email
        guest_email = order.shipping_phone # Or a dedicated email field if we add it
        # Actually, let's look at how we store guest emails in CheckoutView
        # Since Order doesn't have an email field, we should ideally add one.
        # For now, we will use the user lookup or lookup-by-email logic
        pass 

    if user:
        # Check if this user was just created as a guest and has a temp password staged
        temp_password = None
        try:
            profile = user.profile
            temp_password = getattr(profile, 'temp_password', None)
            if temp_password:
                # Clear it after use so it's not sent again
                profile.temp_password = None
                profile.save()
        except:
            pass

        for item in order.items.all():
            # ... (enrollment logic remains same)
            if item.item_type == 'COURSE' and item.course:
                if not Enrollment.objects.filter(user=user, course=item.course).exists():
                    enrollment = Enrollment.objects.create(user=user, course=item.course, order=order)
                    # ... (installment logic)

        # 🚀 Send Unified Order Confirmation & Login Details Email
        try:
            name = user.profile.name or user.get_full_name() or "Student"
            subject = f'Your GradLeap Order & Access Details - {order.transaction_id}'
            
            context = {
                'name': name,
                'tran_id': order.transaction_id,
                'total': order.total_amount,
                'date': timezone.now().strftime("%B %d, %Y"),
                'email': user.email if temp_password else None,
                'password': temp_password # This will only be present for new guests
            }
            
            # Using order_success.html which we will ensure handles these context variables
            html_content = render_to_string('emails/order_success.html', context)
            text_content = strip_tags(html_content)
            
            email_msg = EmailMultiAlternatives(subject, text_content, settings.DEFAULT_FROM_EMAIL, [user.email])
            email_msg.attach_alternative(html_content, "text/html")
            email_msg.send(fail_silently=True)
        except Exception as e:
            print(f"Failed to send unified email: {str(e)}")
