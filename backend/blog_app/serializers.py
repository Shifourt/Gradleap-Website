from rest_framework import serializers
from .models import Category, Post

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'

class PostListSerializer(serializers.ModelSerializer):
    category = serializers.StringRelatedField() # Uses __str__ from Category

    class Meta:
        model = Post
        fields = ('id', 'title', 'slug', 'category', 'author_name', 'cover_image', 'excerpt', 'created_at', 'status')

class PostDetailSerializer(serializers.ModelSerializer):
    category = CategorySerializer()

    class Meta:
        model = Post
        fields = '__all__'
