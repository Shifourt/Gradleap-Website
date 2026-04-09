from django.contrib import admin
from .models import CourseCategory, Course, Batch, CourseModule, Lesson, LiveSession, QuizQuestion, QuizAttempt, QuizAttemptQuestion
from django_summernote.admin import SummernoteModelAdmin

@admin.register(CourseCategory)
class CourseCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug')
    prepopulated_fields = {'slug': ('name',)}

@admin.register(Course)
class CourseAdmin(SummernoteModelAdmin):
    list_display = ('title', 'course_type', 'category', 'price', 'is_active')
    summernote_fields = ('description',)
    list_filter = ('course_type', 'is_active', 'category')
    search_fields = ('title', 'instructor__name')
    prepopulated_fields = {'slug': ('title',)}

@admin.register(Batch)
class BatchAdmin(admin.ModelAdmin):
    list_display = ('batch_name', 'course', 'start_date', 'max_students')
    list_filter = ('course', 'start_date')
    search_fields = ('batch_name', 'course__title', 'slug')
    prepopulated_fields = {'slug': ('batch_name',)}

@admin.register(CourseModule)
class CourseModuleAdmin(admin.ModelAdmin):
    list_display = ('title', 'course', 'order')
    list_filter = ('course',)
    search_fields = ('title', 'course__title')

@admin.register(Lesson)
class LessonAdmin(SummernoteModelAdmin):
    list_display = ('title', 'module', 'lesson_type', 'order', 'is_preview')
    list_filter = ('lesson_type', 'is_preview', 'module__course')
    search_fields = ('title', 'module__title')
    prepopulated_fields = {'slug': ('title',)}
    summernote_fields = ('content',)

@admin.register(LiveSession)
class LiveSessionAdmin(admin.ModelAdmin):
    list_display = ('title', 'batch', 'date', 'start_time', 'is_completed')
    list_filter = ('is_completed', 'date', 'batch')
    search_fields = ('title', 'batch__batch_name')

class QuizQuestionInline(admin.StackedInline):
    model = QuizQuestion
    extra = 1

@admin.register(QuizQuestion)
class QuizQuestionAdmin(admin.ModelAdmin):
    list_display = ('lesson', 'type', 'point', 'order')
    list_filter = ('lesson__module__course', 'type')
    search_fields = ('question', 'lesson__title')

@admin.register(QuizAttempt)
class QuizAttemptAdmin(admin.ModelAdmin):
    list_display = ('user', 'lesson', 'total_score', 'earned_score', 'passed', 'created_at')
    list_filter = ('passed', 'lesson__module__course')
    search_fields = ('user__username', 'lesson__title')

@admin.register(QuizAttemptQuestion)
class QuizAttemptQuestionAdmin(admin.ModelAdmin):
    list_display = ('attempt', 'question', 'is_correct', 'earned_points')
    list_filter = ('is_correct',)
