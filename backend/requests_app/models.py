from django.db import models

class ServiceRequest(models.Model):
    SERVICE_CHOICES = [
        ('cv', 'CV'),
        ('cover-letter', 'Cover Letter'),
        ('portfolio', 'Portfolio'),
        ('sop', 'SOP'),
        ('video-resume', 'Video Resume'),
        ('corporate-training', 'Corporate Training'),
    ]

    STATUS_CHOICES = [
        ('NEW', 'New'),
        ('IN_PROGRESS', 'In Progress'),
        ('COMPLETED', 'Completed'),
    ]

    service_type = models.CharField(max_length=50, choices=SERVICE_CHOICES)
    name = models.CharField(max_length=255)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True, null=True)
    message = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='NEW')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.get_service_type_display()}"
