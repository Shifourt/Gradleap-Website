from django.urls import path
from .views import (
    CartView, CartItemDeleteView, CartClearView, CheckoutView, 
    VerifyPaymentView, PaymentWebhookView, ValidatePromoCodeView, 
    MyInstallmentPlansView, PayInstallmentView, VerifyInstallmentPaymentView, 
    PaymentCallbackView
)

urlpatterns = [
    path('promo/validate/', ValidatePromoCodeView.as_view(), name='validate_promo_code'),
    path('cart/', CartView.as_view(), name='cart'),
    path('cart/clear/', CartClearView.as_view(), name='cart_clear'),
    path('cart/<int:pk>/', CartItemDeleteView.as_view(), name='cart_item_delete'),
    path('orders/checkout/', CheckoutView.as_view(), name='checkout'),
    path('orders/verify_payment/', VerifyPaymentView.as_view(), name='verify_payment'),
    path('orders/webhook/', PaymentWebhookView.as_view(), name='payment_webhook'),
    path('payment/callback/', PaymentCallbackView.as_view(), name='payment_callback'),
    path('installments/my-plans/', MyInstallmentPlansView.as_view(), name='my_installment_plans'),
    path('installments/<int:pk>/pay/', PayInstallmentView.as_view(), name='pay_installment'),
    path('installments/verify/', VerifyInstallmentPaymentView.as_view(), name='verify_installment'),
]
