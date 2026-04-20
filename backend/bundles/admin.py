from django.contrib import admin
from .models import Bundle

@admin.register(Bundle)
class BundleAdmin(admin.ModelAdmin):
    list_display = ('title', 'discount_percentage', 'total_original_price', 'bundle_price', 'is_active', 'created_at')
    list_filter = ('is_active', 'created_at')
    search_fields = ('title', 'description')
    prepopulated_fields = {'slug': ('title',)}
    
    filter_horizontal = ('books', 'courses') # High-fidelity multi-select UI
    
    fieldsets = (
        ('General Information', {
            'fields': ('title', 'slug', 'description', 'thumbnail', 'is_active')
        }),
        ('Bundled Items', {
            'fields': ('books', 'courses'),
            'description': 'Select the books and courses included in this combo offer.'
        }),
        ('Pricing & Promotion', {
            'fields': ('discount_percentage',),
        }),
    )

    def total_original_price(self, obj):
        return f"৳{obj.total_original_price}"
    total_original_price.short_description = 'Regular Price'

    def bundle_price(self, obj):
        return f"৳{obj.bundle_price}"
    bundle_price.short_description = 'Combo Price'
