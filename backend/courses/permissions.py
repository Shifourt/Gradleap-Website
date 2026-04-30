from rest_framework import permissions
from orders.models import Enrollment

class HasStudyAccess(permissions.BasePermission):
    """
    Unified permission to check if a user is enrolled in a course/batch
    and if their access is not locked due to overdue installments.
    """
    message = "You do not have access to this content."
    code = "ACCESS_DENIED"

    def has_object_permission(self, request, view, obj):
        # Determine the course/batch from the object
        course = None
        batch = None

        from .models import Lesson, LiveSession
        if isinstance(obj, Lesson):
            course = obj.module.course
        elif isinstance(obj, LiveSession):
            batch = obj.batch
            course = batch.course

        if not course and not batch:
            return False

        # 1. Check Enrollment
        enrollment = None
        if batch:
            enrollment = Enrollment.objects.filter(user=request.user, batch=batch).first()
        
        if not enrollment and course:
            enrollment = Enrollment.objects.filter(user=request.user, course=course).first()
            # If still not found, check if enrolled in ANY batch of this course
            if not enrollment:
                enrollment = Enrollment.objects.filter(user=request.user, batch__course=course).first()

        # 2. Preview Exception for Lessons
        if not enrollment:
            if isinstance(obj, Lesson) and obj.is_preview:
                return True
            self.message = "You must be enrolled to access this content."
            return False

        # 3. Installment Lock Check
        if enrollment.is_access_locked:
            self.message = "Access restricted due to overdue installment payment."
            self.code = "INSTALLMENT_OVERDUE"
            return False

        return True
