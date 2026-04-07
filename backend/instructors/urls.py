from django.urls import path
from .views import (
    InstructorListView, 
    InstructorBatchesListView, 
    InstructorBatchDetailView,
    InstructorSessionCreateView,
    InstructorSessionUpdateDeleteView,
    InstructorStudentsListView
)

urlpatterns = [
    path('instructors/', InstructorListView.as_view(), name='instructor_list'),
    
    # Instructor Dashboard Endpoints
    path('instructor/batches/', InstructorBatchesListView.as_view(), name='instructor_batches'),
    path('instructor/batches/<int:id>/', InstructorBatchDetailView.as_view(), name='instructor_batch_detail'),
    path('instructor/batches/<int:batch_id>/sessions/', InstructorSessionCreateView.as_view(), name='instructor_session_create'),
    path('instructor/sessions/<int:id>/', InstructorSessionUpdateDeleteView.as_view(), name='instructor_session_update_delete'),
    path('instructor/students/', InstructorStudentsListView.as_view(), name='instructor_students'),
]
