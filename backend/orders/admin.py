from django.contrib import admin
from .models import CartItem, Order, OrderItem, Enrollment

class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'total_amount', 'status', 'created_at')
    list_filter = ('status', 'created_at')
    search_fields = ('id', 'user__username', 'user__email', 'transaction_id', 'shipping_phone')
    inlines = [OrderItemInline]

@admin.register(CartItem)
class CartItemAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'item_type', 'course', 'book', 'created_at')
    search_fields = ('user__username', 'user__email', 'course__title', 'book__title')

@admin.register(Enrollment)
class EnrollmentAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'course', 'book', 'enrolled_at')
    list_filter = ('user', 'enrolled_at')
    search_fields = ('user__username', 'user__email', 'course__title', 'book__title', 'batch__batch_name')
