from rest_framework import serializers
from orders.models import Order, Enrollment, Coupon, InstallmentSchedule
from django.contrib.auth.models import User
from courses.models import Course, CourseCategory, QuizAttempt, QuizAttemptQuestion, Batch, CourseModule, Lesson, QuizQuestion, LiveSession
from books.models import Book, BookCategory
from support.models import SupportTicket, ConsultationRequest, TicketCategory, TicketMessage
from blog_app.models import Category as BlogCategory, Post as BlogPost, Comment as BlogComment
from requests_app.models import ServiceRequest as ServiceRequestModel
from resources.models import FreeResource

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
    student_phone = serializers.CharField(source='user.profile.phone', read_only=True)
    item = serializers.SerializerMethodField()
    amount = serializers.DecimalField(source='total_amount', max_digits=10, decimal_places=2, read_only=True)
    date = serializers.DateTimeField(source='created_at', format="%Y-%m-%d", read_only=True)

    class Meta:
        model = Order
        fields = ['id', 'student', 'student_phone', 'item', 'amount', 'status', 'date']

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
    student_name = serializers.CharField(source='user.get_full_name', read_only=True)
    student_email = serializers.EmailField(source='user.email', read_only=True)
    student_phone = serializers.CharField(source='user.profile.phone', read_only=True)
    course_name = serializers.CharField(source='course.title', read_only=True)
    batch_name = serializers.CharField(source='batch.batch_name', read_only=True)
    book_name = serializers.CharField(source='book.title', read_only=True)
    date_enrolled = serializers.DateTimeField(source='enrolled_at', format="%Y-%m-%d %H:%M", read_only=True)
    status = serializers.SerializerMethodField()

    class Meta:
        model = Enrollment
        fields = [
            'id', 'user', 'student_name', 'student_email', 'student_phone', 'course', 'course_name', 
            'batch', 'batch_name', 'book', 'book_name',
            'date_enrolled', 'status', 'progress_percentage', 'is_eligible_for_certificate',
            'is_access_locked', 'is_manually_unrestricted', 'is_manually_restricted'
        ]

    def get_status(self, obj):
        return "Active"

    def validate(self, data):
        user = data.get('user')
        course = data.get('course')
        batch = data.get('batch')
        book = data.get('book')

        if not any([course, batch, book]):
            raise serializers.ValidationError("At least one enrollment target (Course, Batch, or Book) must be provided.")

        # Check for duplicates
        exists = Enrollment.objects.filter(
            user=user,
            course=course,
            batch=batch,
            book=book
        ).exists()

        if exists:
            raise serializers.ValidationError("This user is already enrolled in this item.")

        return data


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
            'id', 'title', 'slug', 'course_type', 'category', 'instructors', 'instructor_name', 
            'category_name', 'price', 'discounted_price', 'short_description', 'description', 
            'is_featured', 'is_discounted', 'is_active', 'created_at', 'thumbnail', 'video_url',
            'allow_installments', 'installment_count', 'installment_duration_days', 'installment_total_price'
        ]
    def get_instructor_name(self, obj):
        return ", ".join([i.name for i in obj.instructors.all()]) if obj.instructors.exists() else "No Instructors"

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

class AdminTicketMessageSerializer(serializers.ModelSerializer):
    sender_name = serializers.CharField(source='sender.get_full_name', read_only=True)
    class Meta:
        model = TicketMessage
        fields = ['id', 'sender_name', 'sender_role', 'message', 'attachment', 'created_at']

class AdminSupportTicketSerializer(serializers.ModelSerializer):
    student = serializers.CharField(source='student.get_full_name', read_only=True)
    category_name = serializers.CharField(source='category.name', read_only=True)
    createdAt = serializers.DateTimeField(source='created_at', format="%Y-%m-%d %I:%M %p", read_only=True)
    messages = AdminTicketMessageSerializer(many=True, read_only=True)

    class Meta:
        model = SupportTicket
        fields = ['id', 'student', 'category', 'category_name', 'subject', 'status', 'priority', 'createdAt', 'messages']

class AdminConsultationSerializer(serializers.ModelSerializer):
    student = serializers.CharField(source='name', read_only=True)
    topic = serializers.CharField(source='message', read_only=True)
    date = serializers.DateTimeField(source='created_at', format="%Y-%m-%d", read_only=True)
    time = serializers.DateTimeField(source='created_at', format="%I:%M %p", read_only=True)

    class Meta:
        model = ConsultationRequest
        fields = ['id', 'student', 'topic', 'date', 'time', 'status', 'email', 'phone']

