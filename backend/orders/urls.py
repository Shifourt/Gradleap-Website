from django.urls import path
from .views import CartView, CartItemDeleteView, CartClearView, CheckoutView, VerifyPaymentView

urlpatterns = [
    path('cart/', CartView.as_view(), name='cart'),
    path('cart/clear/', CartClearView.as_view(), name='cart_clear'),
    path('cart/<int:pk>/', CartItemDeleteView.as_view(), name='cart_item_delete'),
    path('orders/checkout/', CheckoutView.as_view(), name='checkout'),
    path('orders/verify_payment/', VerifyPaymentView.as_view(), name='verify_payment'),
]
