from django.db import models
from django.contrib.auth.models import User

class Instructor(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='instructor_profile', null=True, blank=True)
    DESIGNATION_CHOICES = [
        ('Instructor', 'Instructor'),
        ('Lead instructor', 'Lead instructor'),
        ('Corporate Coach', 'Corporate Coach'),
        ('Teaching Assistant', 'Teaching Assistant'),
        ('Lead Instructor & Corporate Coach', 'Lead Instructor & Corporate Coach'),
    ]
    name = models.CharField(max_length=255)
    email = models.EmailField(max_length=255, blank=True, null=True)
    phone = models.CharField(max_length=20, blank=True, null=True)
    designation = models.CharField(max_length=100, choices=DESIGNATION_CHOICES, default='Instructor')
    about = models.TextField(blank=True, null=True, help_text="Short summary")
    bio = models.TextField(blank=True, null=True, help_text="Detailed biography")
    photo = models.ImageField(upload_to='instructors/photos/', blank=True, null=True)
    linkedin_url = models.URLField(blank=True, null=True)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0, help_text="Order of appearance on homepage")
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order', 'id']
    
    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        # Try to link user if not already linked
        if not self.user:
            matched_user = None
            
            # Match by email
            if self.email:
                matched_user = User.objects.filter(email=self.email).first()
            
            # Match by phone if email didn't match
            if not matched_user and self.phone:
                from accounts.models import UserProfile
                profile = UserProfile.objects.filter(phone=self.phone).first()
                if profile:
                    matched_user = profile.user
            
            if matched_user:
                self.user = matched_user

        # If we have a linked user, ensure they have the INSTRUCTOR role
        if self.user:
            from accounts.models import UserProfile
            profile, created = UserProfile.objects.get_or_create(user=self.user)
            profile.role = 'INSTRUCTOR'
            # Sync name and phone to profile if they are empty
            if not profile.name:
                profile.name = self.name
            if not profile.phone:
                profile.phone = self.phone
            profile.save()

        super().save(*args, **kwargs)
