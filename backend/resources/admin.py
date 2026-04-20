from django.contrib import admin
from .models import FreeResource

@admin.register(FreeResource)
class FreeResourceAdmin(admin.ModelAdmin):
    list_display = ('title', 'download_count', 'is_active', 'created_at')
    list_filter = ('is_active', 'created_at')
    search_fields = ('title', 'description')
    prepopulated_fields = {'slug': ('title',)}
    readonly_fields = ('download_count', 'created_at', 'updated_at')
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'slug', 'description', 'thumbnail', 'is_active')
        }),
        ('File Upload', {
            'fields': ('pdf_file',)
        }),
        ('Metadata', {
            'fields': ('download_count', 'created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
