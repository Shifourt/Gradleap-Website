from django.db import models
from instructors.models import Instructor

class CourseCategory(models.Model):
    name = models.CharField(max_length=255)
    slug = models.SlugField(unique=True)
    image = models.ImageField(upload_to='course_categories/', blank=True, null=True)

    class Meta:
        verbose_name_plural = "Course Categories"
        ordering = ['id']
        
    def __str__(self):
        return self.name

class Course(models.Model):
    COURSE_TYPES = [
        ('RECORDED', 'Recorded'),
        ('LIVE', 'Live'),
    ]
    title = models.CharField(max_length=255)
    slug = models.SlugField(unique=True)
    course_type = models.CharField(max_length=20, choices=COURSE_TYPES, default='RECORDED', db_index=True)
    category = models.ForeignKey(CourseCategory, on_delete=models.SET_NULL, null=True, related_name='courses')
    instructors = models.ManyToManyField(Instructor, related_name='courses', blank=True)
    
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    discounted_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    
    thumbnail = models.ImageField(upload_to='courses/thumbnails/', blank=True, null=True)
    video_url = models.URLField(blank=True, null=True) # Promo video
    
    description = models.TextField(blank=True)
    short_description = models.TextField(blank=True)
    
    is_featured = models.BooleanField(default=False, db_index=True)
    is_discounted = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    # Installment fields
    allow_installments = models.BooleanField(default=False)
    installment_count = models.IntegerField(default=1)
    installment_duration_days = models.IntegerField(default=30)
    installment_total_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    
    def __str__(self):
        return self.title

    @property
    def final_price(self):
        if self.is_discounted and self.discounted_price:
            return self.discounted_price
        return self.price

    class Meta:
        ordering = ['-created_at']

    def is_discounted_display(self):
        return self.is_discounted

class Batch(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='batches')
    batch_name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, blank=True, null=True)
    start_date = models.DateField()
    end_date = models.DateField()
    enrollment_start_date = models.DateField()
    enrollment_end_date = models.DateField()
    max_students = models.IntegerField(default=50)
    
    def __str__(self):
        return f"{self.course.title} - {self.batch_name}"

    def save(self, *args, **kwargs):
        from django.utils.text import slugify

        # Handle unique slug generation by prefixing with course slug
        if not self.slug:
             base_slug = slugify(self.batch_name)
             self.slug = f"{self.course.slug}-{base_slug}"

        super().save(*args, **kwargs)

    @property
    def is_discounted(self):
        return self.course.is_discounted

    @property
    def price(self):
        return self.course.price

    @property
    def discounted_price(self):
        return self.course.discounted_price

    @property
    def allow_installments(self):
        return self.course.allow_installments

    @property
    def installment_count(self):
        return self.course.installment_count

    @property
    def installment_duration_days(self):
        return self.course.installment_duration_days

    @property
    def installment_total_price(self):
        return self.course.installment_total_price

class CourseModule(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='modules')
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.course.title} - {self.title}"

class Lesson(models.Model):
    LESSON_TYPES = (
        ('VIDEO', 'Video'),
        ('LIVE', 'Live'),
        ('DOCUMENT', 'Document'),
        ('QUIZ', 'Quiz'),
        ('TEXT', 'Text'),
    )
    module = models.ForeignKey(CourseModule, on_delete=models.CASCADE, related_name='lessons')
    title = models.CharField(max_length=255)
    slug = models.SlugField(blank=True, null=True)
    lesson_type = models.CharField(max_length=20, choices=LESSON_TYPES, default='VIDEO', db_index=True)
    
    # Content fields
    content = models.TextField(blank=True, help_text="Text content or HTML from summernote")
    video_url = models.URLField(blank=True, null=True, help_text="Vimeo/YouTube/External URL")
    video_duration = models.CharField(max_length=20, blank=True, null=True, help_text="e.g. 10:30")
    document_file = models.FileField(upload_to='lessons/documents/', blank=True, null=True)
    live_link = models.URLField(blank=True, null=True, help_text="Zoom/Meet Link")
    
    # Quiz Specific fields
    quiz_duration = models.PositiveIntegerField(blank=True, null=True, help_text="Duration in minutes (optional)")
    quiz_pass_percentage = models.PositiveIntegerField(default=50, help_text="Percentage required to pass")
    total_questions = models.PositiveIntegerField(default=0, help_text="Total number of questions")
    
    is_preview = models.BooleanField(default=False, help_text="Can be viewed without enrollment")
    order = models.PositiveIntegerField(default=0)
    
    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title

