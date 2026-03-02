from rest_framework import generics
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from .models import Post, Comment
from .serializers import PostListSerializer, PostDetailSerializer, CommentSerializer

class PostListView(generics.ListAPIView):
    queryset = Post.objects.filter(status='PUBLISHED').order_by('-created_at')
    serializer_class = PostListSerializer
    permission_classes = [AllowAny]

class FeaturedPostListView(generics.ListAPIView):
    queryset = Post.objects.filter(status='PUBLISHED', is_featured=True).order_by('-created_at')
    serializer_class = PostListSerializer
    permission_classes = [AllowAny]

class PostDetailView(generics.RetrieveAPIView):
    queryset = Post.objects.filter(status='PUBLISHED')
    serializer_class = PostDetailSerializer
    lookup_field = 'slug'
    permission_classes = [AllowAny]

class CreateCommentView(generics.CreateAPIView):
    serializer_class = CommentSerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        slug = self.kwargs.get('slug')
        post = generics.get_object_or_404(Post, slug=slug, status='PUBLISHED')
        serializer.save(post=post)
