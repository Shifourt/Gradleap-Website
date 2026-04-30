from rest_framework import generics
from rest_framework.permissions import AllowAny
from .models import Course, CourseCategory, Batch, Lesson, LiveSession, QuizQuestion, QuizAttempt, QuizAttemptQuestion, UserLessonProgress, Certificate
from .serializers import (
    CourseSerializer, CourseListSerializer, CourseCategorySerializer, 
    BatchSerializer, QuizQuestionSerializer, QuizAttemptSerializer,
    LessonDetailSerializer, LiveSessionSerializer
)
from rest_framework.pagination import PageNumberPagination
import io
from django.http import HttpResponse
from django.template.loader import get_template
from xhtml2pdf import pisa
from django.shortcuts import get_object_or_404
from django.utils.decorators import method_decorator
from django.views.decorators.cache import cache_page
from django.core.cache import cache
from django.db import transaction
from orders.models import Enrollment
from .permissions import HasStudyAccess

class StandardResultsSetPagination(PageNumberPagination):
    page_size = 12
    page_size_query_param = 'page_size'
    max_page_size = 100

class CourseCategoryListView(generics.ListAPIView):
    queryset = CourseCategory.objects.all()
    serializer_class = CourseCategorySerializer
    permission_classes = [AllowAny]
    pagination_class = None

class CourseListView(generics.ListAPIView):
    serializer_class = CourseListSerializer
    permission_classes = [AllowAny]
    pagination_class = None

    def get_queryset(self):
        queryset = Course.objects.filter(is_active=True).select_related('category').prefetch_related('instructors')
        
        # 🏹 Server-Side Filtering
        course_type = self.request.query_params.get('course_type')
        if course_type:
            queryset = queryset.filter(course_type=course_type.upper())
            
        is_latest = self.request.query_params.get('latest')
        if is_latest == 'true':
            queryset = queryset.order_by('-created_at')
            
        return queryset

from rest_framework.permissions import AllowAny, IsAuthenticated

class CourseDetailView(generics.RetrieveAPIView):
    queryset = Course.objects.filter(is_active=True).select_related('category').prefetch_related('instructors')
    serializer_class = CourseSerializer
    lookup_field = 'slug'
    permission_classes = [AllowAny]

