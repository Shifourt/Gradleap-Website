from rest_framework import serializers
from .models import CourseCategory, Course, Batch, CourseModule, Lesson, LiveSession, QuizQuestion, QuizAttempt, QuizAttemptQuestion
from instructors.serializers import InstructorSerializer

class CourseCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = CourseCategory
        fields = '__all__'

class LiveSessionSerializer(serializers.ModelSerializer):
    quiz_details = serializers.SerializerMethodField()
    quiz_questions_count = serializers.SerializerMethodField()
    is_quiz_attempt = serializers.SerializerMethodField()
    result = serializers.SerializerMethodField()
    
    class Meta:
        model = LiveSession
        fields = [
            'id', 'title', 'session_type', 'date', 'start_time', 'end_time', 
            'meeting_link', 'recording_url', 'document_file', 'quiz', 'quiz_details',
            'quiz_duration', 'quiz_pass_percentage', 'total_questions', 'order',
            'description', 'is_completed', 'quiz_questions_count', 'is_quiz_attempt', 'result'
        ]

    def get_quiz_questions_count(self, obj):
        return obj.live_questions.count() if obj.session_type == 'QUIZ' else 0

    def get_is_quiz_attempt(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated and obj.session_type == 'QUIZ':
            return QuizAttempt.objects.filter(live_session=obj, user=request.user).exists()
        return False

    def get_result(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated and obj.session_type == 'QUIZ':
            last_attempt = QuizAttempt.objects.filter(live_session=obj, user=request.user).order_by('-created_at').first()
            if last_attempt:
                return QuizAttemptSerializer(last_attempt).data
        return None

    def get_quiz_details(self, obj):
        if obj.quiz:
            return {
                "id": obj.quiz.id,
                "title": obj.quiz.title,
                "pass_percentage": obj.quiz.quiz_pass_percentage,
                "questions_count": obj.quiz.questions.count()
            }
        elif obj.session_type == 'QUIZ':
            return {
                "id": f"session-{obj.id}",
                "title": obj.title,
                "pass_percentage": obj.quiz_pass_percentage,
                "questions_count": obj.total_questions
            }
        return None

class BatchCourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = ['id', 'title', 'slug', 'thumbnail']

class BatchSerializer(serializers.ModelSerializer):
    is_discounted = serializers.BooleanField(read_only=True)
    live_sessions = LiveSessionSerializer(many=True, read_only=True)
    course = BatchCourseSerializer(read_only=True)

    class Meta:
        model = Batch
        fields = [
            'id', 'batch_name', 'slug', 'start_date', 'end_date', 'enrollment_start_date', 
            'enrollment_end_date', 'max_students', 'price', 'discounted_price',
            'allow_installments', 'installment_count', 'installment_duration_days', 
            'installment_total_price', 'is_discounted', 'live_sessions', 'course'
        ]
class PublicLessonSerializer(serializers.ModelSerializer):
    """ Excludes secure content """
    is_completed = serializers.SerializerMethodField()
    class Meta:
        model = Lesson
        fields = ['id', 'title', 'slug', 'lesson_type', 'is_preview', 'order', 'is_completed']

    def get_is_completed(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            from .models import UserLessonProgress
            return UserLessonProgress.objects.filter(user=request.user, lesson=obj, is_completed=True).exists()
        return False

class LessonDetailSerializer(serializers.ModelSerializer):
    is_completed = serializers.SerializerMethodField()
    is_locked = serializers.SerializerMethodField()
    quiz_questions_count = serializers.SerializerMethodField()
    is_quiz_attempt = serializers.SerializerMethodField()
    result = serializers.SerializerMethodField()

    class Meta:
        model = Lesson
        fields = [
            'id', 'title', 'slug', 'lesson_type', 'video_url', 'video_duration', 
            'document_file', 'content', 'order', 'quiz_duration', 
            'quiz_pass_percentage', 'quiz_questions_count', 'is_locked', 
            'is_completed', 'is_quiz_attempt', 'result'
        ]

    def get_is_completed(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            from .models import UserLessonProgress
            return UserLessonProgress.objects.filter(user=request.user, lesson=obj, is_completed=True).exists()
        return False

    def get_is_locked(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            enrollments = obj.module.course.enrollments.filter(user=request.user)
            if enrollments.exists():
                return False
            return not obj.is_preview
        return not obj.is_preview

    def get_quiz_questions_count(self, obj):
        return obj.questions.count() if obj.lesson_type == 'QUIZ' else 0

    def get_is_quiz_attempt(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated and obj.lesson_type == 'QUIZ':
            return QuizAttempt.objects.filter(lesson=obj, user=request.user).exists()
        return False

    def get_result(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated and obj.lesson_type == 'QUIZ':
            last_attempt = QuizAttempt.objects.filter(lesson=obj, user=request.user).order_by('-created_at').first()
            if last_attempt:
                return QuizAttemptSerializer(last_attempt).data
        return None

class QuizQuestionSerializer(serializers.ModelSerializer):
    """ Excludes correct_answers so users can't cheat """
    class Meta:
        model = QuizQuestion
        fields = ['id', 'type', 'question', 'description', 'image', 'options', 'point', 'order']

class QuizAttemptQuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuizAttemptQuestion
        fields = ['id', 'question', 'user_answer', 'is_correct', 'earned_points']

class QuizAttemptSerializer(serializers.ModelSerializer):
    attempt_answers = QuizAttemptQuestionSerializer(source='answers', many=True, read_only=True)
    class Meta:
        model = QuizAttempt
        fields = ['id', 'lesson', 'user', 'total_score', 'earned_score', 'passed', 'created_at', 'attempt_answers']

class CourseModuleSerializer(serializers.ModelSerializer):
    lessons = PublicLessonSerializer(many=True, read_only=True)
    class Meta:
        model = CourseModule
        fields = '__all__'

class CourseListSerializer(serializers.ModelSerializer):
    category = CourseCategorySerializer(read_only=True)
    instructors = InstructorSerializer(many=True, read_only=True)
    final_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    instructor_name = serializers.SerializerMethodField()
    discount_percentage = serializers.SerializerMethodField()
    status = serializers.SerializerMethodField()

    batches = serializers.SerializerMethodField()
    
    class Meta:
        model = Course
        fields = [
            'id', 'title', 'slug', 'course_type', 'category', 'instructors', 
            'instructor_name', 'price', 'discounted_price', 'discount_percentage',
            'is_discounted', 'final_price', 'thumbnail', 'is_featured', 'status', 'batches'
        ]

    def get_batches(self, obj):
        # We only need the first batch ID for the cart interaction in the list view
        if obj.course_type == 'LIVE':
            return obj.batches.all().values('id')[:1]
        return []

    def get_instructor_name(self, obj):
        return ", ".join([i.name for i in obj.instructors.all()]) if obj.instructors.exists() else "GradLeap Expert"

    def get_discount_percentage(self, obj):
        if obj.is_discounted and obj.price > 0 and obj.discounted_price:
            percentage = ((obj.price - obj.discounted_price) / obj.price) * 100
            return int(percentage)
        return 0
    
    def get_status(self, obj):
        return "Published"

class CourseSerializer(serializers.ModelSerializer):
    category = CourseCategorySerializer(read_only=True)
    instructors = InstructorSerializer(many=True, read_only=True)
    instructor_name = serializers.SerializerMethodField()
    final_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    batches = serializers.SerializerMethodField()
    modules = serializers.SerializerMethodField()
    is_access_locked = serializers.SerializerMethodField()
    progress_percentage = serializers.SerializerMethodField()
    is_eligible_for_certificate = serializers.SerializerMethodField()

    class Meta:
        model = Course
        fields = '__all__'
        
    def get_batches(self, obj):
        if obj.course_type == 'LIVE':
            batches = obj.batches.all()
            return BatchSerializer(batches, many=True).data
        return []

    def get_modules(self, obj):
        if obj.course_type == 'RECORDED':
            modules = obj.modules.all()
            # Pass context to nested serializer to handle completion status
            return CourseModuleSerializer(modules, many=True, context=self.context).data
        return []

    def get_is_access_locked(self, obj):
        user = self.context.get('request').user
        # Ensure user is fully authenticated and has a primary key (is a real User instance)
        if user and user.is_authenticated and hasattr(user, 'id') and user.id:
            from orders.models import Enrollment
            enrollment = Enrollment.objects.filter(user=user, course=obj).first()
            if not enrollment:
                enrollment = Enrollment.objects.filter(user=user, batch__course=obj).first()
            if enrollment:
                return enrollment.is_access_locked
        return False
        
    def get_instructor_name(self, obj):
        return ", ".join([i.name for i in obj.instructors.all()]) if obj.instructors.exists() else "GradLeap Expert"

    def get_progress_percentage(self, obj):
        user = self.context.get('request').user
        if user and user.is_authenticated and hasattr(user, 'id') and user.id:
            from orders.models import Enrollment
            enrollment = Enrollment.objects.filter(user=user, course=obj).first()
            if not enrollment:
                enrollment = Enrollment.objects.filter(user=user, batch__course=obj).first()
            if enrollment:
                return enrollment.progress_percentage
        return 0

    def get_is_eligible_for_certificate(self, obj):
        user = self.context.get('request').user
        if user and user.is_authenticated and hasattr(user, 'id') and user.id:
            from orders.models import Enrollment
            enrollment = Enrollment.objects.filter(user=user, course=obj).first()
            if not enrollment:
                enrollment = Enrollment.objects.filter(user=user, batch__course=obj).first()
            
            if enrollment:
                # If recorded, 100% progress is enough
                if not enrollment.batch:
                    return enrollment.progress_percentage == 100
                # If live, we use the manual approval field
                return enrollment.is_eligible_for_certificate
        return False
