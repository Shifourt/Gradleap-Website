from django.db import models
from django.utils.text import slugify
from courses.models import Course
from books.models import Book

class Bundle(models.Model):
    title = models.CharField(max_length=255)
    slug = models.SlugField(unique=True, blank=True)
    description = models.TextField(blank=True)
    thumbnail = models.ImageField(upload_to='bundles/thumbnails/', blank=True, null=True)
    
    # 🏹 Future-Proof Relationships
    courses = models.ManyToManyField(Course, blank=True, related_name='bundles')
    books = models.ManyToManyField(Book, blank=True, related_name='bundles')
    
    discount_percentage = models.DecimalField(max_digits=5, decimal_places=2, default=0.00)
    is_active = models.BooleanField(default=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    @property
    def total_original_price(self):
        course_total = sum(course.final_price for course in self.courses.all())
        book_total = sum(book.final_price for book in self.books.all())
        return course_total + book_total

    @property
    def bundle_price(self):
        original = self.total_original_price
        savings = (original * self.discount_percentage) / 100
        return original - savings

    @property
    def savings(self):
        return self.total_original_price - self.bundle_price

    def __str__(self):
        return self.title

    class Meta:
        ordering = ['-created_at']
