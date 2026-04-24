from django.utils import timezone
from datetime import timedelta
from orders.models import Enrollment, InstallmentSchedule

class EnrollmentService:
    @staticmethod
    def enroll_user_in_order(order, user):
        """
        Grants access to courses, batches, books, and unwraps bundles.
        Also creates installment schedules if applicable.
        """
        if not user:
            return

        for item in order.items.all():
            if item.item_type == 'COURSE' and item.course:
                if not Enrollment.objects.filter(user=user, course=item.course).exists():
                    enrollment = Enrollment.objects.create(user=user, course=item.course, order=order)
                    EnrollmentService._create_installments_if_needed(order, enrollment, item.course, item.course.installment_total_price or item.course.final_price)
            
            elif item.item_type == 'BATCH' and item.batch:
                if not Enrollment.objects.filter(user=user, batch=item.batch).exists():
                    enrollment = Enrollment.objects.create(user=user, batch=item.batch, order=order)
                    EnrollmentService._create_installments_if_needed(order, enrollment, item.batch, item.batch.installment_total_price or (item.batch.discounted_price or item.batch.price))
            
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

    @staticmethod
    def _create_installments_if_needed(order, enrollment, product, base_price):
        if not order.is_installment_plan or not product.allow_installments or product.installment_count <= 0:
            return
            
        now = timezone.now()
        total_installments = product.installment_count
        duration_days = product.installment_duration_days
        amount_per_installment = base_price / total_installments
        
        # First installment is paid immediately
        InstallmentSchedule.objects.create(
            enrollment=enrollment,
            amount=amount_per_installment,
            due_date=now,
            status='PAID',
            paid_at=now,
            transaction_id=order.transaction_id
        )
        
        # Generate remaining schedules
        for i in range(1, total_installments):
            InstallmentSchedule.objects.create(
                enrollment=enrollment,
                amount=amount_per_installment,
                due_date=now + timedelta(days=duration_days * i),
                status='PENDING'
            )
