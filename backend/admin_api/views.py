from rest_framework import generics, status, viewsets
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from rest_framework.decorators import action
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from core.permissions import IsStaff, IsStaffOrInstructor
from django.db.models import Sum, Count
from orders.models import Order, Enrollment
from django.contrib.auth.models import User
from accounts.models import UserProfile
from courses.models import Course, CourseCategory, QuizAttempt, CourseModule, Lesson, Batch, QuizQuestion, LiveSession
from books.models import Book, BookCategory
from support.models import SupportTicket, ConsultationRequest, TicketCategory
from instructors.models import Instructor
from instructors.serializers import InstructorSerializer
from .serializers import (
    AdminRecentTransactionSerializer, AdminEnrollmentFeedSerializer,
    AdminOrderSerializer, AdminEnrollmentSerializer,
    AdminStudentSerializer, AdminInstructorSerializer,
    AdminCourseCategorySerializer, AdminCourseSerializer,
    AdminBookCategorySerializer, AdminBookSerializer,
    AdminSupportTicketSerializer, AdminConsultationSerializer,
    AdminQuizAttemptSerializer, AdminTicketCategorySerializer,
    AdminModuleSerializer, AdminLessonSerializer, AdminCourseDetailSerializer,
    AdminBatchSerializer, AdminQuizQuestionSerializer, AdminLiveSessionSerializer
)

class DashboardStatsView(APIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]

    def get(self, request):
        user = request.user
        
        # If instructor, maybe filter by instructor's courses?
        # For now, let's keep it simple or return global stats for staff.
        # If the user is just an INSTRUCTOR, they might seeing less. Let's do global for now.
        if user.profile.role == 'INSTRUCTOR':
            # This would logically be constrained to the instructor's courses.
            pass
            
        total_revenue = Order.objects.filter(status='COMPLETED').aggregate(total=Sum('total_amount'))['total'] or 0
        total_students = User.objects.filter(profile__role='STUDENT').count()
        active_enrollments = Enrollment.objects.count()
        pending_orders = Order.objects.filter(status='PENDING').count()
        
        return Response({
            "total_revenue": total_revenue,
            "total_students": total_students,
            "active_enrollments": active_enrollments,
            "pending_orders": pending_orders
        })

