from django.db import transaction
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response

from apps.common.permissions import IsCustomerRole
from .models import Cart, CartItem
from .serializers import CartSerializer, CartItemAddSerializer, CartItemUpdateSerializer
from .services import get_or_create_cart, add_item, update_quantity, remove_item, calculate_totals


class CartView(APIView):
    """GET /api/cart/ - return current user's cart."""
    permission_classes = [IsCustomerRole]

    def get(self, request):
        cart = get_or_create_cart(request.user)
        serializer = CartSerializer(cart, context={'request': request})
        return Response(serializer.data, status=status.HTTP_200_OK)


class CartItemCreateView(APIView):
    """POST /api/cart/items/ - add item to cart."""
    permission_classes = [IsCustomerRole]

    def post(self, request):
        serializer = CartItemAddSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        food_id = serializer.validated_data['food_id']
        quantity = serializer.validated_data['quantity']

        try:
            item = add_item(request.user, food_id, quantity)
        except Exception as e:
            return Response({'detail': str(e)}, status=status.HTTP_400_BAD_REQUEST)
        
        return Response({
        "id": item.id,
        "food_id": item.food_id,
        "quantity": item.quantity,
    }, status=status.HTTP_201_CREATED)


class CartItemDetailView(APIView):
    """PATCH /api/cart/items/<id>/ - update quantity
    DELETE /api/cart/items/<id>/ - remove item
    """
    permission_classes = [IsCustomerRole]

    def _get_user_item(self, request, item_id):
        """Return item if it belongs to the user, else None."""
        try:
            return CartItem.objects.get(pk=item_id, cart__user=request.user)
        except CartItem.DoesNotExist:
            return None

    def patch(self, request, item_id):
        item = self._get_user_item(request, item_id)
        if item is None:
            return Response({'detail': 'Cart item not found.'}, status=status.HTTP_404_NOT_FOUND)

        serializer = CartItemUpdateSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        quantity = serializer.validated_data['quantity']

        try:
            update_quantity(request.user, item_id, quantity)
        except Exception as e:
            return Response({'detail': str(e)}, status=status.HTTP_400_BAD_REQUEST)

        # cart = get_or_create_cart(request.user)
        # cart_serializer = CartSerializer(cart, context={'request': request})
        return Response( status=status.HTTP_200_OK)

    def delete(self, request, item_id):
        item = self._get_user_item(request, item_id)
        if item is None:
            return Response({'detail': 'Cart item not found.'}, status=status.HTTP_404_NOT_FOUND)

        try:
            remove_item(request.user, item_id)
        except Exception as e:
            return Response({'detail': str(e)}, status=status.HTTP_400_BAD_REQUEST)

        # cart = get_or_create_cart(request.user)
        # cart_serializer = CartSerializer(cart, context={'request': request})
        return Response(status=status.HTTP_200_OK)

class CartClearView(APIView):
    permission_classes = [IsCustomerRole]

    def delete(self, request):
        cart = get_or_create_cart(request.user)
        try:
            items = CartItem.objects.filter(cart=cart)
            if not items.exists():
                return Response(
                    {"detail": "Cart is already empty."},
                    status=status.HTTP_400_BAD_REQUEST,
                )
        except Exception:
            return Response(
                {"detail": "Could not clear cart."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        with transaction.atomic():
            items.delete()

        return Response( status=status.HTTP_200_OK)