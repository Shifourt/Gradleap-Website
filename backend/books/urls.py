from django.urls import path
from .views import BookListView, BookCategoryListView, BookDetailView, MyBooksListView, BookReadView, BookDownloadView

urlpatterns = [
    path('books/', BookListView.as_view(), name='book_list'),
    path('books/<slug:slug>/', BookDetailView.as_view(), name='book_detail'),
    path('book-categories/', BookCategoryListView.as_view(), name='book_categories'),
    path('my-books/', MyBooksListView.as_view(), name='my_books'),
    path('my-books/<int:pk>/read/', BookReadView.as_view(), name='book_read'),
    path('my-books/<int:pk>/download/', BookDownloadView.as_view(), name='book_download'),
]
