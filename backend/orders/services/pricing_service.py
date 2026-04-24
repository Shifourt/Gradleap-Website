from decimal import Decimal
from courses.models import Course, Batch
from books.models import Book
from orders.models import Coupon, CartItem
from orders.utils import find_best_bundle

class PricingService:
    @staticmethod
    def calculate_item_price(item_type, course=None, batch=None, book=None, bundle=None, is_installment_plan=False):
        """
        Returns the appropriate Decimal price for an item based on its type and installment plan.
        """
        if item_type == 'COURSE' and course:
            if is_installment_plan and course.allow_installments and course.installment_count > 0:
                return Decimal(str(course.installment_total_price or course.final_price)) / Decimal(str(course.installment_count))
            return Decimal(str(course.final_price))
            
        elif item_type == 'BATCH' and batch:
            if is_installment_plan and batch.allow_installments and batch.installment_count > 0:
                return Decimal(str(batch.installment_total_price or (batch.discounted_price or batch.price))) / Decimal(str(batch.installment_count))
            return Decimal(str(batch.discounted_price or batch.price))
            
        elif item_type == 'BOOK' and book:
            return Decimal(str(book.final_price))
            
        elif item_type == 'BUNDLE' and bundle:
            return Decimal(str(bundle.bundle_price))
            
        return Decimal('0.00')

    @staticmethod
    def process_cart_items(user, cart_items_data, is_installment_plan=False):
        """
        Resolves cart items from DB or guest data and calculates the raw subtotal.
        Returns the subtotal and a list of structured item dictionaries.
        """
        total = Decimal('0.00')
        items_to_process = []
        
        # 🏹 Logic Fix: If the frontend sent items, use them! 
        # This prevents 0 totals if the user's DB cart hasn't synced yet.
        if cart_items_data:
            for item in cart_items_data:
                item_type = item.get('item_type')
                item_id = item.get('item_id')
                course, batch, book, bundle = None, None, None, None
                
                try:
                    if item_type == 'COURSE':
                        course = Course.objects.get(id=item_id)
                    elif item_type == 'BATCH':
                        batch = Batch.objects.get(id=item_id)
                    elif item_type == 'BOOK':
                        book = Book.objects.get(id=item_id)
                    elif item_type == 'BUNDLE':
                        from bundles.models import Bundle
                        bundle = Bundle.objects.get(id=item_id)
                    else:
                        continue
                except Exception as e:
                    logger.error(f"Error resolving item {item_id}: {str(e)}")
                    continue

                price = PricingService.calculate_item_price(
                    item_type, course, batch, book, bundle, is_installment_plan
                )
                total += price
                
                items_to_process.append({
                    'item_type': item_type,
                    'course': course,
                    'batch': batch,
                    'book': book,
                    'bundle': bundle,
                    'price': price
                })
        
        elif user and user.is_authenticated:
            # Fallback to DB items if no data was sent in the request
            cart_items = CartItem.objects.filter(user=user).select_related('course', 'batch', 'book', 'bundle')
            for item in cart_items:
                price = PricingService.calculate_item_price(
                    item.item_type, item.course, item.batch, item.book, item.bundle, is_installment_plan
                )
                total += price
                items_to_process.append({
                    'item_type': item.item_type,
                    'course': item.course,
                    'batch': item.batch,
                    'book': item.book,
                    'bundle': item.bundle,
                    'price': price
                })
        
        return total, items_to_process
                
        return total, items_to_process

    @staticmethod
    def calculate_discounts(total, items_to_process, promo_code=None, is_installment_plan=False):
        """
        Calculates dynamic bundle savings and coupon discounts.
        Returns final_total, final_discount, and applied_coupon object.
        """
        # 🏹 DYNAMIC BUNDLE DETECTION
        book_ids = [item['book'].id for item in items_to_process if item['item_type'] == 'BOOK' and item['book']]
        course_ids = [item['course'].id for item in items_to_process if item['item_type'] == 'COURSE' and item['course']]
        best_dynamic_bundle = find_best_bundle(book_ids, course_ids)
        dynamic_bundle_savings = Decimal(str(best_dynamic_bundle.savings if best_dynamic_bundle else '0.00'))

        # Handle promo code
        applied_coupon = None
        coupon_discount = Decimal('0.00')
        
        if promo_code:
            try:
                coupon = Coupon.objects.get(code=promo_code)
                is_valid, _ = coupon.is_valid()
                if is_valid:
                    applicable_total = Decimal('0.00')
                    has_restrictions = coupon.courses.exists() or coupon.books.exists()
                    
                    for item in items_to_process:
                        is_applicable = not has_restrictions
                        
                        if has_restrictions:
                            if item['item_type'] == 'COURSE' and item['course'] and coupon.courses.filter(id=item['course'].id).exists():
                                is_applicable = True
                            elif item['item_type'] == 'BATCH' and item['batch'] and item['batch'].course and coupon.courses.filter(id=item['batch'].course.id).exists():
                                is_applicable = True
                            elif item['item_type'] == 'BOOK' and item['book'] and coupon.books.filter(id=item['book'].id).exists():
                                is_applicable = True
                                
                        if is_applicable:
                            applicable_total += item['price']
                    
                    if applicable_total >= Decimal(str(coupon.min_purchase)):
                        if coupon.discount_type == 'PERCENTAGE':
                            coupon_discount = (applicable_total * Decimal(str(coupon.discount_value))) / Decimal('100.00')
                        else:
                            coupon_discount = min(Decimal(str(coupon.discount_value)), total)
                        applied_coupon = coupon
            except Coupon.DoesNotExist:
                pass

        final_discount = dynamic_bundle_savings + coupon_discount
        final_total = max(Decimal('0.00'), total - final_discount)
        
        return final_total, final_discount, applied_coupon
