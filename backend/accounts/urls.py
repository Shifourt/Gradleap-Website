from django.urls import path
from .views import (
    RegisterView, VerifyOTPView, ResendOTPView,
    LoginView, LogoutView, TokenValidatorView, ProfileUpdateView
)

urlpatterns = [
    path('customer/register/', RegisterView.as_view(), name='register'),
    path('otp/verify/', VerifyOTPView.as_view(), name='otp_verify'),
    path('otp/resend/', ResendOTPView.as_view(), name='otp_resend'),
    path('login/', LoginView.as_view(), name='login'),
    path('logout/', LogoutView.as_view(), name='logout'),
    path('token-validator/', TokenValidatorView.as_view(), name='token_validator'),
    path('profile-update/', ProfileUpdateView.as_view(), name='profile_update'),
]
