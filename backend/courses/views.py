from rest_framework import generics
from rest_framework.permissions import AllowAny
from .models import Course, CourseCategory, Batch, Lesson, LiveSession
from .serializers import CourseSerializer, CourseCategorySerializer, BatchSerializer
from rest_framework.pagination import PageNumberPagination

class StandardResultsSetPagination(PageNumberPagination):
    page_size = 10
    page_size_query_param = 'page_size'
    max_page_size = 100

class CourseCategoryListView(generics.ListAPIView):
    queryset = CourseCategory.objects.all()
    serializer_class = CourseCategorySerializer
    permission_classes = [AllowAny]
    # Assuming frontend expects a straight list without pagination
    pagination_class = None

class CourseListView(generics.ListAPIView):
    queryset = Course.objects.filter(is_active=True).select_related('category', 'instructor')
    serializer_class = CourseSerializer
    permission_classes = [AllowAny]
    pagination_class = StandardResultsSetPagination

from rest_framework.permissions import AllowAny, IsAuthenticated

class CourseDetailView(generics.RetrieveAPIView):
    queryset = Course.objects.filter(is_active=True).select_related('category', 'instructor')
    serializer_class = CourseSerializer
    lookup_field = 'slug'
    permission_classes = [AllowAny]

# --- STUDENT DASHBOARD ---
class MyCoursesListView(generics.ListAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = CourseSerializer
    pagination_class = None

    def get_queryset(self):
        return Course.objects.filter(enrollment__user=self.request.user, course_type='RECORDED').distinct()

class MyBatchesListView(generics.ListAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = BatchSerializer
    pagination_class = None

    def get_queryset(self):
        return Batch.objects.filter(enrollment__user=self.request.user).distinct()

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

class LessonDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        try:
            lesson = Lesson.objects.get(pk=pk)
        except Lesson.DoesNotExist:
            return Response({"detail": "Lesson not found."}, status=status.HTTP_404_NOT_FOUND)

        # Security check: User must be enrolled in the course this lesson belongs to
        user_is_enrolled = lesson.module.course.enrollments.filter(user=request.user).exists()
        
        # If it's a preview lesson, anyone logged in can view it (optional logic, based on your frontend)
        if not user_is_enrolled and not lesson.is_preview:
            return Response({"detail": "You do not have access to this lesson."}, status=status.HTTP_403_FORBIDDEN)

        data = {
            "id": lesson.id,
            "title": lesson.title,
            "slug": lesson.slug,
            "lesson_type": lesson.lesson_type,
            "video_url": lesson.video_url,
            "video_duration": lesson.video_duration,
            "document_file": lesson.document_file.url if lesson.document_file else None,
            "content": lesson.content,
            "order": lesson.order,
            "is_locked": False if user_is_enrolled else not lesson.is_preview
        }
        return Response(data, status=status.HTTP_200_OK)

class LiveSessionDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        try:
            session = LiveSession.objects.get(pk=pk)
        except LiveSession.DoesNotExist:
            return Response({"detail": "Live session not found."}, status=status.HTTP_404_NOT_FOUND)

        # Check enrollment
        if not session.batch.enrollments.filter(user=request.user).exists():
            return Response({"detail": "You do not have access to this batch."}, status=status.HTTP_403_FORBIDDEN)

        data = {
            "id": session.id,
            "title": session.title,
            "date": session.date,
            "start_time": session.start_time,
            "end_time": session.end_time,
            "meeting_link": session.meeting_link,
            "recording_url": session.recording_url,
            "description": session.description,
            "is_completed": session.is_completed,
        }
        return Response(data, status=status.HTTP_200_OK)
