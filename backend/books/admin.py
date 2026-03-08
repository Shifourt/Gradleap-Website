from django.contrib import admin
from .models import BookCategory, Book

@admin.register(BookCategory)
class BookCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug')
    prepopulated_fields = {'slug': ('name',)}

@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = ('title', 'author', 'product_type', 'category', 'price', 'is_active')
    list_filter = ('product_type', 'is_active', 'category')
    search_fields = ('title', 'slug', 'author')
    prepopulated_fields = {'slug': ('title',)}
