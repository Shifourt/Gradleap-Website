import logging
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string
from django.utils.html import strip_tags
from django.utils import timezone
from django.conf import settings

logger = logging.getLogger(__name__)

def send_html_email_task(subject, text_content, html_content, recipient_list):
    """
    Module-level task function for Django-Q to execute in the background.
    """
    try:
        email_msg = EmailMultiAlternatives(
            subject, 
            text_content, 
            settings.DEFAULT_FROM_EMAIL, 
            recipient_list
        )
        email_msg.attach_alternative(html_content, "text/html")
        email_msg.send(fail_silently=False)
        logger.info(f"✅ Background Email Sent via Django-Q: '{subject}' to {recipient_list}")
    except Exception as e:
        logger.error(f"❌ Background Email Failed via Django-Q: {str(e)}")
        raise e  # Let django-q handle the retry logic

class NotificationService:
    @staticmethod
    def _send_async_email(subject, text_content, html_content, recipient_list):
        """
        Internal helper to enqueue the email task to django-q.
        """
        from django_q.tasks import async_task
        
        # 🚀 Offload to Redis/ORM background worker for zero-blocking execution
        async_task(
            'orders.services.notification_service.send_html_email_task',
            subject, text_content, html_content, recipient_list
        )

    @staticmethod
    def send_order_initiated_reminder(email):
        """
        Sends an 'Order Started' professional reminder asynchronously.
        """
        subject = 'GradLeap Order Initiated'
        context = {'email': email}
        html_content = render_to_string('emails/order_initiated.html', context)
        text_content = strip_tags(html_content)

        NotificationService._send_async_email(subject, text_content, html_content, [email])

    @staticmethod
    def send_order_success_confirmation(order, user):
        """
        Sends the Order Confirmation HTML Email asynchronously.
        """
        name = order.shipping_name
        if not name and user:
            if hasattr(user, 'profile') and user.profile.name:
                name = user.profile.name
            else:
                name = user.get_full_name() or "Customer"
                
        subject = f'Order Confirmation - {order.transaction_id}'
        
        context = {
            'name': name,
            'tran_id': order.transaction_id,
            'total': order.total_amount,
            'date': timezone.now().strftime("%B %d, %Y")
        }
        
        html_content = render_to_string('emails/order_success.html', context)
        text_content = strip_tags(html_content)
        
        recipient_email = user.email if user else getattr(order, 'email', None)
        
        if recipient_email:
            NotificationService._send_async_email(subject, text_content, html_content, [recipient_email])
