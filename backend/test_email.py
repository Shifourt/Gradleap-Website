from django.core.mail import send_mail
from django.conf import settings

print(f"--- EMAIL SETTINGS ---")
print(f"Backend: {settings.EMAIL_BACKEND}")
print(f"Host: {settings.EMAIL_HOST}")
print(f"Port: {settings.EMAIL_PORT}")
print(f"User: {settings.EMAIL_HOST_USER}")
print(f"From: {settings.DEFAULT_FROM_EMAIL}")
print(f"----------------------")

recipient = "shahriarrafi.dev@gmail.com"
try:
    print(f"Attempting to send test email to {recipient}...")
    send_mail(
        'GradLeap SMTP Test',
        'This is a test email from the GradLeap LMS backend to verify SMTP gateway configuration.',
        settings.DEFAULT_FROM_EMAIL,
        [recipient],
        fail_silently=False,
    )
    print("SUCCESS: Test email sent.")
except Exception as e:
    print(f"FAILED: Could not send email. Error: {str(e)}")
