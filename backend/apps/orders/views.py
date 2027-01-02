from django.http import HttpResponse, response
from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import action
from rest_framework.exceptions import ValidationError

from .models import Order
from .pdf import render_invoice_pdf
from apps.payments.models import Payment
from .serializers import (
    OrderListSerializer,
    OrderDetailSerializer,
    PlaceOrderSerializer,
    OrderStatusSerializer,
    PaymentSerializer,
    PaymentStatusSerializer,
    BillSerializer,
)
from .services import place_order, update_status, update_payment_status, build_bill
from apps.common.permissions import IsAdminRole, IsCustomerRole

class OrderViewSet(viewsets.ModelViewSet):
    """
    POST   /api/orders/              -> Place order (customer only)
    GET    /api/orders/              -> Order list
    GET    /api/orders/<id>/         -> Order details
    PATCH  /api/orders/<id>/status/  -> Status update (admin only)
    GET    /api/orders/<id>/bill/    -> Bill (owner or admin)
    POST   /api/orders/<id>/cancel/  -> Cancel order (PENDING only)
    """

    def get_queryset(self):
        user = self.request.user
        qs = Order.objects.all().select_related('customer').prefetch_related('items__food', 'payment')
        if user.role == 'ADMIN':
            return qs
        return qs.filter(customer=user)   # Other user's ID -> 404

    def get_serializer_class(self):
        if self.action == 'list':
            return OrderDetailSerializer
        if self.action == 'create':
            return PlaceOrderSerializer
        if self.action == 'retrieve':
            return OrderDetailSerializer
        if self.action == 'partial_update':
            return OrderStatusSerializer
        return OrderDetailSerializer

    def get_permissions(self):
        if self.action == 'create':
            return [IsCustomerRole()]
        if self.action in ['list', 'retrieve']:
            return [IsAuthenticated()]
        if self.action == 'partial_update':
            return [IsAdminRole()]
        return [IsAuthenticated()]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        

        try:
            order = place_order(
                user=request.user,
                order_data=serializer.validated_data,
            )
        except ValidationError as exc:
            raise exc

        out_serializer = OrderDetailSerializer(order)
        return Response(out_serializer.data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=['get'], url_path='bill')
    def bill(self, request, pk=None):
        order = self.get_object()   # Same queryset -> owner or admin
        bill_data = build_bill(order)
      
        return Response(BillSerializer(bill_data).data)

    @action(detail=True, methods=['get'], url_path='bill-pdf')
    def bill_pdf(self, request, pk=None):
      order = self.get_object()
      bill_data = build_bill(order)
    #   bill_data["summary"] = {
    #          "grand_total": order.total_amount,  # তোমার মডেলের মোট টাকার ফিল্ডের নাম
    #            }
    #   bill_data["invoice_number"] = f"INV-{order.id}"
      pdf_bytes = render_invoice_pdf(bill_data)  # WeasyPrint / ReportLab / etc.
      response = HttpResponse(pdf_bytes, content_type='application/pdf')
      response['Content-Disposition'] = f'attachment; filename="invoice-{order.id}.pdf"'
      return response

    @action(detail=True, methods=['post'], url_path='cancel')
    def cancel(self, request, pk=None):
        order = self.get_object()
        if order.status != 'PENDING':
            return Response(
                {'detail': 'Only PENDING orders can be cancelled.'},
                status=status.HTTP_400_BAD_REQUEST,
            )
        order.status = 'CANCELLED'
        order.save(update_fields=['status'])
        return Response(OrderDetailSerializer(order).data, status=status.HTTP_200_OK)

class PaymentViewSet(viewsets.ModelViewSet):
    """
    GET     /api/payments/              -> Payment list (admin only)
    PATCH   /api/payments/<id>/         -> Payment status update (admin only)
    """
    queryset = Payment.objects.select_related('order__customer').all()
    serializer_class = PaymentSerializer
    permission_classes = [IsAdminRole()]

    def partial_update(self, request, pk=None):
        try:
            payment = Payment.objects.get(pk=pk)
        except Payment.DoesNotExist:
            return Response({'detail': 'Not found'}, status=status.HTTP_404_NOT_FOUND)

        serializer = PaymentStatusSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        update_payment_status(payment, serializer.validated_data['status'])
        return Response(PaymentSerializer(payment).data)