class RecentTransactionsView(generics.ListAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminRecentTransactionSerializer
    
    def get_queryset(self):
        return Order.objects.all().order_by('-created_at')[:5]

class EnrollmentFeedView(generics.ListAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminEnrollmentFeedSerializer
    
    def get_queryset(self):
        return Enrollment.objects.all().order_by('-enrolled_at')[:5]

class OrderListView(generics.ListAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminOrderSerializer
    
    def get_queryset(self):
        return Order.objects.all().order_by('-created_at')

class OrderDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminOrderSerializer
    queryset = Order.objects.all()

class EnrollmentListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminEnrollmentSerializer
    
    def get_queryset(self):
        return Enrollment.objects.all().order_by('-enrolled_at')

class EnrollmentDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminEnrollmentSerializer
    queryset = Enrollment.objects.all()

class StudentListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminStudentSerializer
    
    def get_queryset(self):
        return User.objects.filter(profile__role='STUDENT').order_by('-date_joined')

class StudentDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminStudentSerializer
    
    def get_queryset(self):
        return User.objects.filter(profile__role='STUDENT')

class UserInstructorListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminInstructorSerializer
    
    def get_queryset(self):
        return User.objects.filter(profile__role='INSTRUCTOR').order_by('-date_joined')

class UserInstructorDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminInstructorSerializer
    
    def get_queryset(self):
        return User.objects.filter(profile__role='INSTRUCTOR')

# Catalog Management Views

class InstructorListView(generics.ListCreateAPIView):
    """ Used for picking display profiles in Course Form """
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = InstructorSerializer
    queryset = Instructor.objects.all()

class InstructorDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = InstructorSerializer
    queryset = Instructor.objects.all()

class CourseCategoryListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminCourseCategorySerializer
    queryset = CourseCategory.objects.all()

class CourseCategoryDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminCourseCategorySerializer
    queryset = CourseCategory.objects.all()

class CourseViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    
    def get_serializer_class(self):
        if self.action == 'retrieve':
            return AdminCourseDetailSerializer
        return AdminCourseSerializer

    def get_queryset(self):
        user = self.request.user
        if user.profile.role == 'INSTRUCTOR':
            # Try to find the instructor profile linked to the user
            try:
                instructor = user.instructor_profile
                return Course.objects.filter(instructor=instructor).order_by('-created_at')
            except:
                return Course.objects.none()
        return Course.objects.all().order_by('-created_at')

    def perform_create(self, serializer):
        user = self.request.user
        if user.profile.role == 'INSTRUCTOR':
            try:
                instructor = user.instructor_profile
                serializer.save(instructor=instructor)
            except:
                # Fallback or error if no profile linked
                serializer.save()
        else:
            serializer.save()

    @action(detail=True, methods=['get', 'post'])
    def modules(self, request, pk=None):
        course = self.get_object()
        if request.method == 'POST':
            serializer = AdminModuleSerializer(data=request.data)
            if serializer.is_valid():
                serializer.save(course=course)
                return Response(serializer.data, status=status.HTTP_201_CREATED)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        modules = course.modules.all().order_by('order')
        serializer = AdminModuleSerializer(modules, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['get', 'post'])
    def batches(self, request, pk=None):
        course = self.get_object()
        if request.method == 'POST':
            serializer = AdminBatchSerializer(data=request.data)
            if serializer.is_valid():
                serializer.save(course=course)
                return Response(serializer.data, status=status.HTTP_201_CREATED)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
            
        batches = course.batches.all().order_by('-start_date')
        serializer = AdminBatchSerializer(batches, many=True)
        return Response(serializer.data)

class BookCategoryListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminBookCategorySerializer
    queryset = BookCategory.objects.all()

class BookCategoryDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminBookCategorySerializer
    queryset = BookCategory.objects.all()

class BookListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminBookSerializer
    queryset = Book.objects.all().order_by('-created_at')
    parser_classes = (MultiPartParser, FormParser, JSONParser)

class BookDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminBookSerializer
    queryset = Book.objects.all()
    parser_classes = (MultiPartParser, FormParser, JSONParser)

# Support & Assessments Views

class SupportTicketListView(generics.ListAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminSupportTicketSerializer
    queryset = SupportTicket.objects.all().order_by('-created_at')

class SupportTicketDetailView(generics.RetrieveUpdateAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminSupportTicketSerializer
    queryset = SupportTicket.objects.all()

class ConsultationRequestListView(generics.ListAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminConsultationSerializer
    queryset = ConsultationRequest.objects.all().order_by('-created_at')

class ConsultationRequestDetailView(generics.RetrieveUpdateAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminConsultationSerializer
    queryset = ConsultationRequest.objects.all()

class TicketCategoryListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminTicketCategorySerializer
    queryset = TicketCategory.objects.all()

class TicketCategoryDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminTicketCategorySerializer
    queryset = TicketCategory.objects.all()

class QuizAttemptListView(generics.ListAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminQuizAttemptSerializer
    
    def get_queryset(self):
        user = self.request.user
        if user.profile.role == 'INSTRUCTOR':
            # Instructors only see attempts for their courses
            return QuizAttempt.objects.filter(lesson__course_module__course__instructor=user).order_by('-created_at')
        return QuizAttempt.objects.all().order_by('-created_at')

class QuizAttemptDetailView(generics.RetrieveDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminQuizAttemptSerializer
    
    def get_queryset(self):
        user = self.request.user
        if user.profile.role == 'INSTRUCTOR':
            return QuizAttempt.objects.filter(lesson__course_module__course__instructor=user)
        return QuizAttempt.objects.all()

# Module & Lesson Management

class CourseModuleListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminModuleSerializer

    def get_queryset(self):
        course_id = self.kwargs.get('course_id')
        if course_id:
            return CourseModule.objects.filter(course_id=course_id).order_by('order')
        return CourseModule.objects.all().order_by('order')

    def perform_create(self, serializer):
        course_id = self.kwargs.get('course_id')
        if course_id:
            serializer.save(course_id=course_id)
        else:
            serializer.save()

class CourseModuleDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminModuleSerializer
    queryset = CourseModule.objects.all()

class LessonListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminLessonSerializer
    parser_classes = (MultiPartParser, FormParser, JSONParser)

    def get_queryset(self):
        module_id = self.kwargs.get('module_id')
        if module_id:
            return Lesson.objects.filter(module_id=module_id).order_by('order')
        return Lesson.objects.all().order_by('order')

    def perform_create(self, serializer):
        module_id = self.kwargs.get('module_id')
        if module_id:
            serializer.save(module_id=module_id)
        else:
            serializer.save()

class LessonDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminLessonSerializer
    queryset = Lesson.objects.all()

class BatchListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminBatchSerializer

    def get_queryset(self):
        course_id = self.kwargs.get('course_id')
        if course_id:
            return Batch.objects.filter(course_id=course_id).order_by('start_date')
        return Batch.objects.all().order_by('start_date')

    def perform_create(self, serializer):
        course_id = self.kwargs.get('course_id')
        if course_id:
            serializer.save(course_id=course_id)
        else:
            serializer.save()

class BatchDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminBatchSerializer
    queryset = Batch.objects.all()
class QuizQuestionViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminQuizQuestionSerializer
    parser_classes = (MultiPartParser, FormParser, JSONParser)

    def get_queryset(self):
        lesson_id = self.request.query_params.get('lesson_id')
        if lesson_id:
            return QuizQuestion.objects.filter(lesson_id=lesson_id).order_by('order')
        return QuizQuestion.objects.all().order_by('order')

    def perform_create(self, serializer):
        lesson_id = self.request.data.get('lesson')
        if lesson_id:
            serializer.save(lesson_id=lesson_id)
        else:
            serializer.save()

class LiveSessionListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminLiveSessionSerializer

    def get_queryset(self):
        batch_id = self.kwargs.get('batch_id')
        if batch_id:
            return LiveSession.objects.filter(batch_id=batch_id).order_by('date', 'start_time')
        return LiveSession.objects.all().order_by('date', 'start_time')

    def perform_create(self, serializer):
        batch_id = self.kwargs.get('batch_id')
        if batch_id:
            serializer.save(batch_id=batch_id)
        else:
            serializer.save()

class LiveSessionDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminLiveSessionSerializer
    queryset = LiveSession.objects.all()
