from rest_framework import generics
from rest_framework.permissions import AllowAny
from .models import Post
from .serializers import PostListSerializer, PostDetailSerializer

class PostListView(generics.ListAPIView):
    queryset = Post.objects.filter(status='PUBLISHED').order_by('-created_at')
    serializer_class = PostListSerializer
    permission_classes = [AllowAny]

class PostDetailView(generics.RetrieveAPIView):
    queryset = Post.objects.filter(status='PUBLISHED')
    serializer_class = PostDetailSerializer
    lookup_field = 'slug'
    permission_classes = [AllowAny]
