// src/components/admin/orders/OrderDetailsModal.jsx
import React from "react";
import Modal from "../../common/Modal";
import OrderDetailsContent from "./OrderDetailsContent";

export default function OrderDetailsModal({
  open,
  order,
  onClose,
  onStatusChange,
  onBill,
  updating = false,
  billLoading = false,
}) {
  return (
    <Modal open={open} title="Order Details" onClose={onClose}>
      {order && (
        <OrderDetailsContent
          order={order}
          onStatusChange={onStatusChange}
          onBill={onBill}
          updating={updating}
          billLoading={billLoading}
        />
      )}
    </Modal>
  );
}