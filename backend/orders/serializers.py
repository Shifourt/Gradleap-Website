from rest_framework import serializers
from .models import CartItem, Order, OrderItem, Enrollment
from courses.serializers import CourseSerializer
from books.serializers import BookSerializer

class CartItemSerializer(serializers.ModelSerializer):
    item_details = serializers.SerializerMethodField()
    item_id = serializers.ReadOnlyField()

    class Meta:
        model = CartItem
        fields = ['id', 'item_type', 'item_id', 'item_details', 'requires_shipping']

    def get_item_details(self, obj):
        context = self.context
        if obj.item_type == 'COURSE' and obj.course:
            return CourseSerializer(obj.course, context=context).data
        elif obj.item_type == 'BATCH' and obj.batch:
            # We can return batch info plus course info
            return {
                "id": obj.batch.id,
                "batch_name": obj.batch.batch_name,
                "title": obj.batch.course.title if obj.batch.course else "Unknown Course",
                "price": obj.batch.price,
                "discounted_price": obj.batch.discounted_price,
                "final_price": obj.batch.discounted_price or obj.batch.price,
                "allow_installments": obj.batch.allow_installments,
                "installment_count": obj.batch.installment_count,
                "installment_total_price": obj.batch.installment_total_price,
                "course_thumbnail": obj.batch.course.thumbnail.url if obj.batch.course and obj.batch.course.thumbnail else None
            }
        elif obj.item_type == 'BOOK' and obj.book:
            return BookSerializer(obj.book, context=context).data
        elif obj.item_type == 'BUNDLE' and obj.bundle:
            from bundles.serializers import BundleSerializer
            return BundleSerializer(obj.bundle, context=context).data
        return {}

class EnrollmentSerializer(serializers.ModelSerializer):
    course = CourseSerializer(read_only=True)
    batch = serializers.SerializerMethodField()
    book = BookSerializer(read_only=True)
    progress_percentage = serializers.ReadOnlyField()

    class Meta:
        model = Enrollment
        fields = '__all__'

    def get_batch(self, obj):
        from courses.serializers import BatchSerializer
        if obj.batch:
            return BatchSerializer(obj.batch).data
        return None
