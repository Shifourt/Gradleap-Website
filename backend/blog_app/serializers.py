from rest_framework import serializers
from .models import Category, Post, Comment

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'

class PostListSerializer(serializers.ModelSerializer):
    category = CategorySerializer() # Uses __str__ from Category

    class Meta:
        model = Post
        fields = ('id', 'title', 'slug', 'category', 'author_name', 'cover_image', 'excerpt', 'created_at', 'status', 'is_featured')

class CommentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Comment
        fields = ('id', 'author_name', 'content', 'created_at')

class PostDetailSerializer(serializers.ModelSerializer):
    category = CategorySerializer()
    comments = serializers.SerializerMethodField()

    class Meta:
        model = Post
        fields = ('id', 'title', 'slug', 'category', 'author_name', 'cover_image', 'excerpt', 'content', 'status', 'is_featured', 'created_at', 'updated_at', 'comments')

    def get_comments(self, obj):
        # Only return approved comments
        approved_comments = obj.comments.filter(is_approved=True).order_by('-created_at')
        return CommentSerializer(approved_comments, many=True).data
