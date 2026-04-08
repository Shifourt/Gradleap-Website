from django.db import models

class BookCategory(models.Model):
    name = models.CharField(max_length=255)
    slug = models.SlugField(unique=True)

    class Meta:
        verbose_name_plural = "Book Categories"
        ordering = ['id']
        
    def __str__(self):
        return self.name

class Book(models.Model):
    PRODUCT_TYPES = [
        ('DIGITAL', 'Digital'),
        ('PHYSICAL', 'Physical'),
    ]
    title = models.CharField(max_length=255)
    slug = models.SlugField(unique=True)
    category = models.ForeignKey(BookCategory, on_delete=models.SET_NULL, null=True, related_name='books')
    author = models.CharField(max_length=255, default='GradLeap Author')
    product_type = models.CharField(max_length=20, choices=PRODUCT_TYPES, default='DIGITAL')
    
    isbn = models.CharField(max_length=50, blank=True, null=True)
    released_date = models.DateField(blank=True, null=True)
    pages = models.PositiveIntegerField(default=0)
    language = models.CharField(max_length=100, default='Bengali')
    
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    is_discounted = models.BooleanField(default=False)
    discounted_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    discount_percentage = models.DecimalField(max_digits=5, decimal_places=2, default=0.00)
    
    cover_image = models.ImageField(upload_to='books/covers/', blank=True, null=True) 
    thumbnail = models.ImageField(upload_to='books/thumbnails/', blank=True, null=True) 
    
    preview_url = models.URLField(blank=True, null=True, help_text="Link to read preview")
    ebook_file = models.FileField(upload_to='books/ebooks/', blank=True, null=True, help_text="Full PDF for digital books") 
    
    description = models.TextField(blank=True)
    
    stock = models.PositiveIntegerField(default=0, help_text="Only used for physical books")
    weight = models.DecimalField(max_digits=10, decimal_places=2, default=0.00, help_text="Weight in kg")
    
    is_featured = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def save(self, *args, **kwargs):
        if not self.slug:
            from django.utils.text import slugify
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title

    class Meta:
        ordering = ['-created_at']

    @property
    def final_price(self):
        if self.is_discounted and self.discounted_price:
            return self.discounted_price
        return self.price

    @property
    def is_digital(self):
        return self.product_type == 'DIGITAL'

    @property
    def is_in_stock(self):
        if self.is_digital:
            return True
        return self.stock > 0
