from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.http import FileResponse
from .models import FreeResource
from .serializers import ResourceSerializer
import os

class ResourceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = FreeResource.objects.filter(is_active=True)
    serializer_class = ResourceSerializer
    lookup_field = 'slug'

    @action(detail=True, methods=['get'], permission_classes=[permissions.IsAuthenticated])
    def download(self, request, slug=None):
        """
        Secure download endpoint. Only authenticated students can trigger this.
        """
        resource = self.get_object()
        
        # 🛡️ Defense: Check if file exists
        if not resource.pdf_file:
            return Response({"detail": "File not found."}, status=status.HTTP_404_NOT_FOUND)

        # Increment download count
        resource.download_count += 1
        resource.save()

        # Serve the file for download
        file_path = resource.pdf_file.path
        response = FileResponse(open(file_path, 'rb'), content_type='application/pdf')
        response['Content-Disposition'] = f'attachment; filename="{os.path.basename(file_path)}"'
        return response
