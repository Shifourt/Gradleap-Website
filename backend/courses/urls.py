from django.urls import path
from .views import CourseListView, CourseCategoryListView, CourseDetailView, MyCoursesListView, MyBatchesListView, LessonDetailView, LiveSessionDetailView

urlpatterns = [
    path('courses/', CourseListView.as_view(), name='course_list'),
    path('courses/<slug:slug>/', CourseDetailView.as_view(), name='course_detail'),
    path('course-categories/', CourseCategoryListView.as_view(), name='course_categories'),
    path('my-courses/', MyCoursesListView.as_view(), name='my_courses'),
    path('my-batches/', MyBatchesListView.as_view(), name='my_batches'),
    path('lessons/<int:pk>/', LessonDetailView.as_view(), name='lesson_detail'),
    path('live-sessions/<int:pk>/', LiveSessionDetailView.as_view(), name='live_session_detail'),
]
