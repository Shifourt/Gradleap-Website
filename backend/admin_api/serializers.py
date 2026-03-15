from rest_framework import serializers
from orders.models import Order, Enrollment
from django.contrib.auth.models import User
from courses.models import Course, CourseCategory, QuizAttempt, Batch, CourseModule, Lesson, QuizQuestion, LiveSession
from books.models import Book, BookCategory
from support.models import SupportTicket, ConsultationRequest, TicketCategory

# Existing Dashboard Serializers ...
class AdminRecentTransactionSerializer(serializers.ModelSerializer):
    student = serializers.CharField(source='user.get_full_name', read_only=True)
    amount = serializers.DecimalField(source='total_amount', max_digits=10, decimal_places=2, read_only=True)
    date = serializers.DateTimeField(source='created_at', format="%Y-%m-%d", read_only=True)

    class Meta:
        model = Order
        fields = ['id', 'student', 'amount', 'status', 'date']

class AdminEnrollmentFeedSerializer(serializers.ModelSerializer):
    student = serializers.CharField(source='user.get_full_name', read_only=True)
    avatar = serializers.SerializerMethodField()
    course = serializers.SerializerMethodField()
    time = serializers.DateTimeField(source='enrolled_at', format="%Y-%m-%d %H:%M", read_only=True)

    class Meta:
        model = Enrollment
        fields = ['id', 'student', 'course', 'time', 'avatar']
        
    def get_avatar(self, obj):
        name = obj.user.get_full_name() or obj.user.username
        parts = name.split()
        if len(parts) >= 2:
            return f"{parts[0][0]}{parts[1][0]}".upper()
        return name[:2].upper()
        
    def get_course(self, obj):
        if obj.course:
            return obj.course.title
        if obj.batch:
            return obj.batch.course.title if obj.batch.course else obj.batch.batch_name
        if obj.book:
            return obj.book.title
        return "Unknown"

# CRUD Serializers

class AdminOrderSerializer(serializers.ModelSerializer):
    student = serializers.SerializerMethodField()
    item = serializers.SerializerMethodField()
    amount = serializers.DecimalField(source='total_amount', max_digits=10, decimal_places=2, read_only=True)
    date = serializers.DateTimeField(source='created_at', format="%Y-%m-%d", read_only=True)

    class Meta:
        model = Order
        fields = ['id', 'student', 'item', 'amount', 'status', 'date']

    def get_student(self, obj):
        return obj.user.get_full_name() or obj.user.username

    def get_item(self, obj):
        first_item = obj.items.first()
        if first_item:
            if first_item.course: return first_item.course.title
            if first_item.batch: return first_item.batch.course.title if first_item.batch.course else first_item.batch.batch_name
            if first_item.book: return first_item.book.title
        return "Unknown Items"

class AdminEnrollmentSerializer(serializers.ModelSerializer):
    student = serializers.SerializerMethodField()
    course = serializers.SerializerMethodField()
    date = serializers.DateTimeField(source='enrolled_at', format="%Y-%m-%d", read_only=True)
    status = serializers.SerializerMethodField()

    class Meta:
        model = Enrollment
        fields = ['id', 'student', 'course', 'date', 'status']

    def get_student(self, obj):
        return obj.user.get_full_name() or obj.user.username

    def get_course(self, obj):
        if obj.course:
            return obj.course.title
        if obj.batch:
            return obj.batch.course.title if obj.batch.course else obj.batch.batch_name
        if obj.book:
            return obj.book.title
        return "Unknown"

    def get_status(self, obj):
        return "Active"

class AdminStudentSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()
    joined = serializers.DateTimeField(source='date_joined', format="%Y-%m-%d", read_only=True)
    courses = serializers.SerializerMethodField()
    status = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', 'name', 'email', 'joined', 'courses', 'status']

    def get_name(self, obj):
        return obj.get_full_name() or obj.username

    def get_courses(self, obj):
        return obj.enrollments.count()

    def get_status(self, obj):
        return "Active" if obj.is_active else "Inactive"

class AdminInstructorSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()
    courses = serializers.SerializerMethodField()
    rating = serializers.SerializerMethodField()
    status = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', 'name', 'email', 'courses', 'rating', 'status']

    def get_name(self, obj):
        return obj.get_full_name() or obj.username

    def get_courses(self, obj):
        return obj.instructed_courses.count() if hasattr(obj, 'instructed_courses') else 0

    def get_rating(self, obj):
        return 5.0 # Mocked for now

    def get_status(self, obj):
        return "Active" if obj.is_active else "Inactive"

# Catalog Serializers
class AdminCourseCategorySerializer(serializers.ModelSerializer):
    course_count = serializers.SerializerMethodField()
    class Meta:
        model = CourseCategory
        fields = ['id', 'name', 'slug', 'course_count']
    def get_course_count(self, obj):
        return obj.courses.count()

class AdminCourseSerializer(serializers.ModelSerializer):
    instructor_name = serializers.SerializerMethodField()
    category_name = serializers.CharField(source='category.name', read_only=True)
    class Meta:
        model = Course
        fields = [
            'id', 'title', 'slug', 'course_type', 'category', 'instructor', 'instructor_name', 
            'category_name', 'price', 'discounted_price', 'short_description', 'description', 
            'is_featured', 'is_discounted', 'is_active', 'created_at', 'thumbnail', 'video_url'
        ]
    def get_instructor_name(self, obj):
        return obj.instructor.name if obj.instructor else "No Instructor"

    def validate_course_type(self, value):
        return value.upper()

