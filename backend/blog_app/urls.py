from django.urls import path
from .views import PostListView, PostDetailView, CreateCommentView, FeaturedPostListView

urlpatterns = [
    path('featured/', FeaturedPostListView.as_view(), name='featured-post-list'),
    path('', PostListView.as_view(), name='post-list'),
    path('<slug:slug>/', PostDetailView.as_view(), name='post-detail'),
    path('<slug:slug>/comments/', CreateCommentView.as_view(), name='create-comment'),
]
