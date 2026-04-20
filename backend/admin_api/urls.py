from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    DashboardStatsView, RecentTransactionsView, EnrollmentFeedView,
    OrderListView, OrderDetailView, EnrollmentListView, EnrollmentDetailView, ToggleEnrollmentRestrictionView,
    StudentListView, StudentDetailView, UserInstructorListView, UserInstructorDetailView,
    InstructorListView, InstructorDetailView,
    CourseCategoryListView, CourseCategoryDetailView,
    CourseViewSet,
    BookCategoryListView, BookCategoryDetailView,
    BookListView, BookDetailView,
    SupportTicketListView, SupportTicketDetailView, SupportTicketReplyView,
    ConsultationRequestListView, ConsultationRequestDetailView,
    TicketCategoryListView, TicketCategoryDetailView,
    QuizAttemptListView, QuizAttemptDetailView,
    CourseModuleListView, CourseModuleDetailView,
    LessonListView, LessonDetailView,
    BatchListView, BatchDetailView,
    QuizQuestionViewSet,
    LiveSessionListView, LiveSessionDetailView,
    AdminBlogCategoryListView, AdminBlogCategoryDetailView,
    AdminBlogPostListView, AdminBlogPostDetailView,
    AdminBlogCommentListView, AdminBlogCommentDetailView,
    CouponViewSet, AdminInstallmentListView,
    AdminServiceRequestListView, AdminServiceRequestDetailView,
    AdminFreeResourceViewSet, AdminBundleViewSet
)

urlpatterns = [
    # Dashboard Routes
    path('dashboard/stats/', DashboardStatsView.as_view(), name='admin_dashboard_stats'),
    path('stats/', DashboardStatsView.as_view(), name='admin_stats_alias'),
    path('dashboard/recent-transactions/', RecentTransactionsView.as_view(), name='admin_recent_transactions'),
    path('transactions/recent/', RecentTransactionsView.as_view(), name='admin_recent_transactions_alias'),
    path('dashboard/enrollment-feed/', EnrollmentFeedView.as_view(), name='admin_enrollment_feed'),
    
    # E-Commerce & Users
    path('orders/', OrderListView.as_view(), name='admin_order_list'),
    path('orders/<int:pk>/', OrderDetailView.as_view(), name='admin_order_detail'),
    path('enrollments/', EnrollmentListView.as_view(), name='admin_enrollment_list'),
    path('enrollments/<int:pk>/', EnrollmentDetailView.as_view(), name='admin_enrollment_detail'),
    path('enrollments/<int:pk>/toggle-restriction/', ToggleEnrollmentRestrictionView.as_view(), name='admin_toggle_enrollment_restriction'),
    path('students/', StudentListView.as_view(), name='admin_student_list'),
    path('students/<int:pk>/', StudentDetailView.as_view(), name='admin_student_detail'),
    path('installments/overdue/', AdminInstallmentListView.as_view(), name='admin_installments_list'),
    path('instructors/', UserInstructorListView.as_view(), name='admin_user_instructor_list'),
    path('instructors/<int:pk>/', UserInstructorDetailView.as_view(), name='admin_user_instructor_detail'),
    
    # Catalog Specifics
    path('catalog/instructors/', InstructorListView.as_view(), name='admin_instructor_profile_list'),
    path('catalog/instructors/<int:pk>/', InstructorDetailView.as_view(), name='admin_instructor_profile_detail'),
    
    # Catalog Management
    path('course-categories/', CourseCategoryListView.as_view(), name='admin_course_category_list'),
    path('course-categories/<int:pk>/', CourseCategoryDetailView.as_view(), name='admin_course_category_detail'),
    path('books/', BookListView.as_view(), name='admin_book_list'),
    path('books/<int:pk>/', BookDetailView.as_view(), name='admin_book_detail'),
    path('book-categories/', BookCategoryListView.as_view(), name='admin_book_category_list'),
    path('book-categories/<int:pk>/', BookCategoryDetailView.as_view(), name='admin_book_category_detail'),

    # Support & Assessments
    path('tickets/', SupportTicketListView.as_view(), name='admin_support_ticket_list'),
    path('tickets/<int:pk>/', SupportTicketDetailView.as_view(), name='admin_support_ticket_detail'),
    path('tickets/<int:pk>/reply/', SupportTicketReplyView.as_view(), name='admin_support_ticket_reply'),
    path('ticket-categories/', TicketCategoryListView.as_view(), name='admin_ticket_category_list'),
    path('ticket-categories/<int:pk>/', TicketCategoryDetailView.as_view(), name='admin_ticket_category_detail'),
    path('consultations/', ConsultationRequestListView.as_view(), name='admin_consultation_request_list'),
    path('consultations/<int:pk>/', ConsultationRequestDetailView.as_view(), name='admin_consultation_request_detail'),
    path('quiz-attempts/', QuizAttemptListView.as_view(), name='admin_quiz_attempt_list'),
    path('quiz-attempts/<int:pk>/', QuizAttemptDetailView.as_view(), name='admin_quiz_attempt_detail'),

    # Modules & Lessons (General)
    path('modules/', CourseModuleListView.as_view(), name='admin_module_list'),
    path('modules/<int:pk>/', CourseModuleDetailView.as_view(), name='admin_module_detail'),
    path('modules/<int:module_id>/lessons/', LessonListView.as_view(), name='admin_module_lesson_list'),
    path('lessons/', LessonListView.as_view(), name='admin_lesson_list'),
    path('lessons/<int:pk>/', LessonDetailView.as_view(), name='admin_lesson_detail'),

    # Batch Management (General)
    path('batches/', BatchListView.as_view(), name='admin_batch_list'),
    path('batches/<int:pk>/', BatchDetailView.as_view(), name='admin_batch_detail'),
    path('batches/<int:batch_id>/sessions/', LiveSessionListView.as_view(), name='admin_batch_session_list'),
    path('sessions/<int:pk>/', LiveSessionDetailView.as_view(), name='admin_session_detail'),

    # Blog Management
    path('blog-categories/', AdminBlogCategoryListView.as_view(), name='admin_blog_category_list'),
    path('blog-categories/<int:pk>/', AdminBlogCategoryDetailView.as_view(), name='admin_blog_category_detail'),
    path('blogs/', AdminBlogPostListView.as_view(), name='admin_blog_post_list'),
    path('blogs/<int:pk>/', AdminBlogPostDetailView.as_view(), name='admin_blog_post_detail'),
    path('blog-comments/', AdminBlogCommentListView.as_view(), name='admin_blog_comment_list'),
    path('blog-comments/<int:pk>/', AdminBlogCommentDetailView.as_view(), name='admin_blog_comment_detail'),
    path('service-requests/', AdminServiceRequestListView.as_view(), name='admin_service_request_list'),
    path('service-requests/<int:pk>/', AdminServiceRequestDetailView.as_view(), name='admin_service_request_detail'),
]

# ViewSet Router
router = DefaultRouter()
router.register(r'courses', CourseViewSet, basename='admin_courses')
router.register(r'quiz-questions', QuizQuestionViewSet, basename='admin_quiz_questions')
router.register(r'promo-codes', CouponViewSet, basename='admin_promo_codes')
router.register(r'resources', AdminFreeResourceViewSet, basename='admin_resources')
router.register(r'bundles', AdminBundleViewSet, basename='admin_bundles')

urlpatterns += router.urls
