from django.contrib import admin
from .models import UserProfile, OTPRecord

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'name', 'role', 'is_verified')
    list_filter = ('role', 'is_verified')
    search_fields = ('user__username', 'user__email', 'name')
    
@admin.register(OTPRecord)
class OTPRecordAdmin(admin.ModelAdmin):
    list_display = ('user', 'otp', 'created_at')