# --- STUDENT DASHBOARD ---
class MyCoursesListView(generics.ListAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = CourseSerializer
    pagination_class = None

    def get_queryset(self):
        return Course.objects.filter(enrollments__user=self.request.user, course_type='RECORDED')\
                     .select_related('category')\
                     .prefetch_related('instructors')\
                     .distinct()

class MyBatchesListView(generics.ListAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = BatchSerializer
    pagination_class = None

    def get_queryset(self):
        return Batch.objects.filter(enrollments__user=self.request.user)\
                    .select_related('course', 'course__category')\
                    .prefetch_related('course__instructors')\
                    .distinct()

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

class LessonDetailView(APIView):
    permission_classes = [IsAuthenticated, HasStudyAccess]

    def get(self, request, pk):
        lesson = get_object_or_404(Lesson, pk=pk)
        self.check_object_permissions(request, lesson)

        serializer = LessonDetailSerializer(lesson, context={'request': request})
        return Response(serializer.data, status=status.HTTP_200_OK)

class QuizQuestionsView(APIView):
    permission_classes = [IsAuthenticated, HasStudyAccess]

    def get(self, request, pk):
        lesson = get_object_or_404(Lesson, pk=pk)
        if lesson.lesson_type != 'QUIZ':
            return Response({"detail": "This lesson is not a quiz."}, status=status.HTTP_400_BAD_REQUEST)

        self.check_object_permissions(request, lesson)
            
        questions = lesson.questions.all()
        serializer = QuizQuestionSerializer(questions, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

class QuizSubmitView(APIView):
    permission_classes = [IsAuthenticated, HasStudyAccess]

    @transaction.atomic
    def post(self, request, pk):
        lesson = get_object_or_404(Lesson, pk=pk)
        if lesson.lesson_type != 'QUIZ':
            return Response({"detail": "This lesson is not a quiz."}, status=status.HTTP_400_BAD_REQUEST)
            
        self.check_object_permissions(request, lesson)

        answers = request.data.get('answers', {})
        total_score = 0
        earned_score = 0
        attempt_questions = []
        
        # Calculate score
        for q in lesson.questions.all():
            total_score += q.point
            user_answer = answers.get(str(q.id), [])
            # Convert to list if it's a string
            if isinstance(user_answer, str):
                user_answer = [user_answer]
                
            is_correct = sorted(user_answer) == sorted(q.correct_answers)
            points = q.point if is_correct else 0
            earned_score += points
            
            attempt_questions.append({
                "question": q,
                "user_answer": user_answer,
                "is_correct": is_correct,
                "earned_points": points
            })
            
        percentage = (earned_score / total_score * 100) if total_score > 0 else 0
        passed = percentage >= lesson.quiz_pass_percentage
        
        # Save Attempt
        attempt = QuizAttempt.objects.create(
            lesson=lesson,
            user=request.user,
            total_score=total_score,
            earned_score=earned_score,
            passed=passed
        )
        for aq in attempt_questions:
            QuizAttemptQuestion.objects.create(
                attempt=attempt,
                question=aq["question"],
                user_answer=aq["user_answer"],
                is_correct=aq["is_correct"],
                earned_points=aq["earned_points"]
            )
            
        return Response(QuizAttemptSerializer(attempt).data, status=status.HTTP_200_OK)

class LiveSessionDetailView(APIView):
    permission_classes = [IsAuthenticated, HasStudyAccess]

    def get(self, request, pk):
        session = get_object_or_404(LiveSession, pk=pk)
        self.check_object_permissions(request, session)

        serializer = LiveSessionSerializer(session, context={'request': request})
        return Response(serializer.data, status=status.HTTP_200_OK)

class LiveSessionQuizQuestionsView(APIView):
    permission_classes = [IsAuthenticated, HasStudyAccess]

    def get(self, request, pk):
        session = get_object_or_404(LiveSession, pk=pk)
        if session.session_type != 'QUIZ':
            return Response({"detail": "This session is not a quiz."}, status=status.HTTP_400_BAD_REQUEST)

        self.check_object_permissions(request, session)
            
        questions = session.live_questions.all()
        serializer = QuizQuestionSerializer(questions, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

class LiveSessionQuizSubmitView(APIView):
    permission_classes = [IsAuthenticated, HasStudyAccess]

    @transaction.atomic
    def post(self, request, pk):
        session = get_object_or_404(LiveSession, pk=pk)
        if session.session_type != 'QUIZ':
            return Response({"detail": "This session is not a quiz."}, status=status.HTTP_400_BAD_REQUEST)
            
        self.check_object_permissions(request, session)

        answers = request.data.get('answers', {})
        total_score = 0
        earned_score = 0
        attempt_questions = []
        
        for q in session.live_questions.all():
            total_score += q.point
            user_answer = answers.get(str(q.id), [])
            if isinstance(user_answer, str):
                user_answer = [user_answer]
                
            is_correct = sorted(user_answer) == sorted(q.correct_answers)
            points = q.point if is_correct else 0
            earned_score += points
            
            attempt_questions.append({
                "question": q,
                "user_answer": user_answer,
                "is_correct": is_correct,
                "earned_points": points
            })
            
        percentage = (earned_score / total_score * 100) if total_score > 0 else 0
        passed = percentage >= session.quiz_pass_percentage
        
        attempt = QuizAttempt.objects.create(
            live_session=session,
            user=request.user,
            total_score=total_score,
            earned_score=earned_score,
            passed=passed
        )
        for aq in attempt_questions:
            QuizAttemptQuestion.objects.create(
                attempt=attempt,
                question=aq["question"],
                user_answer=aq["user_answer"],
                is_correct=aq["is_correct"],
                earned_points=aq["earned_points"]
            )
            
        return Response(QuizAttemptSerializer(attempt).data, status=status.HTTP_200_OK)

class UpdateProgressView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        lesson_id = request.data.get('lesson_id')
        live_session_id = request.data.get('live_session_id')
        is_completed = request.data.get('is_completed', True)
        
        if lesson_id:
            lesson = get_object_or_404(Lesson, id=lesson_id)
            # Check enrollment
            course = lesson.module.course
            if not Enrollment.objects.filter(user=request.user, course=course).exists() and \
               not Enrollment.objects.filter(user=request.user, batch__course=course).exists():
                return Response({"detail": "You are not enrolled in this course."}, status=status.HTTP_403_FORBIDDEN)
                
            progress, created = UserLessonProgress.objects.update_or_create(
                user=request.user,
                lesson=lesson,
                defaults={'is_completed': is_completed}
            )
        elif live_session_id:
            session = get_object_or_404(LiveSession, id=live_session_id)
            # Check enrollment
            if not Enrollment.objects.filter(user=request.user, batch=session.batch).exists():
                return Response({"detail": "You are not enrolled in this batch."}, status=status.HTTP_403_FORBIDDEN)
                
            progress, created = UserLessonProgress.objects.update_or_create(
                user=request.user,
                live_session=session,
                defaults={'is_completed': is_completed}
            )
        else:
            return Response({"detail": "No lesson or session ID provided."}, status=status.HTTP_400_BAD_REQUEST)
            
        return Response({"status": "success", "is_completed": progress.is_completed})

class StudyActivityView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        from django.utils import timezone
        from datetime import timedelta
        from django.db.models.functions import TruncDate
        from django.db.models import Count
        
        # Last 7 days including today
        end_date = timezone.now().date()
        start_date = end_date - timedelta(days=6)
        
        # Aggregate completions by date
        stats = UserLessonProgress.objects.filter(
            user=request.user,
            is_completed=True,
            completed_at__date__gte=start_date,
            completed_at__date__lte=end_date
        ).annotate(date=TruncDate('completed_at')) \
         .values('date') \
         .annotate(count=Count('id')) \
         .order_by('date')
        
        # Create a dict for quick lookup
        stats_map = {s['date']: s['count'] for s in stats}
        
        # Fill in missing dates with zero
        data = []
        current_date = start_date
        while current_date <= end_date:
            data.append({
                "day": current_date.strftime('%a'),
                "lessons": stats_map.get(current_date, 0)
            })
            current_date += timedelta(days=1)
            
        return Response(data, status=status.HTTP_200_OK)

class DownloadCertificateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, course_id):
        course = get_object_or_404(Course, id=course_id)
        
        # Find enrollment
        enrollment = Enrollment.objects.filter(user=request.user, course=course).first()
        if not enrollment:
            enrollment = Enrollment.objects.filter(user=request.user, batch__course=course).first()
            
        if not enrollment:
            return Response({"detail": "No enrollment found for this course."}, status=status.HTTP_404_NOT_FOUND)
            
        # Hybrid Trigger Logic
        is_live_course = enrollment.batch is not None
        
        if is_live_course:
            if not enrollment.is_eligible_for_certificate:
                return Response({"detail": "Certificate pending admin approval for this live batch."}, status=status.HTTP_403_FORBIDDEN)
        else:
            if enrollment.progress_percentage < 100:
                return Response({"detail": f"Course not completed. Progress: {enrollment.progress_percentage}%"}, status=status.HTTP_403_FORBIDDEN)
            
        # Get or create certificate
        certificate, created = Certificate.objects.get_or_create(enrollment=enrollment)
        
        # Generate PDF
        template_path = 'certificates/certificate_template.html'
        context = {
            'student_name': request.user.get_full_name() or request.user.username,
            'course_title': course.title,
            'completion_date': certificate.issued_at.strftime('%B %d, %Y'),
            'certificate_id': str(certificate.certificate_id).upper(),
        }
        
        response = HttpResponse(content_type='application/pdf')
        response['Content-Disposition'] = f'attachment; filename="Certificate_{course.slug}.pdf"'
        
        template = get_template(template_path)
        html = template.render(context)
        
        result = io.BytesIO()
        pdf = pisa.pisaDocument(io.BytesIO(html.encode("UTF-8")), result)
        
        if not pdf.err:
            return HttpResponse(result.getvalue(), content_type='application/pdf')
            
        return Response({"detail": "PDF generation failed"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
