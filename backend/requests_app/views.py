from rest_framework import generics
from rest_framework.permissions import AllowAny
from .models import ServiceRequest
from .serializers import ServiceRequestSerializer

class CreateServiceRequestView(generics.CreateAPIView):
    queryset = ServiceRequest.objects.all()
    serializer_class = ServiceRequestSerializer
    permission_classes = [AllowAny]
