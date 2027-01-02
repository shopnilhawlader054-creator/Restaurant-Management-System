from rest_framework import status, viewsets
from rest_framework.response import Response
from .models import Payment
from apps.common.permissions import IsAdminRole
from .serializers import PaymentSerializer, PaymentStatusSerializer
from .services import update_payment_status


class PaymentViewSet(viewsets.ModelViewSet):
    queryset = Payment.objects.select_related("order", "order__customer").order_by("-id")
    permission_classes = [IsAdminRole]
    http_method_names = ["get", "patch", "head", "options"]

    def get_serializer_class(self):
        if self.action == "partial_update":
            return PaymentStatusSerializer
        return PaymentSerializer

    def create(self, request, *args, **kwargs):
        return Response(status=status.HTTP_405_METHOD_NOT_ALLOWED)

    def update(self, request, *args, **kwargs):
        return Response(status=status.HTTP_405_METHOD_NOT_ALLOWED)

    def destroy(self, request, *args, **kwargs):
        return Response(status=status.HTTP_405_METHOD_NOT_ALLOWED)

    def partial_update(self, request, *args, **kwargs):
        payment = self.get_object()
        serializer = PaymentStatusSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        updated_payment = update_payment_status(
            payment=payment,
            status=serializer.validated_data["status"],
        )
        return Response(PaymentSerializer(updated_payment).data)