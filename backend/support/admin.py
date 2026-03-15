from django.contrib import admin
from .models import TicketCategory, SupportTicket, TicketMessage, ConsultationRequest

@admin.register(TicketCategory)
class TicketCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug')
    prepopulated_fields = {'slug': ('name',)}

class TicketMessageInline(admin.TabularInline):
    model = TicketMessage
    extra = 1

@admin.register(SupportTicket)
class SupportTicketAdmin(admin.ModelAdmin):
    list_display = ('subject', 'student', 'category', 'priority', 'status', 'created_at')
    list_filter = ('priority', 'status', 'category')
    search_fields = ('subject', 'student__username', 'student__email')
    inlines = [TicketMessageInline]
    
@admin.register(TicketMessage)
class TicketMessageAdmin(admin.ModelAdmin):
    list_display = ('ticket', 'sender', 'sender_role', 'created_at')
    list_filter = ('sender_role', 'created_at')
    search_fields = ('ticket__subject', 'sender__username')

@admin.register(ConsultationRequest)
class ConsultationRequestAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'phone', 'status', 'created_at')
    list_filter = ('status', 'created_at')
    search_fields = ('name', 'email', 'phone')
