from rest_framework import serializers
from .models import FreeResource

class ResourceSerializer(serializers.ModelSerializer):
    class Meta:
        model = FreeResource
        # Only expose metadata, not the direct file link by default
        fields = ['id', 'title', 'slug', 'description', 'thumbnail', 'download_count', 'created_at']

class ResourceDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = FreeResource
        # In detail, we might show more, but we will still handle downloads via a secure view
        fields = '__all__'
