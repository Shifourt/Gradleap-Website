from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string
from django.utils.html import strip_tags
from django.conf import settings

def send_otp_email(email, code, is_resend=False, is_password_reset=False):
    """
    Background task to send OTP emails.
    """
    subject = 'Verify Your GradLeap Account'
    if is_resend:
        subject = 'Verify Your GradLeap Account (Resent)'
    elif is_password_reset:
        subject = 'Password Reset Code'
        
    html_content = render_to_string('emails/otp.html', {'otp': code})
    text_content = strip_tags(html_content)
    
    email_msg = EmailMultiAlternatives(subject, text_content, settings.DEFAULT_FROM_EMAIL, [email])
    email_msg.attach_alternative(html_content, "text/html")
    
    try:
        email_msg.send(fail_silently=False)
        return True
    except Exception as e:
        print(f"Background Task Error: Failed to send email to {email}: {str(e)}")
        return False
