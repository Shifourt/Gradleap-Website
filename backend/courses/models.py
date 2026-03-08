from django.db import models
from instructors.models import Instructor

class CourseCategory(models.Model):
    name = models.CharField(max_length=255)
    slug = models.SlugField(unique=True)
    image = models.ImageField(upload_to='course_categories/', blank=True, null=True)

    class Meta:
        verbose_name_plural = "Course Categories"
        
    def __str__(self):
        return self.name

class Course(models.Model):
    COURSE_TYPES = [
        ('RECORDED', 'Recorded'),
        ('LIVE', 'Live'),
    ]
    title = models.CharField(max_length=255)
    slug = models.SlugField(unique=True)
    course_type = models.CharField(max_length=20, choices=COURSE_TYPES, default='RECORDED')
    category = models.ForeignKey(CourseCategory, on_delete=models.SET_NULL, null=True, related_name='courses')
    instructor = models.ForeignKey(Instructor, on_delete=models.SET_NULL, null=True, related_name='courses')
    
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    discounted_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    
    thumbnail = models.ImageField(upload_to='courses/thumbnails/', blank=True, null=True)
    video_url = models.URLField(blank=True, null=True) # Promo video
    
    description = models.TextField(blank=True)
    features = models.JSONField(default=list, blank=True, help_text="List of features (e.g. ['10 hours of video', 'Certificate'])")
    
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.title

    @property
    def final_price(self):
        return self.discounted_price if self.discounted_price else self.price

    @property
    def is_discounted(self):
        return bool(self.discounted_price)

class Batch(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='batches')
    batch_name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, blank=True, null=True)
    start_date = models.DateField()
    end_date = models.DateField()
    enrollment_start_date = models.DateField()
    enrollment_end_date = models.DateField()
    max_students = models.IntegerField(default=50)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    discounted_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    
    def __str__(self):
        return f"{self.course.title} - {self.batch_name}"

    @property
    def is_discounted(self):
        return bool(self.discounted_price)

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
        ('DOCUMENT', 'Document'),
        ('QUIZ', 'Quiz'),
        ('TEXT', 'Text'),
    )
    module = models.ForeignKey(CourseModule, on_delete=models.CASCADE, related_name='lessons')
    title = models.CharField(max_length=255)
    slug = models.SlugField(blank=True, null=True)
    lesson_type = models.CharField(max_length=20, choices=LESSON_TYPES, default='VIDEO')
    
    # Content fields
    content = models.TextField(blank=True, help_text="Text content or HTML from summernote")
    video_url = models.URLField(blank=True, null=True, help_text="Vimeo/YouTube/External URL")
    video_duration = models.CharField(max_length=20, blank=True, null=True, help_text="e.g. 10:30")
    document_file = models.FileField(upload_to='lessons/documents/', blank=True, null=True)
    
    is_preview = models.BooleanField(default=False, help_text="Can be viewed without enrollment")
    order = models.PositiveIntegerField(default=0)
    
    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title

class LiveSession(models.Model):
    batch = models.ForeignKey(Batch, on_delete=models.CASCADE, related_name='live_sessions')
    title = models.CharField(max_length=255)
    date = models.DateField()
    start_time = models.TimeField()
    end_time = models.TimeField()
    meeting_link = models.URLField(blank=True, null=True)
    recording_url = models.URLField(blank=True, null=True)
    description = models.TextField(blank=True)
    is_completed = models.BooleanField(default=False)
    
    class Meta:
        ordering = ['date', 'start_time']

    def __str__(self):
        return f"{self.batch.batch_name} - {self.title}"
