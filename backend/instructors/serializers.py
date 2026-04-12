from rest_framework import serializers
from .models import Instructor

class InstructorSerializer(serializers.ModelSerializer):
    courses = serializers.IntegerField(source='courses.count', read_only=True)
    rating = serializers.SerializerMethodField()
    status = serializers.SerializerMethodField()

    class Meta:
        model = Instructor
        fields = [
            'id', 'name', 'email', 'phone', 'designation', 
            'about', 'bio', 'photo', 'linkedin_url', 
            'is_active', 'order', 'courses', 'rating', 'status'
        ]

    def get_rating(self, obj):
        return 5.0 # Mocked for now

    def get_status(self, obj):
        return "Active" if obj.is_active else "Inactive"
