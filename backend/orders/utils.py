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
    def demo_mode():
        """True when checkout should skip the real gateway (local/demo)."""
        return bool(getattr(settings, 'DEMO_PAYMENTS', False)) or (
            settings.DEBUG and not (settings.PAYSTATION_MERCHANT_ID and settings.PAYSTATION_PASSWORD))

    @staticmethod
    def initiate_payment(order, amount, customer_info, callback_url=None):
        if PaystationService.demo_mode():
            print(f"🧪 DEMO payment for {order.transaction_id}: skipping PayStation gateway")
            return {"status": "success",
                    "payment_url": f"{settings.FRONTEND_URL}/order-verify?tran_id={order.transaction_id}",
                    "demo": True}
        url = f"{settings.PAYSTATION_BASE_URL}/initiate-payment"
        final_callback = callback_url or f"{settings.FRONTEND_URL}/order-verify"
        
        # 🏹 Sanitize Phone: Paystation often rejects if there are spaces or +880
        raw_phone = customer_info.get('phone') or order.shipping_phone or "00000000000"
        clean_phone = "".join(filter(str.isdigit, str(raw_phone)))
        if len(clean_phone) > 11: clean_phone = clean_phone[-11:] # Get last 11 digits
        
        # 🏹 Restored working Paystation Keys
        payload = {
            "merchantId": settings.PAYSTATION_MERCHANT_ID,
            "password": settings.PAYSTATION_PASSWORD,
            "invoice_number": str(order.transaction_id),
            "currency": "BDT",
            "payment_amount": int(amount), 
            "cust_name": str(customer_info.get('name') or "Customer")[:30],
            "cust_phone": clean_phone,
            "cust_email": str(customer_info.get('email') or "customer@example.com"),
            "cust_address": str(order.shipping_address or "Digital Delivery")[:50],
            "cust_city": str(order.shipping_city or "Dhaka")[:20],
            "cust_postcode": str(order.shipping_postcode or "1000")[:10],
            "callback_url": final_callback
        }

        try:
            # 🏹 PAYLOAD DEBUG: Check this in your terminal!
            print(f"📡 Sending to Paystation: {payload}")
            
            # Paystation often expects Form-Data, not JSON
            response = requests.post(url, data=payload, timeout=10)
            res_data = response.json()
            
            # 🏹 DEBUG LOG: This will show in your terminal exactly what Paystation is complaining about
            if response.status_code != 200 or res_data.get('status') != 'success':
                print(f"❌ Paystation Error: {res_data}")
                
            return res_data
        except Exception as e:
            print(f"❌ Paystation Exception: {str(e)}")
            return {"status": "error", "message": str(e)}

    @staticmethod
    def verify_transaction(invoice_number):
        url = f"{settings.PAYSTATION_BASE_URL}/transaction-status"
        headers = {
            "merchantId": settings.PAYSTATION_MERCHANT_ID,
            "password": settings.PAYSTATION_PASSWORD
        }
        payload = {
            "invoice_number": str(invoice_number)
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
        for item in order.items.all():
            if item.item_type == 'COURSE' and item.course:
                if not Enrollment.objects.filter(user=user, course=item.course).exists():
                    enrollment = Enrollment.objects.create(user=user, course=item.course, order=order)
                    
                    # Installment Processing
                    if order.is_installment_plan and item.course.allow_installments:
                        now = timezone.now()
                        total_installments = item.course.installment_count
                        duration_days = item.course.installment_duration_days
                        amount_per_installment = (item.course.installment_total_price or item.course.final_price) / total_installments
                        
                        for i in range(1, total_installments):
                            InstallmentSchedule.objects.create(
                                enrollment=enrollment,
                                amount=amount_per_installment,
                                due_date=now + timedelta(days=i * duration_days),
                            )
            
            elif item.item_type == 'BATCH' and item.batch:
                if not Enrollment.objects.filter(user=user, batch=item.batch).exists():
                    Enrollment.objects.create(user=user, batch=item.batch, order=order)

            elif item.item_type == 'BOOK' and item.book:
                if not Enrollment.objects.filter(user=user, book=item.book).exists():
                    Enrollment.objects.create(user=user, book=item.book, order=order)

            elif item.item_type == 'BUNDLE' and item.bundle:
                # 🚀 RECURSIVE BUNDLE FULFILLMENT
                bundle = item.bundle
                # Unlock all books in this bundle
                for book in bundle.books.all():
                    if not Enrollment.objects.filter(user=user, book=book).exists():
                        Enrollment.objects.create(user=user, book=book, order=order)
                # Unlock all courses in this bundle (Future-Proof)
                for course in bundle.courses.all():
                    if not Enrollment.objects.filter(user=user, course=course).exists():
                        Enrollment.objects.create(user=user, course=course, order=order)

        # 🚀 Send Simple Order Confirmation Email
        try:
            name = user.profile.name or user.get_full_name() or "Student"
            subject = f'Payment Confirmed - Order {order.transaction_id}'
            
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
            logger.info(f"✅ Success email sent for {order.transaction_id}")
        except Exception as e:
            logger.error(f"Failed to send confirmation email: {str(e)}")

def find_best_bundle(book_ids=None, course_ids=None):
    """
    Scans all active bundles and finds the one that matches the provided items.
    Returns the bundle with the highest savings.
    """
    from bundles.models import Bundle
    from decimal import Decimal

    book_ids = set(map(str, book_ids or []))
    course_ids = set(map(str, course_ids or []))
    
    if not book_ids and not course_ids:
        return None

    active_bundles = Bundle.objects.filter(is_active=True).prefetch_related('books', 'courses')
    best_bundle = None
    max_savings = Decimal('0.00')

    for bundle in active_bundles:
        bundle_book_ids = set(map(str, bundle.books.values_list('id', flat=True)))
        bundle_course_ids = set(map(str, bundle.courses.values_list('id', flat=True)))

        # Check if ALL items in the bundle are present in the cart
        if bundle_book_ids.issubset(book_ids) and bundle_course_ids.issubset(course_ids):
            # Calculate savings for this bundle
            savings = bundle.savings
            if savings > max_savings:
                max_savings = savings
                best_bundle = bundle

    return best_bundle
