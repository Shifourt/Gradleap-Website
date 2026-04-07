from rest_framework import generics, status, serializers
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from core.permissions import IsInstructor
from courses.models import Batch, LiveSession
from courses.serializers import BatchSerializer, LiveSessionSerializer
from .models import Instructor
from .serializers import InstructorSerializer
from rest_framework.permissions import AllowAny
from django.db.models import F

class EnrollmentSerializer(serializers.ModelSerializer):
    student_name = serializers.SerializerMethodField()
    student_email = serializers.CharField(source='user.email', read_only=True)
    batch_name = serializers.CharField(source='batch.batch_name', read_only=True)
    course_name = serializers.CharField(source='course.title', read_only=True)
    date_enrolled = serializers.DateTimeField(source='enrolled_at', format="%Y-%m-%d", read_only=True)
    status = serializers.SerializerMethodField()

    class Meta:
        from orders.models import Enrollment
        model = Enrollment
        fields = ['id', 'student_name', 'student_email', 'batch_name', 'course_name', 'date_enrolled', 'status', 'progress_percentage']

    def get_student_name(self, obj):
        return obj.user.get_full_name() or obj.user.username

    def get_status(self, obj):
        return "Active" if not obj.is_manually_restricted else "Inactive"

class InstructorListView(generics.ListAPIView):
    queryset = Instructor.objects.all()
    serializer_class = InstructorSerializer
    permission_classes = [AllowAny]

# --- INSTRUCTOR DASHBOARD VIEWS ---

class InstructorBatchesListView(generics.ListAPIView):
    serializer_class = BatchSerializer
    permission_classes = [IsAuthenticated, IsInstructor]
    pagination_class = None

    def get_queryset(self):
        # Filter batches where the current instructor is assigned
        return Batch.objects.filter(course__instructors__user=self.request.user).distinct()

class InstructorBatchDetailView(generics.RetrieveAPIView):
    serializer_class = BatchSerializer
    permission_classes = [IsAuthenticated, IsInstructor]
    lookup_field = 'id'

    def get_queryset(self):
        return Batch.objects.filter(course__instructors__user=self.request.user).distinct()

class InstructorSessionCreateView(generics.CreateAPIView):
    serializer_class = LiveSessionSerializer
    permission_classes = [IsAuthenticated, IsInstructor]

    def perform_create(self, serializer):
        batch_id = self.kwargs.get('batch_id')
        batch = Batch.objects.get(id=batch_id, course__instructors__user=self.request.user)
        serializer.save(batch=batch)

class InstructorSessionUpdateDeleteView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = LiveSessionSerializer
    permission_classes = [IsAuthenticated, IsInstructor]
    lookup_field = 'id'

    def get_queryset(self):
        return LiveSession.objects.filter(batch__course__instructors__user=self.request.user)

class InstructorStudentsListView(generics.ListAPIView):
    serializer_class = EnrollmentSerializer
    permission_classes = [IsAuthenticated, IsInstructor]

    def get_queryset(self):
        from orders.models import Enrollment
        instructor_user = self.request.user
        batch_id = self.request.query_params.get('batch_id')
        
        # Filter enrollments through batches assigned via Course->Instructors
        queryset = Enrollment.objects.filter(
            batch__course__instructors__user=instructor_user
        ).select_related('user', 'batch', 'course').distinct()
        
        if batch_id:
            queryset = queryset.filter(batch_id=batch_id)
            
        return queryset
