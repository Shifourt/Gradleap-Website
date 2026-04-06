from django.urls import path
from .views import (
    CourseListView, CourseCategoryListView, CourseDetailView, 
    MyCoursesListView, MyBatchesListView, LessonDetailView, 
    LiveSessionDetailView, QuizQuestionsView, QuizSubmitView,
    LiveSessionQuizQuestionsView, LiveSessionQuizSubmitView,
    UpdateProgressView, DownloadCertificateView, StudyActivityView
)

urlpatterns = [
    path('courses/', CourseListView.as_view(), name='course_list'),
    path('courses/<slug:slug>/', CourseDetailView.as_view(), name='course_detail'),
    path('course-categories/', CourseCategoryListView.as_view(), name='course_categories'),
    path('my-courses/', MyCoursesListView.as_view(), name='my_courses'),
    path('my-batches/', MyBatchesListView.as_view(), name='my_batches'),
    path('lessons/<int:pk>/', LessonDetailView.as_view(), name='lesson_detail'),
    path('lessons/<int:pk>/questions/', QuizQuestionsView.as_view(), name='quiz_questions'),
    path('lessons/<int:pk>/submit_quiz/', QuizSubmitView.as_view(), name='submit_quiz'),
    path('live-sessions/<int:pk>/', LiveSessionDetailView.as_view(), name='live_session_detail'),
    path('live-sessions/<int:pk>/questions/', LiveSessionQuizQuestionsView.as_view(), name='live_session_quiz_questions'),
    path('live-sessions/<int:pk>/submit_quiz/', LiveSessionQuizSubmitView.as_view(), name='live_session_submit_quiz'),
    path('progress/update/', UpdateProgressView.as_view(), name='update_progress'),
    path('study-activity/', StudyActivityView.as_view(), name='study_activity'),
    path('courses/<int:course_id>/certificate/', DownloadCertificateView.as_view(), name='download_certificate'),
]
