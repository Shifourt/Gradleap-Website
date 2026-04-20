import os
import sys
import django

# 🛡️ Force the current directory into the python path to find 'core'
sys.path.append(os.getcwd())

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from orders.models import Order, Enrollment

# 🕵️‍♂️ Replace with your actual Transaction ID from the checkout
TRANSACTION_ID = input("Enter the Transaction ID to fulfill: ")

try:
    order = Order.objects.get(transaction_id=TRANSACTION_ID)
    user = order.user
    print(f"📦 Processing Order: {order.transaction_id} for User: {user.email}")
    
    for item in order.items.all():
        if item.item_type == 'BUNDLE' and item.bundle:
            print(f"🎁 Unpacking Bundle: {item.bundle.title}")
            # Unlock Courses
            for course in item.bundle.courses.all():
                en, created = Enrollment.objects.get_or_create(user=user, course=course, order=order)
                print(f"   ✅ Course: {course.title} ({'Created' if created else 'Already Exexists'})")
            # Unlock Books
            for book in item.bundle.books.all():
                en, created = Enrollment.objects.get_or_create(user=user, book=book, order=order)
                print(f"   ✅ Book: {book.title} ({'Created' if created else 'Already Exexists'})")
                
    print("\n🚀 Fulfillment Complete! Please check your dashboard.")
except Order.DoesNotExist:
    print("❌ Order not found.")
except Exception as e:
    print(f"🔥 Error: {str(e)}")
