from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAuthenticated
import os
from .models import Book, BookCategory
from .serializers import BookSerializer, BookCategorySerializer
from orders.models import Enrollment
from orders.serializers import EnrollmentSerializer
from rest_framework.pagination import PageNumberPagination

class StandardResultsSetPagination(PageNumberPagination):
    page_size = 10
    page_size_query_param = 'page_size'
    max_page_size = 100

class BookCategoryListView(generics.ListAPIView):
    queryset = BookCategory.objects.all()
    serializer_class = BookCategorySerializer
    permission_classes = [AllowAny]
    pagination_class = None

from .serializers import BookSerializer, BookListSerializer, BookCategorySerializer

class BookListView(generics.ListAPIView):
    queryset = Book.objects.filter(is_active=True).select_related('category')
    serializer_class = BookListSerializer
    permission_classes = [AllowAny]
    pagination_class = None

from rest_framework.permissions import AllowAny, IsAuthenticated

class BookDetailView(generics.RetrieveAPIView):
    queryset = Book.objects.filter(is_active=True).select_related('category')
    serializer_class = BookSerializer
    lookup_field = 'slug'
    permission_classes = [AllowAny]

# --- STUDENT DASHBOARD STUBS ---
class MyBooksListView(generics.ListAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = EnrollmentSerializer
    pagination_class = None

    def get_queryset(self):
        return Enrollment.objects.filter(user=self.request.user, book__isnull=False).select_related('book')

from django.http import FileResponse
from rest_framework.views import APIView
from rest_framework import status
from rest_framework.response import Response

class BookReadView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        try:
            enrollment = Enrollment.objects.get(pk=pk, user=request.user)
        except Enrollment.DoesNotExist:
            return Response({"detail": "Access denied."}, status=status.HTTP_403_FORBIDDEN)
            
        if not enrollment.book or not enrollment.book.ebook_file:
            return Response({"detail": "PDF file not available."}, status=status.HTTP_404_NOT_FOUND)

        # Assuming `ebook_file` is a FileField/URL
        return FileResponse(enrollment.book.ebook_file.open('rb'), content_type='application/pdf')

class BookDownloadView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        try:
            # We look up based on Enrollment ID to ensure they actually bought THIS book
            enrollment = Enrollment.objects.select_related('book').get(pk=pk, user=request.user)
        except Enrollment.DoesNotExist:
            return Response({"detail": "Access denied. You must purchase this book first."}, status=status.HTTP_403_FORBIDDEN)
            
        book = enrollment.book
        if not book or not book.ebook_file:
            return Response({"detail": "Digital file not available for this book."}, status=status.HTTP_404_NOT_FOUND)

        try:
            file_handle = book.ebook_file.open('rb')
            response = FileResponse(file_handle, content_type='application/pdf')
            # Extract filename or use slug
            filename = os.path.basename(book.ebook_file.name) or f"{book.slug}.pdf"
            response['Content-Disposition'] = f'attachment; filename="{filename}"'
            return response
        except Exception as e:
            return Response({"detail": f"Could not open file: {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
