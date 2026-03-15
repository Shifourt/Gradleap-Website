from rest_framework import generics
from rest_framework.permissions import AllowAny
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

class BookListView(generics.ListAPIView):
    queryset = Book.objects.filter(is_active=True).select_related('category')
    serializer_class = BookSerializer
    permission_classes = [AllowAny]
    pagination_class = StandardResultsSetPagination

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
