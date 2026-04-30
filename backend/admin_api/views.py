from django.conf import settings
from django.core.mail import send_mail
from django.utils.crypto import get_random_string
from rest_framework import generics, status, viewsets

from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from rest_framework.decorators import action
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from core.permissions import IsStaff, IsStaffOrInstructor
from django.db.models import Sum, Count
from orders.models import Order, Enrollment, Coupon
from django.contrib.auth.models import User
from accounts.models import UserProfile
from courses.models import Course, CourseCategory, QuizAttempt, CourseModule, Lesson, Batch, QuizQuestion, LiveSession
from books.models import Book, BookCategory
from support.models import SupportTicket, ConsultationRequest, TicketCategory, TicketMessage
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
    AdminBatchSerializer, AdminQuizQuestionSerializer, AdminLiveSessionSerializer,
    AdminBlogCategorySerializer, AdminBlogPostSerializer, AdminBlogCommentSerializer,
    AdminCouponSerializer, AdminInstallmentScheduleSerializer,
    AdminServiceRequestSerializer, AdminFreeResourceSerializer,
    AdminBundleSerializer
)
from requests_app.models import ServiceRequest as ServiceRequestModel
from blog_app.models import Category as BlogCategory, Post as BlogPost, Comment as BlogComment
from orders.models import InstallmentSchedule
from resources.models import FreeResource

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
            
        from django.utils import timezone
        from datetime import timedelta
        from django.db.models.functions import TruncDate
        
        # Core Stats
        revenue_qs = Order.objects.filter(status__in=['PAID', 'COMPLETED'])
        total_revenue = revenue_qs.aggregate(total=Sum('total_amount'))['total'] or 0
        total_students = User.objects.filter(profile__role='STUDENT').count()
        active_enrollments = Enrollment.objects.count()
        pending_orders = Order.objects.filter(status='PENDING').count()
        
        # --- Revenue Trend (Last 30 Days) ---
        end_date = timezone.now().date()
        start_date = end_date - timedelta(days=29)
        
        revenue_stats = revenue_qs.filter(
            created_at__date__gte=start_date,
            created_at__date__lte=end_date
        ).annotate(date=TruncDate('created_at')) \
         .values('date') \
         .annotate(amount=Sum('total_amount')) \
         .order_by('date')
        
        revenue_map = {s['date']: float(s['amount']) for s in revenue_stats}
        revenue_trend = []
        curr = start_date
        while curr <= end_date:
            revenue_trend.append({
                "date": curr.strftime('%b %d'),
                "revenue": revenue_map.get(curr, 0)
            })
            curr += timedelta(days=1)
            
        # --- Enrollment Distribution ---
        enrollment_mix = [
            {"name": "Recorded", "value": Enrollment.objects.filter(course__course_type='RECORDED').count()},
            {"name": "Live", "value": Enrollment.objects.filter(course__course_type='LIVE').count()},
            {"name": "Books", "value": Enrollment.objects.filter(book__isnull=False).count()},
        ]

        # --- Top 5 Courses ---
        top_courses_qs = Course.objects.annotate(
            student_count=Count('enrollments')
        ).order_by('-student_count')[:5]
        
        top_courses = [
            {"name": c.title[:15] + "...", "students": c.student_count} 
            for c in top_courses_qs
        ]
        
        return Response({
            "total_revenue": total_revenue,
            "total_students": total_students,
            "active_enrollments": active_enrollments,
            "pending_orders": pending_orders,
            "revenue_trend": revenue_trend,
            "enrollment_mix": enrollment_mix,
            "top_courses": top_courses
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

class ToggleEnrollmentRestrictionView(APIView):
    permission_classes = [IsAuthenticated, IsStaff]

    def post(self, request, pk):
        try:
            enrollment = Enrollment.objects.get(pk=pk)
            
            # Logic: Cycle through 3 states:
            # 1. Auto (Both False)
            # 2. Always Restricted (Restricted=True, Unrestricted=False)
            # 3. Always Unrestricted (Restricted=False, Unrestricted=True)
            
            if not enrollment.is_manually_restricted and not enrollment.is_manually_unrestricted:
                # To Always Restricted
                enrollment.is_manually_restricted = True
                enrollment.is_manually_unrestricted = False
            elif enrollment.is_manually_restricted:
                # To Always Unrestricted
                enrollment.is_manually_restricted = False
                enrollment.is_manually_unrestricted = True
            else:
                # Back to Auto
                enrollment.is_manually_restricted = False
                enrollment.is_manually_unrestricted = False
                
            enrollment.save()
            
            return Response({
                "status": "success",
                "is_manually_restricted": enrollment.is_manually_restricted,
                "is_manually_unrestricted": enrollment.is_manually_unrestricted,
                "is_access_locked": enrollment.is_access_locked
            })
        except Enrollment.DoesNotExist:
            return Response({"detail": "Enrollment not found"}, status=status.HTTP_404_NOT_FOUND)

class StudentListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminStudentSerializer
    
    def get_queryset(self):
        return User.objects.filter(profile__role='STUDENT').order_by('-date_joined')

    def create(self, request, *args, **kwargs):
        email = request.data.get('email')
        name = request.data.get('name', '')
        password = request.data.get('password')
        status_val = request.data.get('status', 'Active')

        if not email:
            return Response({"detail": "Email is required"}, status=status.HTTP_400_BAD_REQUEST)
        
        if User.objects.filter(username=email).exists() or User.objects.filter(email=email).exists():
            return Response({"detail": "User with this email already exists"}, status=status.HTTP_400_BAD_REQUEST)

        first_name = ""
        last_name = ""
        parts = name.split(' ', 1)
        if len(parts) > 0:
            first_name = parts[0]
        if len(parts) > 1:
            last_name = parts[1]

        tmp_password = password if password else get_random_string(length=12)
        is_active = status_val == 'Active'

        user = User.objects.create_user(
            username=email,
            email=email,
            password=tmp_password,
            first_name=first_name,
            last_name=last_name,
            is_active=is_active
        )
        
        profile, _ = UserProfile.objects.get_or_create(user=user)
        profile.role = 'STUDENT'
        profile.save()

        # Send Email
        # --- Send Professional HTML Welcome Email ---
        from django.core.mail import EmailMultiAlternatives
        from django.template.loader import render_to_string
        from django.utils.html import strip_tags

        try:
            subject = "Welcome to GradLeap - Account Created"
            login_url = f"{settings.FRONTEND_URL if hasattr(settings, 'FRONTEND_URL') else 'https://gradleap.org'}/login"
            
            context = {
                'name': name or email,
                'email': email,
                'password': tmp_password,
                'login_url': login_url
            }
            
            html_content = render_to_string('emails/welcome_student.html', context)
            text_content = strip_tags(html_content)
            
            email_msg = EmailMultiAlternatives(subject, text_content, settings.DEFAULT_FROM_EMAIL, [email])
            email_msg.attach_alternative(html_content, "text/html")
            email_msg.send(fail_silently=False) # We want to know if it fails in admin dashboard
        except Exception as e:
            print(f"Failed to send admin student email: {str(e)}")

        serializer = self.get_serializer(user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

class StudentDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminStudentSerializer
    
    def get_queryset(self):
        return User.objects.filter(profile__role='STUDENT')

class UserInstructorListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = InstructorSerializer
    
    def get_queryset(self):
        return Instructor.objects.all().order_by('-created_at')

    def create(self, request, *args, **kwargs):
        from django.utils.crypto import get_random_string
        from core.permissions import IsStaff
        from accounts.models import UserProfile
        from instructors.models import Instructor
        from django.conf import settings
        
        email = request.data.get('email')
        name = request.data.get('name', '')
        password = request.data.get('password')
        phone = request.data.get('phone', '')
        designation = request.data.get('designation', 'Instructor')

        if not email:
            return Response({"detail": "Email is required"}, status=status.HTTP_400_BAD_REQUEST)
        
        if User.objects.filter(username=email).exists() or User.objects.filter(email=email).exists():
            return Response({"detail": "An account with this email already exists"}, status=status.HTTP_400_BAD_REQUEST)

        # 1. Create User
        tmp_password = password if password else get_random_string(length=12)
        
        first_name = ""
        last_name = ""
        name_parts = name.split(' ', 1)
        if len(name_parts) > 0: first_name = name_parts[0]
        if len(name_parts) > 1: last_name = name_parts[1]

        user = User.objects.create_user(
            username=email,
            email=email,
            password=tmp_password,
            first_name=first_name,
            last_name=last_name,
            is_active=True # Active by default for staff-created instructors
        )
        
        # 2. Create UserProfile
        profile, _ = UserProfile.objects.get_or_create(user=user)
        profile.role = 'INSTRUCTOR'
        profile.phone = phone
        profile.name = name
        profile.is_verified = True
        profile.save()

        # 3. Create Catalog Instructor Profile
        instructor = Instructor.objects.create(
            user=user,
            name=name,
            email=email,
            phone=phone,
            designation=designation,
            is_active=True
        )

        # 4. Send Professional Welcome Email
        # ... (rest of the email code)
        from django.core.mail import EmailMultiAlternatives
        from django.template.loader import render_to_string
        from django.utils.html import strip_tags

        try:
            subject = "Welcome to the GradLeap Faculty"
            login_url = f"{settings.ADMIN_FRONT_URL if hasattr(settings, 'ADMIN_FRONT_URL') else 'https://admin.gradleap.org'}/login"
            
            context = {
                'name': name or email,
                'email': email,
                'password': tmp_password,
                'login_url': login_url
            }
            
            html_content = render_to_string('emails/welcome_instructor.html', context)
            text_content = strip_tags(html_content)
            
            email_msg = EmailMultiAlternatives(subject, text_content, settings.DEFAULT_FROM_EMAIL, [email])
            email_msg.attach_alternative(html_content, "text/html")
            email_msg.send(fail_silently=False)
        except Exception as e:
            print(f"Failed to send instructor welcome email: {str(e)}")

        serializer = self.get_serializer(instructor)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

class UserInstructorDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = InstructorSerializer
    
    def get_queryset(self):
        return Instructor.objects.all()

# Catalog Management Views

class InstructorListView(generics.ListCreateAPIView):
    """ Used for picking display profiles in Course Form """
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = InstructorSerializer
    queryset = Instructor.objects.all().order_by('-created_at')
    parser_classes = (MultiPartParser, FormParser, JSONParser)

class InstructorDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = InstructorSerializer
    queryset = Instructor.objects.all()
    parser_classes = (MultiPartParser, FormParser, JSONParser)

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
    parser_classes = (MultiPartParser, FormParser, JSONParser)
    
    def get_serializer_class(self):
        if self.action == 'retrieve':
            return AdminCourseDetailSerializer
        return AdminCourseSerializer

    def get_queryset(self):
        user = self.request.user
        if user.profile.role == 'INSTRUCTOR':
            try:
                instructor = user.instructor_profile
                return Course.objects.filter(instructors=instructor).order_by('-created_at')
            except (AttributeError, User.instructor_profile.RelatedObjectDoesNotExist):
                return Course.objects.none()
            except Exception as e:
                import logging
                logging.getLogger(__name__).error(f"Error fetching instructor courses: {str(e)}", exc_info=True)
                return Course.objects.none()
        return Course.objects.all().order_by('-created_at')

    def perform_create(self, serializer):
        user = self.request.user
        if user.profile.role == 'INSTRUCTOR':
            try:
                instructor = user.instructor_profile
                course = serializer.save()
                course.instructors.add(instructor)
            except (AttributeError, User.instructor_profile.RelatedObjectDoesNotExist):
                serializer.save()
            except Exception as e:
                import logging
                logging.getLogger(__name__).error(f"Error saving instructor course: {str(e)}", exc_info=True)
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

class SupportTicketListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminSupportTicketSerializer
    queryset = SupportTicket.objects.all().order_by('-created_at')

class SupportTicketDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminSupportTicketSerializer
    queryset = SupportTicket.objects.all()

class SupportTicketReplyView(APIView):
    permission_classes = [IsAuthenticated, IsStaff]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request, pk):
        try:
            ticket = SupportTicket.objects.get(pk=pk)
        except SupportTicket.DoesNotExist:
            return Response({"detail": "Ticket not found."}, status=status.HTTP_404_NOT_FOUND)

        message = request.data.get('message')
        attachment = request.data.get('attachment')

        if not message and not attachment:
            return Response({"detail": "Message or attachment required."}, status=status.HTTP_400_BAD_REQUEST)

        TicketMessage.objects.create(
            ticket=ticket,
            sender=request.user,
            sender_role='STAFF',
            message=message,
            attachment=attachment if attachment != 'null' else None
        )
        
        # update ticket updated_at
        ticket.save()

        return Response({"detail": "Reply added successfully"}, status=status.HTTP_201_CREATED)

class ConsultationRequestListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminConsultationSerializer
    queryset = ConsultationRequest.objects.all().order_by('-created_at')

class ConsultationRequestDetailView(generics.RetrieveUpdateDestroyAPIView):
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
            try:
                instructor = user.instructor_profile
                return QuizAttempt.objects.filter(lesson__module__course__instructors=instructor).order_by('-created_at')
            except (AttributeError, User.instructor_profile.RelatedObjectDoesNotExist):
                return QuizAttempt.objects.none()
            except Exception as e:
                import logging
                logging.getLogger(__name__).error(f"Error fetching instructor quiz attempts: {str(e)}", exc_info=True)
                return QuizAttempt.objects.none()
        return QuizAttempt.objects.all().order_by('-created_at')

class QuizAttemptDetailView(generics.RetrieveDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminQuizAttemptSerializer
    
    def get_queryset(self):
        user = self.request.user
        if user.profile.role == 'INSTRUCTOR':
            try:
                instructor = user.instructor_profile
                return QuizAttempt.objects.filter(lesson__module__course__instructors=instructor)
            except (AttributeError, User.instructor_profile.RelatedObjectDoesNotExist):
                return QuizAttempt.objects.none()
            except Exception as e:
                import logging
                logging.getLogger(__name__).error(f"Error fetching instructor quiz attempt detail: {str(e)}", exc_info=True)
                return QuizAttempt.objects.none()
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
    parser_classes = (MultiPartParser, FormParser, JSONParser)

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
        live_session_id = self.request.query_params.get('live_session_id')
        if lesson_id:
            return QuizQuestion.objects.filter(lesson_id=lesson_id).order_by('order')
        if live_session_id:
            return QuizQuestion.objects.filter(live_session_id=live_session_id).order_by('order')
        return QuizQuestion.objects.all().order_by('order')

    def perform_create(self, serializer):
        lesson_id = self.request.data.get('lesson')
        live_session_id = self.request.data.get('live_session')
        if lesson_id:
            serializer.save(lesson_id=lesson_id)
        elif live_session_id:
            serializer.save(live_session_id=live_session_id)
        else:
            serializer.save()

class LiveSessionListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminLiveSessionSerializer
    parser_classes = (MultiPartParser, FormParser, JSONParser)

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
    parser_classes = (MultiPartParser, FormParser, JSONParser)

# Blog Views
class AdminBlogCategoryListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminBlogCategorySerializer
    queryset = BlogCategory.objects.all()

class AdminBlogCategoryDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminBlogCategorySerializer
    queryset = BlogCategory.objects.all()

class AdminBlogPostListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminBlogPostSerializer
    queryset = BlogPost.objects.all().order_by('-created_at')
    parser_classes = (MultiPartParser, FormParser, JSONParser)

class AdminBlogPostDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminBlogPostSerializer
    queryset = BlogPost.objects.all()
    parser_classes = (MultiPartParser, FormParser, JSONParser)

class AdminBlogCommentListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminBlogCommentSerializer
    queryset = BlogComment.objects.all().order_by('-created_at')

class AdminBlogCommentDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminBlogCommentSerializer
    queryset = BlogComment.objects.all()

class CouponViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminCouponSerializer
    queryset = Coupon.objects.all().order_by('-created_at')

class AdminInstallmentListView(generics.ListAPIView):
    permission_classes = [IsAuthenticated, IsStaffOrInstructor]
    serializer_class = AdminInstallmentScheduleSerializer

    def get_queryset(self):
        # Returns all pending installments (upcoming + overdue)
        return InstallmentSchedule.objects.filter(status='PENDING').order_by('due_date')

class AdminServiceRequestListView(generics.ListAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminServiceRequestSerializer
    queryset = ServiceRequestModel.objects.all().order_by('-created_at')

class AdminServiceRequestDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminServiceRequestSerializer
    queryset = ServiceRequestModel.objects.all()

class AdminFreeResourceViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminFreeResourceSerializer
    queryset = FreeResource.objects.all().order_by('-created_at')
    parser_classes = (MultiPartParser, FormParser, JSONParser)

from bundles.models import Bundle as BundleModel
class AdminBundleViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated, IsStaff]
    serializer_class = AdminBundleSerializer
    queryset = BundleModel.objects.all().order_by('-created_at')
    parser_classes = (MultiPartParser, FormParser, JSONParser)
