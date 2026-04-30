from rest_framework import serializers
from .models import Book, BookCategory

class BookCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = BookCategory
        fields = '__all__'

class BookListSerializer(serializers.ModelSerializer):
    """ Lightweight serializer for library listing """
    category = BookCategorySerializer(read_only=True)
    final_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    
    class Meta:
        model = Book
        fields = [
            'id', 'title', 'slug', 'category', 'author', 'product_type', 
            'price', 'is_discounted', 'discounted_price', 'discount_percentage', 
            'thumbnail', 'is_featured', 'is_active', 'final_price', 'stock', 'is_in_stock'
        ]

class BookSerializer(serializers.ModelSerializer):
    """ Full details for single book page """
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
