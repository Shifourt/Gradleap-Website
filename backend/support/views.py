from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.parsers import MultiPartParser, FormParser
from .models import TicketCategory, SupportTicket, TicketMessage, ConsultationRequest
from .serializers import TicketCategorySerializer, SupportTicketSerializer, SupportTicketDetailSerializer, ConsultationRequestSerializer

class TicketCategoryListView(generics.ListAPIView):
    queryset = TicketCategory.objects.all()
    serializer_class = TicketCategorySerializer
    permission_classes = [AllowAny]
    pagination_class = None

class MyTicketsListView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]
    pagination_class = None

    def get_queryset(self):
        return SupportTicket.objects.filter(student=self.request.user).order_by('-created_at')

    def get_serializer_class(self):
        return SupportTicketSerializer

    def post(self, request, *args, **kwargs):
        subject = request.data.get('subject')
        category_id = request.data.get('category')
        priority = request.data.get('priority', 'MEDIUM')
        initial_message = request.data.get('initial_message')
        attachment = request.data.get('attachment')

        if not subject or not category_id or not initial_message:
            return Response({"detail": "Missing required fields"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            category_id = int(category_id)
        except ValueError:
            return Response({"detail": "Invalid category ID"}, status=status.HTTP_400_BAD_REQUEST)

        # Create ticket
        ticket = SupportTicket.objects.create(
            student=request.user,
            category_id=category_id,
            subject=subject,
            priority=priority
        )

        # Create initial message
        TicketMessage.objects.create(
            ticket=ticket,
            sender=request.user,
            sender_role='STUDENT',
            message=initial_message,
            attachment=attachment if attachment != 'null' else None
        )

        return Response(SupportTicketSerializer(ticket).data, status=status.HTTP_201_CREATED)

class MyTicketDetailView(generics.RetrieveAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = SupportTicketDetailSerializer
    
    def get_queryset(self):
        return SupportTicket.objects.filter(student=self.request.user)

class ReplyToTicketView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request, pk):
        try:
            ticket = SupportTicket.objects.get(pk=pk, student=request.user)
        except SupportTicket.DoesNotExist:
            return Response({"detail": "Ticket not found."}, status=status.HTTP_404_NOT_FOUND)

        message = request.data.get('message')
        attachment = request.data.get('attachment')

        if not message and not attachment:
            return Response({"detail": "Message or attachment required."}, status=status.HTTP_400_BAD_REQUEST)

        msg = TicketMessage.objects.create(
            ticket=ticket,
            sender=request.user,
            sender_role='STUDENT',
            message=message,
            attachment=attachment if attachment != 'null' else None
        )
        
        # update ticket updated_at
        ticket.save()

        return Response({"detail": "Reply added successfully"}, status=status.HTTP_201_CREATED)

class ConsultationRequestView(generics.CreateAPIView):
    queryset = ConsultationRequest.objects.all()
    serializer_class = ConsultationRequestSerializer
    permission_classes = [AllowAny]
