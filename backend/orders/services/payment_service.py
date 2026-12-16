import logging
from django.core.cache import cache
from django.db import transaction
from django.utils import timezone
from orders.models import Order, CartItem, InstallmentSchedule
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
        Uses Idempotency Locks to prevent duplicate processing.
        """
        # 1. Quick exit if already fulfilled
        if order.status == 'PAID':
            logger.info(f"ℹ️ Order {order.transaction_id} is already fulfilled.")
            return True

        # 2. 🛡️ IDEMPOTENCY LOCK: Prevent multiple threads from touching this order
        lock_key = f"lock_fulfill_{order.transaction_id}"
        if cache.get(lock_key):
            logger.warning(f"⚠️ Blocked duplicate fulfillment attempt for {order.transaction_id}")
            return False
            
        # Set lock for 5 minutes (more than enough for fulfillment)
        cache.set(lock_key, True, 300)

        try:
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
        except Exception as e:
            logger.error(f"❌ Error during fulfillment for {order.transaction_id}: {str(e)}")
            # We don't remove the lock here, so if it failed halfway, 
            # we can debug before another attempt happens automatically.
            raise e
        finally:
            # We keep the lock for the full 5 minutes for safety, 
            # but we could remove it here if we wanted to allow immediate retries.
            pass

    @staticmethod
    @transaction.atomic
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

            # Local/demo checkout: no real gateway to verify against.
            if PaystationService.demo_mode():
                PaymentService.fulfill_order(order)
                return {"success": True, "order": order}

            # Independent Verification with PayStation
            verification_res = PaystationService.verify_transaction(order.transaction_id)
            
            is_verified = (
                verification_res.get('status_code') == '200' and 
                verification_res.get('data', {}).get('trx_status', '').lower() in ['success', 'successful']
            )

            # Trigger Fulfillment
            if is_verified:
                paystation_amount = float(verification_res.get('data', {}).get('payment_amount', 0))
                if abs(paystation_amount - float(order.total_amount)) > 1.0:
                    logger.error(f"⚠️ Security Alert: Amount mismatch for order {order.transaction_id}")
                    return {"success": False, "message": "Amount mismatch"}

                PaymentService.fulfill_order(order)
                
                if request:
                    # 🚀 ASYNC Meta CAPI: Capture data and offload to background
                    from django_q.tasks import async_task
                    browser_data = {
                        'ip': request.META.get('REMOTE_ADDR'),
                        'user_agent': request.META.get('HTTP_USER_AGENT'),
                        'fbp': request.COOKIES.get('_fbp'),
                        'fbc': request.COOKIES.get('_fbc'),
                    }
                    async_task('utils.meta_api.send_fb_purchase', browser_data, order=order)
                
                return {"success": True, "order": order}
            
            # 🏹 Fix: Capture actual failure reason from Paystation
            res_data = verification_res.get('data', {})
            trx_status = str(res_data.get('trx_status', '')).lower()
            
            if trx_status in ['failed', 'cancel', 'cancelled', 'failed-payment']:
                logger.warning(f"❌ Payment definitive failure for {order.transaction_id}: {trx_status}")
                order.status = 'FAILED'
                order.save()
            
            return {"success": False, "message": "Payment verification failed"}

        except Order.DoesNotExist:
            return {"success": False, "message": "Order not found"}
        except Exception as e:
            logger.error(f"❌ Payment verification exception: {str(e)}")
            return {"success": False, "message": str(e)}
    @staticmethod
    @transaction.atomic
    def verify_and_fulfill_installment(tran_id, inst_id, user=None):
        """
        Independent Verification for installments.
        """
        try:
            query = {"id": inst_id, "transaction_id": tran_id}
            if user:
                query["enrollment__user"] = user
                
            installment = InstallmentSchedule.objects.get(**query)
            
            if installment.status == 'PAID':
                return {"success": True, "installment": installment}

            verification_res = PaystationService.verify_transaction(tran_id)
            is_verified = (
                verification_res.get('status_code') == '200' and 
                verification_res.get('data', {}).get('trx_status', '').lower() in ['success', 'successful']
            )

            if is_verified:
                installment.status = 'PAID'
                installment.paid_at = timezone.now()
                installment.save()
                
                # Meta CAPI trigger (Service handled logic)
                return {"success": True, "installment": installment}
                
            return {"success": False, "message": "Verification failed"}
        except InstallmentSchedule.DoesNotExist:
            return {"success": False, "message": "Installment not found"}

    @staticmethod
    def handle_gateway_callback(invoice_number, request=None):
        """
        Centralized logic for processing any successful gateway signal.
        Handles both Standard Orders and Installments.
        """
        if not invoice_number:
            return False

        try:
            # 1. Standard Orders
            if not invoice_number.startswith('INST-'):
                return PaymentService.verify_and_fulfill(invoice_number, request=request)
            
            # 2. Installments
            else:
                installment = InstallmentSchedule.objects.filter(transaction_id=invoice_number).first()
                if installment and installment.status != 'PAID':
                    res = PaymentService.verify_and_fulfill_installment(invoice_number, installment.id)
                    if res['success'] and request:
                        # Async Meta CAPI for installments
                        from django_q.tasks import async_task
                        browser_data = {
                            'ip': request.META.get('REMOTE_ADDR'),
                            'user_agent': request.META.get('HTTP_USER_AGENT'),
                            'fbp': request.COOKIES.get('_fbp'),
                            'fbc': request.COOKIES.get('_fbc'),
                        }
                        async_task('utils.meta_api.send_fb_purchase', browser_data, installment=installment)
                    return res
                return {"success": True} if installment and installment.status == 'PAID' else {"success": False}

        except Exception as e:
            logger.error(f"🔥 Error in handle_gateway_callback: {str(e)}")
            return {"success": False, "message": str(e)}
