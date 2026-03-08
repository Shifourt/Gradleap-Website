from django.urls import path
from .views import InstructorListView

urlpatterns = [
    path('instructors/', InstructorListView.as_view(), name='instructor_list'),
]
