from rest_framework import serializers
from .models import Bundle
from courses.serializers import CourseSerializer
from books.serializers import BookSerializer

class BundleSerializer(serializers.ModelSerializer):
    courses = CourseSerializer(many=True, read_only=True)
    books = BookSerializer(many=True, read_only=True)
    
    total_original_price = serializers.ReadOnlyField()
    bundle_price = serializers.ReadOnlyField()
    savings = serializers.ReadOnlyField()

    class Meta:
        model = Bundle
        fields = [
            'id', 'title', 'slug', 'description', 'thumbnail', 
            'courses', 'books', 'discount_percentage',
            'total_original_price', 'bundle_price', 'savings',
            'is_active', 'created_at'
        ]
