from rest_framework import generics
from .models import Instructor
from .serializers import InstructorSerializer
from rest_framework.permissions import AllowAny

class InstructorListView(generics.ListAPIView):
    queryset = Instructor.objects.all()
    serializer_class = InstructorSerializer
    permission_classes = [AllowAny]
