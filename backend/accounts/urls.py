from django.urls import path
from .views import (
    RegisterView, VerifyOTPView, ResendOTPView,
    LoginView, LogoutView, TokenValidatorView, ProfileUpdateView,
    ForgotPasswordView, ResetPasswordView, ChangePasswordView
)

urlpatterns = [
    path('customer/register/', RegisterView.as_view(), name='register'),
    path('otp/verify/', VerifyOTPView.as_view(), name='otp_verify'),
    path('otp/resend/', ResendOTPView.as_view(), name='otp_resend'),
    path('login/', LoginView.as_view(), name='login'),
    path('logout/', LogoutView.as_view(), name='logout'),
    path('token-validator/', TokenValidatorView.as_view(), name='token_validator'),
    path('profile-update/', ProfileUpdateView.as_view(), name='profile_update'),
    path('password-reset/', ForgotPasswordView.as_view(), name='password_reset'),
    path('password-reset/confirm/', ResetPasswordView.as_view(), name='password_reset_confirm'),
    path('change-password/', ChangePasswordView.as_view(), name='change_password'),
]
