import logging
from django.db import transaction
from django.utils import timezone
from orders.models import Order, CartItem
from orders.utils import PaystationService
from orders.services.enrollment_service import EnrollmentService
from orders.services.notification_service import NotificationService
from utils.meta_api import send_fb_purchase

logger = logging.getLogger(__name__)

class PaymentService:
    @staticmethod
    @transaction.atomic
    def fulfill_order(order):
        """
        The 'Source of Truth' for completing a paid order.
        Handles enrollment, email notifications, and analytics.
        """
        if order.status == 'PAID':
            logger.info(f"ℹ️ Order {order.transaction_id} is already fulfilled.")
            return True

        order.status = 'PAID'
        order.save()

        # 1. Update coupon usage
        if order.applied_coupon:
            order.applied_coupon.times_used += 1
            order.applied_coupon.save()

        # 2. Enroll user manually
        user = order.user
        if user:
            EnrollmentService.enroll_user_in_order(order, user)
            
            # 3. Clear cart
            CartItem.objects.filter(user=user).delete()

            # 4. Send Success Notifications (Async)
            NotificationService.send_order_success_confirmation(order, user)
        
        logger.info(f"✅ Order {order.transaction_id} fulfilled successfully.")
        return True

    @staticmethod
    def verify_and_fulfill(tran_id, request=None):
        """
        Verifies the payment with Paystation and triggers fulfillment.
        Used by both the Verify View and the Webhook.
        """
        try:
            # select_for_update() prevents race conditions between Webhook and Redirect
            order = Order.objects.select_for_update().get(transaction_id=tran_id)
            
            if order.status == 'PAID':
                return {"success": True, "order": order}

            # Independent Verification with PayStation
            verification_res = PaystationService.verify_transaction(order.transaction_id)
            
            is_verified = (
                verification_res.get('status_code') == '200' and 
                verification_res.get('data', {}).get('trx_status', '').lower() in ['success', 'successful']
            )

            # Security Match: Amount Check
            if is_verified:
                paystation_amount = float(verification_res.get('data', {}).get('payment_amount', 0))
                if abs(paystation_amount - float(order.total_amount)) > 1.0:
                    logger.error(f"⚠️ Security Alert: Amount mismatch for order {order.transaction_id}")
                    return {"success": False, "message": "Amount mismatch"}

                # Trigger Fulfillment
                PaymentService.fulfill_order(order)
                
                # Analytics (Only if request is provided)
                if request:
                    send_fb_purchase(request, order=order)
                
                return {"success": True, "order": order}
            
            return {"success": False, "message": "Payment verification failed"}

        except Order.DoesNotExist:
            return {"success": False, "message": "Order not found"}
        except Exception as e:
            logger.error(f"❌ Payment verification exception: {str(e)}")
            return {"success": False, "message": str(e)}
