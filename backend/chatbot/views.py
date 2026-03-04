from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from .serializers import ChatSerializer
from .services import generate_reply

class ChatAPIView(APIView):
    # Allow any for now so users can chat without logging in, 
    # but in production consider adding rate limiting or captcha
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = ChatSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        user_message = serializer.validated_data.get("message")
        chat_history = serializer.validated_data.get("history", [])

        try:
            ai_response = generate_reply(user_message, chat_history)
            return Response({"reply": ai_response}, status=status.HTTP_200_OK)
        except Exception as e:
            return Response(
                {"error": "The AI is taking a quick break. Please try again in a moment.", "details": str(e)},
                status=status.HTTP_503_SERVICE_UNAVAILABLE
            )
