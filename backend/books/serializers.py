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
    stock = serializers.IntegerField(read_only=True)

    class Meta:
        model = Book
        fields = '__all__'