class AdminQuizAttemptQuestionSerializer(serializers.ModelSerializer):
    question_text = serializers.CharField(source='question.question', read_only=True)
    options = serializers.JSONField(source='question.options', read_only=True)
    correct_answers = serializers.JSONField(source='question.correct_answers', read_only=True)
    question_type = serializers.CharField(source='question.type', read_only=True)
    explanation = serializers.CharField(source='question.description', read_only=True)

    class Meta:
        model = QuizAttemptQuestion
        fields = ['id', 'question_text', 'options', 'correct_answers', 'user_answer', 'is_correct', 'earned_points', 'question_type', 'explanation']

class AdminQuizAttemptSerializer(serializers.ModelSerializer):
    student = serializers.CharField(source='user.get_full_name', read_only=True)
    quiz = serializers.CharField(source='lesson.title', read_only=True)
    score = serializers.SerializerMethodField()
    date = serializers.DateTimeField(source='created_at', format="%Y-%m-%d %H:%M", read_only=True)
    timeTaken = serializers.ReadOnlyField(default="N/A")
    answers = AdminQuizAttemptQuestionSerializer(many=True, read_only=True)

    class Meta:
        model = QuizAttempt
        fields = ['id', 'student', 'quiz', 'score', 'date', 'timeTaken', 'passed', 'earned_score', 'total_score', 'answers']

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
    quiz_details = serializers.SerializerMethodField()

    class Meta:
        model = LiveSession
        fields = [
            'id', 'batch', 'title', 'session_type', 'date', 'start_time', 'end_time', 
            'meeting_link', 'recording_url', 'document_file', 'quiz', 'quiz_details',
            'quiz_duration', 'quiz_pass_percentage', 'total_questions', 'order',
            'description', 'is_completed'
        ]

    def get_quiz_details(self, obj):
        if obj.quiz:
            return {
                "id": obj.quiz.id,
                "title": obj.quiz.title
            }
        return None

class AdminBatchSerializer(serializers.ModelSerializer):
    name = serializers.CharField(source='batch_name')
    slug = serializers.SlugField(required=False, allow_blank=True)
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
            'capacity', 'price', 'discounted_price', 'status', 'sessions_count', 'live_sessions',
            'allow_installments', 'installment_count', 'installment_duration_days', 'installment_total_price'
        ]

    def get_sessions_count(self, obj):
        return obj.live_sessions.count()

class AdminQuizQuestionSerializer(serializers.ModelSerializer):
    lesson = serializers.PrimaryKeyRelatedField(queryset=Lesson.objects.all(), required=False)
    class Meta:
        model = QuizQuestion
        fields = [
            'id', 'lesson', 'live_session', 'type', 'question', 'description', 
            'image', 'options', 'correct_answers', 'point', 'order'
        ]

class AdminCourseDetailSerializer(AdminCourseSerializer):
    modules = AdminModuleSerializer(many=True, read_only=True)
    batches = AdminBatchSerializer(many=True, read_only=True)
    class Meta(AdminCourseSerializer.Meta):
        fields = AdminCourseSerializer.Meta.fields + ['modules', 'batches']

class AdminInstallmentScheduleSerializer(serializers.ModelSerializer):
    enrollment_user_name = serializers.CharField(source='enrollment.user.get_full_name', read_only=True)
    enrollment_course_title = serializers.CharField(source='enrollment.course.title', read_only=True)
    
    class Meta:
        model = InstallmentSchedule
        fields = ['id', 'enrollment_user_name', 'enrollment_course_title', 'amount', 'due_date', 'status']


# Blog Serializers
class AdminBlogCategorySerializer(serializers.ModelSerializer):
    post_count = serializers.SerializerMethodField()
    class Meta:
        model = BlogCategory
        fields = ['id', 'name', 'slug', 'post_count']
    def get_post_count(self, obj):
        return obj.posts.count()

class AdminBlogCommentSerializer(serializers.ModelSerializer):
    post_title = serializers.CharField(source='post.title', read_only=True)
    created_at = serializers.DateTimeField(format="%Y-%m-%d %H:%M", read_only=True)
    class Meta:
        model = BlogComment
        fields = ['id', 'post', 'post_title', 'author_name', 'content', 'is_approved', 'created_at']

class AdminBlogPostSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    comments_count = serializers.SerializerMethodField()
    created_at = serializers.DateTimeField(format="%Y-%m-%d", read_only=True)
    
    class Meta:
        model = BlogPost
        fields = [
            'id', 'title', 'slug', 'category', 'category_name', 
            'author_name', 'cover_image', 'excerpt', 'content', 
            'status', 'is_featured', 'created_at', 'comments_count'
        ]

    def get_comments_count(self, obj):
        return obj.comments.count()

# Promotion Serializers
class AdminCouponSerializer(serializers.ModelSerializer):
    courses_details = serializers.SerializerMethodField()
    books_details = serializers.SerializerMethodField()
    usage_count = serializers.IntegerField(source='times_used', read_only=True)
    status = serializers.SerializerMethodField()

    class Meta:
        model = Coupon
        fields = [
            'id', 'code', 'discount_type', 'discount_value', 'min_purchase',
            'valid_from', 'valid_to', 'active', 'usage_limit', 'usage_count',
            'status', 'courses', 'books', 'courses_details', 'books_details', 'created_at'
        ]

    def get_courses_details(self, obj):
        return [{"id": c.id, "title": c.title} for c in obj.courses.all()]

    def get_books_details(self, obj):
        return [{"id": b.id, "title": b.title} for b in obj.books.all()]

    def get_status(self, obj):
        from django.utils import timezone
        now = timezone.now()
        if not obj.active: return "Inactive"
        if now < obj.valid_from: return "Upcoming"
        if now > obj.valid_to: return "Expired"
        if obj.usage_limit and obj.times_used >= obj.usage_limit: return "Limit Reached"
        return "Active"

class AdminServiceRequestSerializer(serializers.ModelSerializer):
    created_at = serializers.DateTimeField(format="%Y-%m-%d %H:%M", read_only=True)
    class Meta:
        model = ServiceRequestModel
        fields = ['id', 'service_type', 'name', 'email', 'phone', 'message', 'status', 'created_at']

class AdminFreeResourceSerializer(serializers.ModelSerializer):
    created_at = serializers.DateTimeField(format="%Y-%m-%d", read_only=True)
    class Meta:
        model = FreeResource
        fields = ['id', 'title', 'slug', 'description', 'thumbnail', 'pdf_file', 'download_count', 'is_active', 'created_at']

from bundles.models import Bundle as BundleModel
class AdminBundleSerializer(serializers.ModelSerializer):
    courses_details = serializers.SerializerMethodField()
    books_details = serializers.SerializerMethodField()
    total_original_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    bundle_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    savings = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    
    # Standard list fields to handle both input and output of IDs
    courses = serializers.PrimaryKeyRelatedField(many=True, queryset=Course.objects.all(), required=False)
    books = serializers.PrimaryKeyRelatedField(many=True, queryset=Book.objects.all(), required=False)

    class Meta:
        model = BundleModel
        fields = [
            'id', 'title', 'slug', 'description', 'thumbnail', 
            'courses', 'books', 'courses_details', 'books_details', 
            'discount_percentage', 'total_original_price', 'bundle_price', 
            'savings', 'is_active', 'created_at'
        ]

    def create(self, validated_data):
        from decimal import Decimal
        courses = validated_data.pop('courses', [])
        books = validated_data.pop('books', [])
        
        # 🛡️ Force precision on discount
        discount = validated_data.get('discount_percentage', 0)
        validated_data['discount_percentage'] = Decimal(str(discount))
        
        bundle = BundleModel.objects.create(**validated_data)
        bundle.courses.set(courses)
        bundle.books.set(books)
        return bundle

    def update(self, instance, validated_data):
        from decimal import Decimal
        courses = validated_data.pop('courses', None)
        books = validated_data.pop('books', None)
        
        # 🛡️ Force precision on discount if provided (Handle both string and number)
        if 'discount_percentage' in validated_data:
            try:
                val = validated_data['discount_percentage']
                instance.discount_percentage = Decimal(str(val))
            except (ValueError, TypeError):
                pass
        
        # Update other fields
        for attr, value in validated_data.items():
            if attr != 'discount_percentage':
                setattr(instance, attr, value)
        
        instance.save()
        
        if courses is not None:
            instance.courses.set(courses)
        if books is not None:
            instance.books.set(books)
            
        return instance

    def get_courses_details(self, obj):
        return [{"id": c.id, "title": c.title} for c in obj.courses.all()]

    def get_books_details(self, obj):
        return [{"id": b.id, "title": b.title} for b in obj.books.all()]
