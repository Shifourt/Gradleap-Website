"""
URL configuration for core project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from requests_app.views import CreateServiceRequestView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/submit-request/', CreateServiceRequestView.as_view(), name='submit-request'),
    path('api/v1/blogs/', include('blog_app.urls')),
    path('api/v1/', include('accounts.urls')),
    path('api/v1/', include('instructors.urls')),
    path('api/v1/', include('courses.urls')),
    path('api/v1/', include('books.urls')),
    path('api/v1/', include('support.urls')),
    path('api/v1/', include('resources.urls')),
    path('api/v1/', include('bundles.urls')),
    path('api/v1/order/', include('orders.urls')),
    path('api/v1/admin/', include('admin_api.urls')),
    path('summernote/', include('django_summernote.urls')),
]


if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
