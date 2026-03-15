from rest_framework import serializers
from .models import Book, BookCategory

class BookCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = BookCategory
        fields = '__all__'

class BookSerializer(serializers.ModelSerializer):
    category = BookCategorySerializer(read_only=True)
    final_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    is_digital = serializers.BooleanField(read_only=True)
    is_in_stock = serializers.BooleanField(read_only=True)

    class Meta:
        model = Book
        fields = [
            'id', 'title', 'slug', 'category', 'author', 'product_type', 'isbn', 
            'released_date', 'pages', 'language', 'price', 'is_discounted', 
            'discounted_price', 'discount_percentage', 'cover_image', 'thumbnail', 
            'preview_url', 'ebook_file', 'description', 'stock', 'weight', 'is_featured', 
            'is_active', 'created_at', 'final_price', 'is_digital', 'is_in_stock'
        ]
