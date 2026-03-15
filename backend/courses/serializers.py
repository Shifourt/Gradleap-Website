from rest_framework import serializers
from .models import CourseCategory, Course, Batch, CourseModule, Lesson, LiveSession, QuizQuestion, QuizAttempt, QuizAttemptQuestion
from instructors.serializers import InstructorSerializer

class CourseCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = CourseCategory
        fields = '__all__'

class LiveSessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = LiveSession
        fields = '__all__'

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
        fields = '__all__'
class PublicLessonSerializer(serializers.ModelSerializer):
    """ Excludes secure content """
    class Meta:
        model = Lesson
        fields = ['id', 'title', 'slug', 'lesson_type', 'is_preview', 'order']

class PublicLessonSerializer(serializers.ModelSerializer):
    """ Excludes secure content """
    class Meta:
        model = Lesson
        fields = ['id', 'title', 'slug', 'lesson_type', 'is_preview', 'order']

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

class CourseSerializer(serializers.ModelSerializer):
    category = CourseCategorySerializer(read_only=True)
    instructor_name = serializers.CharField(source='instructor.name', read_only=True)
    final_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    batches = serializers.SerializerMethodField()
    modules = serializers.SerializerMethodField()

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
            return CourseModuleSerializer(modules, many=True).data
        return []
