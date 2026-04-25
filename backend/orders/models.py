from django.db import models
from django.contrib.auth.models import User
from courses.models import Course, Batch
from books.models import Book

class Coupon(models.Model):
    DISCOUNT_TYPES = (
        ('PERCENTAGE', 'Percentage'),
        ('FIXED', 'Fixed Amount'),
    )
    code = models.CharField(max_length=50, unique=True)
    discount_type = models.CharField(max_length=15, choices=DISCOUNT_TYPES, default='PERCENTAGE')
    discount_value = models.DecimalField(max_digits=10, decimal_places=2)
    min_purchase = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    valid_from = models.DateTimeField()
    valid_to = models.DateTimeField()
    active = models.BooleanField(default=True)
    usage_limit = models.PositiveIntegerField(null=True, blank=True)
    times_used = models.PositiveIntegerField(default=0)
    
    # Specific items (optional)
    courses = models.ManyToManyField(Course, blank=True, related_name='coupons')
    books = models.ManyToManyField(Book, blank=True, related_name='coupons')
    
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.code} ({self.discount_value} {self.discount_type})"

    def is_valid(self, user=None):
        from django.utils import timezone
        now = timezone.now()
        if not self.active:
            return False, "Coupon is inactive"
        if now < self.valid_from:
            return False, "Coupon is not yet valid"
        if now > self.valid_to:
            return False, "Coupon has expired"
        if self.usage_limit and self.times_used >= self.usage_limit:
            return False, "Coupon usage limit reached"
        return True, ""

class CartItem(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='cart_items')
    item_type = models.CharField(max_length=20) # 'COURSE', 'BOOK', 'BATCH'
    course = models.ForeignKey(Course, on_delete=models.CASCADE, null=True, blank=True)
    batch = models.ForeignKey(Batch, on_delete=models.CASCADE, null=True, blank=True)
    book = models.ForeignKey(Book, on_delete=models.CASCADE, null=True, blank=True)
    bundle = models.ForeignKey('bundles.Bundle', on_delete=models.CASCADE, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    @property
    def requires_shipping(self):
        if self.item_type == 'BOOK' and self.book:
            return self.book.product_type == 'PHYSICAL'
        return False

    @property
    def item_id(self):
        if self.item_type == 'COURSE' and self.course:
            return self.course.id
        elif self.item_type == 'BATCH' and self.batch:
            return self.batch.id
        elif self.item_type == 'BOOK' and self.book:
            return self.book.id
        return None

class Order(models.Model):
    STATUS_CHOICES = (
        ('PENDING', 'Pending'),
        ('PAID', 'Paid'),
        ('FAILED', 'Failed'),
    )
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='orders', null=True, blank=True)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    discount_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    applied_coupon = models.ForeignKey(Coupon, on_delete=models.SET_NULL, null=True, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING', db_index=True)
    transaction_id = models.CharField(max_length=100, blank=True, null=True, db_index=True)
    
    # Shipping Info
    shipping_name = models.CharField(max_length=255, blank=True, null=True)
    shipping_address = models.TextField(blank=True, null=True)
    shipping_city = models.CharField(max_length=100, blank=True, null=True)
    shipping_postcode = models.CharField(max_length=20, blank=True, null=True)
    shipping_country = models.CharField(max_length=100, blank=True, null=True)
    shipping_phone = models.CharField(max_length=20, blank=True, null=True)
    payment_method = models.CharField(max_length=50, blank=True, null=True)
    is_installment_plan = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)

class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='items')
    item_type = models.CharField(max_length=20)
    course = models.ForeignKey(Course, on_delete=models.SET_NULL, null=True, blank=True)
    batch = models.ForeignKey(Batch, on_delete=models.SET_NULL, null=True, blank=True)
    book = models.ForeignKey(Book, on_delete=models.SET_NULL, null=True, blank=True)
    bundle = models.ForeignKey('bundles.Bundle', on_delete=models.SET_NULL, null=True, blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)

class Enrollment(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='enrollments')
    course = models.ForeignKey(Course, on_delete=models.CASCADE, null=True, blank=True, related_name='enrollments')
    batch = models.ForeignKey(Batch, on_delete=models.CASCADE, null=True, blank=True, related_name='enrollments')
    book = models.ForeignKey(Book, on_delete=models.CASCADE, null=True, blank=True, related_name='enrollments')
    enrolled_at = models.DateTimeField(auto_now_add=True)
    order = models.ForeignKey(Order, on_delete=models.SET_NULL, null=True, blank=True)
    is_eligible_for_certificate = models.BooleanField(default=False)
    is_manually_unrestricted = models.BooleanField(default=False)
    is_manually_restricted = models.BooleanField(default=False)

    class Meta:
        # Django unique_together doesn't work well with multiple NULL columns
        # but for demonstration we'll rely on our logic to not create duplicates.
        pass

    @property
    def is_access_locked(self):
        # 1. If manually restricted by admin, always lock
        if self.is_manually_restricted:
            return True
            
        # 2. If manually unrestricted by admin, never lock
        if self.is_manually_unrestricted:
            return False
            
        from django.utils import timezone
        now = timezone.now()
        # 3. Default: Any pending installment due before now locks access
        return self.installments.filter(status='PENDING', due_date__lt=now).exists()

    @property
    def progress_percentage(self):
        from courses.models import UserLessonProgress, Lesson, LiveSession
        
        # 1. Gather all items to complete
        total_items = 0
        completed_items = 0
        
        # Case A: Recorded Course
        if self.course:
            total_items = Lesson.objects.filter(module__course=self.course).count()
            completed_items = UserLessonProgress.objects.filter(
                user=self.user,
                lesson__module__course=self.course,
                is_completed=True
            ).count()
            
        # Case B: Live Batch
        elif self.batch:
            # Maybe include curriculum lessons too? 
            # For now, let's focus on the LiveSessions in the batch
            sessions = LiveSession.objects.filter(batch=self.batch)
            total_items = sessions.count()
            completed_items = UserLessonProgress.objects.filter(
                user=self.user,
                live_session__in=sessions,
                is_completed=True
            ).count()
            
        if total_items == 0:
            return 0
            
        return int((completed_items / total_items) * 100)

class InstallmentSchedule(models.Model):
    STATUS_CHOICES = (
        ('PENDING', 'Pending'),
        ('PAID', 'Paid'),
    )
    enrollment = models.ForeignKey(Enrollment, on_delete=models.CASCADE, related_name='installments')
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    due_date = models.DateTimeField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING', db_index=True)
    paid_at = models.DateTimeField(null=True, blank=True)
    transaction_id = models.CharField(max_length=100, blank=True, null=True, db_index=True)

    def __str__(self):
        return f"{self.enrollment.user.username} - {self.amount} ({self.status})"
