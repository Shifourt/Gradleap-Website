from django.urls import path
from .views import PostListView, PostDetailView, CreateCommentView

urlpatterns = [
    path('', PostListView.as_view(), name='post-list'),
    path('<slug:slug>/', PostDetailView.as_view(), name='post-detail'),
    path('<slug:slug>/comments/', CreateCommentView.as_view(), name='create-comment'),
]
