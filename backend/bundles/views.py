from rest_framework import viewsets, permissions
from .models import Bundle
from .serializers import BundleSerializer

class BundleViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API for discovery and viewing Bundle details.
    Management is handled via the Admin panel.
    """
    queryset = Bundle.objects.filter(is_active=True).prefetch_related(
        'courses', 
        'books',
        'courses__category',
        'courses__instructors'
    )
    serializer_class = BundleSerializer
    lookup_field = 'slug'
    permission_classes = [permissions.AllowAny]