class LiveSession(models.Model):
    SESSION_TYPES = (
        ('LIVE', 'Live Session'),
        ('DOCUMENT', 'Resource/Doc'),
        ('QUIZ', 'Assessment'),
    )
    batch = models.ForeignKey(Batch, on_delete=models.CASCADE, related_name='live_sessions')
    title = models.CharField(max_length=255)
    session_type = models.CharField(max_length=20, choices=SESSION_TYPES, default='LIVE', db_index=True)
    
    # Timing fields: Mandatory ONLY for LIVE sessions
    date = models.DateField(null=True, blank=True)
    start_time = models.TimeField(null=True, blank=True)
    end_time = models.TimeField(null=True, blank=True)
    
    # Specific content fields
    meeting_link = models.URLField(blank=True, null=True, help_text="Zoom/Meet Link")
    recording_url = models.URLField(blank=True, null=True, help_text="Vimeo/YouTube/External URL")
    document_file = models.FileField(upload_to='live_sessions/documents/', blank=True, null=True)
    
    # Linked Quiz (optional if using external assessment)
    quiz = models.ForeignKey(Lesson, on_delete=models.SET_NULL, null=True, blank=True, limit_choices_to={'lesson_type': 'QUIZ'}, related_name='linked_sessions')
    
    # Standalone Quiz fields (matching Lesson model)
    quiz_duration = models.PositiveIntegerField(blank=True, null=True, help_text="Duration in minutes")
    quiz_pass_percentage = models.PositiveIntegerField(default=50)
    total_questions = models.PositiveIntegerField(default=0)
    order = models.PositiveIntegerField(default=0)
    
    description = models.TextField(blank=True)
    is_completed = models.BooleanField(default=False)
    
    class Meta:
        ordering = ['order', 'date', 'start_time']

    def __str__(self):
        return f"{self.batch.batch_name} - {self.title}"

from django.contrib.auth.models import User

class QuizQuestion(models.Model):
    QUESTION_TYPES = (
        ('SINGLE', 'Single Choice'),
        ('MULTIPLE', 'Multiple Choice'),
        ('TRUE_FALSE', 'True/False'),
    )
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name='questions', null=True, blank=True)
    live_session = models.ForeignKey(LiveSession, on_delete=models.CASCADE, related_name='live_questions', null=True, blank=True)
    type = models.CharField(max_length=20, choices=QUESTION_TYPES, default='SINGLE')
    question = models.TextField()
    description = models.TextField(blank=True, help_text="Explanation shown after answering")
    image = models.ImageField(upload_to='quiz_images/', blank=True, null=True)
    
    options = models.JSONField(default=list, help_text="List of options, e.g. ['A', 'B', 'C']")
    correct_answers = models.JSONField(default=list, help_text="List of correct options, e.g. ['A']")
    
    point = models.PositiveIntegerField(default=1)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.lesson.title} - {self.question[:30]}"

class QuizAttempt(models.Model):
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name='attempts', null=True, blank=True)
    live_session = models.ForeignKey(LiveSession, on_delete=models.CASCADE, related_name='attempts', null=True, blank=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='quiz_attempts')
    total_score = models.DecimalField(max_digits=5, decimal_places=2, default=0.0)
    earned_score = models.DecimalField(max_digits=5, decimal_places=2, default=0.0)
    passed = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        title = self.lesson.title if self.lesson else self.live_session.title
        return f"{self.user.username} - {title}"

class QuizAttemptQuestion(models.Model):
    attempt = models.ForeignKey(QuizAttempt, on_delete=models.CASCADE, related_name='answers')
    question = models.ForeignKey(QuizQuestion, on_delete=models.CASCADE)
    user_answer = models.JSONField(default=list)
    is_correct = models.BooleanField(default=False)
    earned_points = models.DecimalField(max_digits=5, decimal_places=2, default=0.0)

    def __str__(self):
        return f"{self.attempt} - {self.question.id}"

class UserLessonProgress(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='lesson_progresses')
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name='progresses', null=True, blank=True)
    live_session = models.ForeignKey(LiveSession, on_delete=models.CASCADE, related_name='progresses', null=True, blank=True)
    is_completed = models.BooleanField(default=False)
    completed_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ('user', 'lesson')

    def __str__(self):
        return f"{self.user.username} - {self.lesson.title} - {'Completed' if self.is_completed else 'Pending'}"

import uuid

class Certificate(models.Model):
    enrollment = models.OneToOneField('orders.Enrollment', on_delete=models.CASCADE, related_name='certificate')
    certificate_id = models.CharField(max_length=50, unique=True, default=uuid.uuid4)
    issued_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Certificate {self.certificate_id} for {self.enrollment.user.username}"
