import requests
from django.conf import settings

class PaystationService:
    @staticmethod
    def initiate_payment(order, amount, customer_info):
        """
        Phase 1: Initiate Payment
        """
        url = f"{settings.PAYSTATION_BASE_URL}/initiate-payment"
        
        # Use provided callback or default to a reasonable one
        # For local dev, we might need a way to reach this, but 
        # usually we redirect back to frontend which then calls backend.
        callback_url = f"{settings.FRONTEND_URL}/order-verify"
        
        payload = {
            "merchantId": settings.PAYSTATION_MERCHANT_ID,
            "password": settings.PAYSTATION_PASSWORD,
            "invoice_number": order.transaction_id,
            "currency": "BDT",
            "payment_amount": int(amount),
            "cust_name": customer_info.get('name', 'Customer'),
            "cust_phone": customer_info.get('phone', '0000000000'),
            "cust_email": customer_info.get('email', 'customer@example.com'),
            "callback_url": callback_url
        }

        try:
            response = requests.post(url, data=payload, timeout=10)
            return response.json()
        except Exception as e:
            return {"status": "error", "message": str(e)}

    @staticmethod
    def verify_transaction(invoice_number):
        """
        Phase 3: Verify Transaction (Backend-to-Backend)
        """
        url = f"{settings.PAYSTATION_BASE_URL}/transaction-status"
        headers = {
            "merchantId": settings.PAYSTATION_MERCHANT_ID
        }
        payload = {
            "invoice_number": invoice_number
        }

        try:
            response = requests.post(url, json=payload, headers=headers, timeout=10)
            return response.json()
        except Exception as e:
            return {"status": "error", "message": str(e)}
