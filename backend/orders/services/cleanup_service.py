import logging
from django.utils import timezone
from datetime import timedelta
from django.db import transaction
from django.contrib.auth.models import User
from orders.models import Order

logger = logging.getLogger(__name__)

class CleanupService:
    @staticmethod
    @transaction.atomic
    def cleanup_abandoned_orders(hours=24):
        """
        Deletes PENDING orders older than the specified hours.
        Also cleans up 'Zombie' guest users who never finished their first purchase.
        """
        threshold = timezone.now() - timedelta(hours=hours)
        
        # 1. Find Abandoned Pending Orders
        abandoned_orders = Order.objects.filter(
            status='PENDING',
            created_at__lt=threshold
        ).select_related('user')
        
        order_count = abandoned_orders.count()
        if order_count == 0:
            logger.info("✨ Cleanup: No abandoned orders found.")
            return 0

        users_to_check = set()
        for order in abandoned_orders:
            if order.user:
                users_to_check.add(order.user)
        
        # 2. Delete Orders
        abandoned_orders.delete()
        logger.info(f"🗑️ Cleanup: Deleted {order_count} abandoned orders.")

        # 3. Cleanup Zombie Users (Guests who never paid)
        zombie_user_count = 0
        for user in users_to_check:
            # Check if user has ANY paid orders or other pending orders
            # Also check if they are Staff (safety first!)
            if not user.is_staff and not user.is_superuser:
                has_active_orders = Order.objects.filter(user=user).exists()
                if not has_active_orders:
                    # This user was created during checkout but never finished any order
                    user.delete()
                    zombie_user_count += 1
        
        if zombie_user_count > 0:
            logger.info(f"🧟 Cleanup: Purged {zombie_user_count} zombie guest accounts.")
            
        return order_count