class AdminBookCategorySerializer(serializers.ModelSerializer):
    book_count = serializers.SerializerMethodField()
    class Meta:
        model = BookCategory
        fields = ['id', 'name', 'slug', 'book_count']
    def get_book_count(self, obj):
        return obj.books.count()

class AdminBookSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    class Meta:
        model = Book
        fields = [
            'id', 'title', 'slug', 'category', 'category_name', 'author', 'product_type', 
            'isbn', 'released_date', 'pages', 'language', 'price', 'is_discounted', 
            'discounted_price', 'discount_percentage', 'cover_image', 'thumbnail', 
            'preview_url', 'ebook_file', 'description', 'stock', 'weight', 'is_featured', 
            'is_active', 'created_at'
        ]

# Support & Assessments Serializers

class AdminTicketCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = TicketCategory
        fields = ['id', 'name', 'slug']

class AdminSupportTicketSerializer(serializers.ModelSerializer):
    student = serializers.CharField(source='student.get_full_name', read_only=True)
    category = serializers.CharField(source='category.name', read_only=True)
    createdAt = serializers.DateTimeField(source='created_at', format="%Y-%m-%d %I:%M %p", read_only=True)

    class Meta:
        model = SupportTicket
        fields = ['id', 'student', 'category', 'subject', 'status', 'priority', 'createdAt']

class AdminConsultationSerializer(serializers.ModelSerializer):
    student = serializers.CharField(source='name', read_only=True)
    topic = serializers.CharField(source='message', read_only=True)
    date = serializers.DateTimeField(source='created_at', format="%Y-%m-%d", read_only=True)
    time = serializers.DateTimeField(source='created_at', format="%I:%M %p", read_only=True)

    class Meta:
        model = ConsultationRequest
        fields = ['id', 'student', 'topic', 'date', 'time', 'status', 'email', 'phone']

class AdminQuizAttemptSerializer(serializers.ModelSerializer):
    student = serializers.CharField(source='user.get_full_name', read_only=True)
    quiz = serializers.CharField(source='lesson.title', read_only=True)
    score = serializers.SerializerMethodField()
    date = serializers.DateTimeField(source='created_at', format="%Y-%m-%d", read_only=True)
    timeTaken = serializers.ReadOnlyField(default="N/A")

    class Meta:
        model = QuizAttempt
        fields = ['id', 'student', 'quiz', 'score', 'date', 'timeTaken', 'passed']

    def get_score(self, obj):
        if obj.total_score > 0:
            return round((obj.earned_score / obj.total_score) * 100)
        return 0

class AdminLessonSerializer(serializers.ModelSerializer):
    module = serializers.PrimaryKeyRelatedField(queryset=CourseModule.objects.all(), required=False)
    class Meta:
        model = Lesson
        fields = [
            'id', 'module', 'title', 'slug', 'lesson_type', 'content', 
            'video_url', 'video_duration', 'document_file', 'live_link',
            'quiz_duration', 'quiz_pass_percentage', 'total_questions', 
            'is_preview', 'order'
        ]

class AdminModuleSerializer(serializers.ModelSerializer):
    lessons = AdminLessonSerializer(many=True, read_only=True)
    course = serializers.PrimaryKeyRelatedField(queryset=Course.objects.all(), required=False)
    class Meta:
        model = CourseModule
        fields = ['id', 'course', 'title', 'description', 'order', 'lessons']

class AdminLiveSessionSerializer(serializers.ModelSerializer):
    batch = serializers.PrimaryKeyRelatedField(queryset=Batch.objects.all(), required=False)
    class Meta:
        model = LiveSession
        fields = [
            'id', 'batch', 'title', 'date', 'start_time', 'end_time', 
            'meeting_link', 'recording_url', 'description', 'is_completed'
        ]

class AdminBatchSerializer(serializers.ModelSerializer):
    name = serializers.CharField(source='batch_name')
    capacity = serializers.IntegerField(source='max_students')
    status = serializers.ReadOnlyField(default='ACTIVE')
    sessions_count = serializers.SerializerMethodField()
    course = serializers.PrimaryKeyRelatedField(queryset=Course.objects.all(), required=False)
    live_sessions = AdminLiveSessionSerializer(many=True, read_only=True)

    class Meta:
        model = Batch
        fields = [
            'id', 'course', 'name', 'slug', 'start_date', 'end_date', 
            'enrollment_start_date', 'enrollment_end_date', 
            'capacity', 'price', 'status', 'sessions_count', 'live_sessions'
        ]

    def get_sessions_count(self, obj):
        return obj.live_sessions.count()

class AdminQuizQuestionSerializer(serializers.ModelSerializer):
    lesson = serializers.PrimaryKeyRelatedField(queryset=Lesson.objects.all(), required=False)
    class Meta:
        model = QuizQuestion
        fields = [
            'id', 'lesson', 'type', 'question', 'description', 
            'image', 'options', 'correct_answers', 'point', 'order'
        ]

class AdminCourseDetailSerializer(AdminCourseSerializer):
    modules = AdminModuleSerializer(many=True, read_only=True)
    batches = AdminBatchSerializer(many=True, read_only=True)
    class Meta(AdminCourseSerializer.Meta):
        fields = AdminCourseSerializer.Meta.fields + ['modules', 'batches']
