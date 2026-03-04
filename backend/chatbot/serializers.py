from rest_framework import serializers

class ChatSerializer(serializers.Serializer):
    message = serializers.CharField(required=True, help_text="The user's latest message")
    history = serializers.ListField(
        child=serializers.DictField(), 
        required=False, 
        help_text="Previous conversation history in Gemini format"
    )
