from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import CartItem, Order, OrderItem, Enrollment
from .serializers import CartItemSerializer
from courses.models import Course, Batch
from books.models import Book
import uuid

class CartView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        items = CartItem.objects.filter(user=request.user)
        serializer = CartItemSerializer(items, many=True)
        return Response(serializer.data)

    def post(self, request):
        item_type = request.data.get('item_type')
        item_id = request.data.get('item_id')
        
        if not item_type or not item_id:
            return Response({"detail": "item_type and item_id required"}, status=status.HTTP_400_BAD_REQUEST)
            
        course = None
        batch = None
        book = None
        
        if item_type == 'COURSE':
            try:
                course = Course.objects.get(id=item_id)
            except Course.DoesNotExist:
                return Response({"detail": "Course not found"}, status=status.HTTP_404_NOT_FOUND)
        elif item_type == 'BATCH':
            try:
                batch = Batch.objects.get(id=item_id)
            except Batch.DoesNotExist:
                return Response({"detail": "Batch not found"}, status=status.HTTP_404_NOT_FOUND)
        elif item_type == 'BOOK':
            try:
                book = Book.objects.get(id=item_id)
            except Book.DoesNotExist:
                return Response({"detail": "Book not found"}, status=status.HTTP_404_NOT_FOUND)
                
        # Check if already in cart
        if CartItem.objects.filter(user=request.user, item_type=item_type, course=course, batch=batch, book=book).exists():
            return Response({"detail": "Already in cart"}, status=status.HTTP_400_BAD_REQUEST)
            
        CartItem.objects.create(
            user=request.user,
            item_type=item_type,
            course=course,
            batch=batch,
            book=book
        )
        return Response({"detail": "Added to cart"}, status=status.HTTP_201_CREATED)

class CartItemDeleteView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):
        try:
            item = CartItem.objects.get(pk=pk, user=request.user)
            item.delete()
            return Response(status=status.HTTP_204_NO_CONTENT)
        except CartItem.DoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)

class CartClearView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request):
        CartItem.objects.filter(user=request.user).delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

class CheckoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        cart_items = CartItem.objects.filter(user=request.user)
        if not cart_items.exists():
            return Response({"message": "Cart is empty"}, status=status.HTTP_400_BAD_REQUEST)
            
        data = request.data
        
        # Calculate total
        total = 0
        for item in cart_items:
            if item.item_type == 'COURSE' and item.course:
                total += item.course.final_price
            elif item.item_type == 'BATCH' and item.batch:
                total += item.batch.discounted_price or item.batch.price
            elif item.item_type == 'BOOK' and item.book:
                total += item.book.final_price
                
        tran_id = f"PS-{uuid.uuid4().hex[:10].upper()}"
        
        order = Order.objects.create(
            user=request.user,
            total_amount=total,
            status='PENDING',
            transaction_id=tran_id,
            shipping_name=data.get('shipping_name'),
            shipping_address=data.get('shipping_address'),
            shipping_city=data.get('shipping_city'),
            shipping_postcode=data.get('shipping_postcode'),
            shipping_country=data.get('shipping_country'),
            shipping_phone=data.get('shipping_phone'),
            payment_method=data.get('payment_method')
        )
        
        for item in cart_items:
            price = 0
            if item.item_type == 'COURSE' and item.course:
                price = item.course.final_price
            elif item.item_type == 'BATCH' and item.batch:
                price = item.batch.discounted_price or item.batch.price
            elif item.item_type == 'BOOK' and item.book:
                price = item.book.final_price
                
            OrderItem.objects.create(
                order=order,
                item_type=item.item_type,
                course=item.course,
                batch=item.batch,
                book=item.book,
                price=price
            )
            
        # Return mock payment gateway URL that loops back to frontend
        frontend_url = request.META.get('HTTP_ORIGIN', 'http://localhost:3000')
        redirect_url = f"{frontend_url}/order-verify?status=SUCCESS&tran_id={tran_id}"
        
        return Response({
            "id": order.id,
            "payment_info": {
                "GatewayPageURL": redirect_url
            }
        }, status=status.HTTP_200_OK)

class VerifyPaymentView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        tran_id = request.data.get('tran_id')
        status_val = request.data.get('status', '').upper()
        
        if not tran_id:
            return Response({"status": "failed", "message": "Missing tran_id"}, status=status.HTTP_400_BAD_REQUEST)
            
        try:
            order = Order.objects.get(transaction_id=tran_id, user=request.user)
        except Order.DoesNotExist:
            return Response({"status": "failed", "message": "Order not found"}, status=status.HTTP_404_NOT_FOUND)
            
        if status_val == 'SUCCESS':
            order.status = 'PAID'
            order.save()
            
            # Enroll user manually to avoid duplicate creation bugs
            for item in order.items.all():
                if item.item_type == 'COURSE' and item.course:
                    if not Enrollment.objects.filter(user=request.user, course=item.course).exists():
                        Enrollment.objects.create(user=request.user, course=item.course, order=order)
                elif item.item_type == 'BATCH' and item.batch:
                    if not Enrollment.objects.filter(user=request.user, batch=item.batch).exists():
                        Enrollment.objects.create(user=request.user, batch=item.batch, order=order)
                elif item.item_type == 'BOOK' and item.book:
                    if not Enrollment.objects.filter(user=request.user, book=item.book).exists():
                        Enrollment.objects.create(user=request.user, book=item.book, order=order)
                    
            # Clear cart
            CartItem.objects.filter(user=request.user).delete()
            
            return Response({"status": "success"}, status=status.HTTP_200_OK)
            
        return Response({"status": "failed", "message": "Payment was not successful"}, status=status.HTTP_400_BAD_REQUEST)
