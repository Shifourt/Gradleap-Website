from django.urls import path
from .views import TicketCategoryListView, MyTicketsListView, MyTicketDetailView, ReplyToTicketView, ConsultationRequestView

urlpatterns = [
    path('support/ticket-categories/', TicketCategoryListView.as_view(), name='ticket_categories'),
    path('support/my-tickets/', MyTicketsListView.as_view(), name='my_tickets'),
    path('support/my-tickets/<int:pk>/', MyTicketDetailView.as_view(), name='ticket_detail'),
    path('support/my-tickets/<int:pk>/reply/', ReplyToTicketView.as_view(), name='ticket_reply'),
    path('consultation-request/', ConsultationRequestView.as_view(), name='consultation_request'),
]
