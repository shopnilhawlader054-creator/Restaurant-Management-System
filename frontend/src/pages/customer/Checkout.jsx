// src/pages/customer/Checkout.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, AwardIcon, Utensils } from "lucide-react";

import ErrorBanner from "../../components/common/ErrorBanner";
import LoadingState from "../../components/common/LoadingState";
import OrderSummary from "../../components/common/carts/OrderSummary";
import PaymentMethodSelector from "../../components/common/checkout/PaymentMethodSelector";
import UnavailableItemsModal from "../../components/common/checkout/UnavailableItemsModal";

import { useCart } from "../../context/CartContext";
import { orderOperation } from "../../Helpers/orderOperation";
import { cartOperation } from "../../Helpers/cartOparation";
import { useCheckout } from "../../context/CheckoutContext";

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, fetchCart } = useCart();
  const { fetchOrders } = useCheckout();

  const cartItems = cart.data?.items ?? [];
  const subtotal = cart.data?.subtotal ?? "0.00";
  const total = cart.data?.total ?? "0.00";
  const cartUnavailable = cart.data?.has_unavailable_items ?? [];

  const [paymentMethod, setPaymentMethod] = useState("CASH");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [unavailableItems, setUnavailableItems] = useState([]);
  const [removingId, setRemovingId] = useState(null);
  const [removeError, setRemoveError] = useState("");

  // কার্টে unavailable থাকলে Modal দেখাও
  useEffect(() => {
    if (cartUnavailable.length > 0) {
      setUnavailableItems(cartUnavailable);
      setModalOpen(true);
    }
  }, [cartUnavailable]);

  const handlePlaceOrder = async (e) => {
    e?.preventDefault?.();

    if (!cartItems?.length) return;

    setIsSubmitting(true);
    setApiError("");

    try {
      await orderOperation({
        action: "create",
        data: {
          payment_method: paymentMethod,
        },
      });

      await fetchCart();
      await fetchOrders();
      navigate("/");
    } catch (err) {
      if (err.has_unavailable_items?.length) {
        setUnavailableItems(err.has_unavailable_items);
        setModalOpen(true);
      } else {
        setApiError(err.message || "Something went wrong. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Unavailable আইটেম রিমুভ
  const handleRemoveUnavailable = async (item) => {
    if (!item?.id) return;

    setRemovingId(item.id);
    setRemoveError("");
    try {
      await cartOperation({ action: "delete", itemId: item.id });
      await fetchCart();
    } catch (err) {
      setRemoveError(err.message || "Failed to remove item.");
    } finally {
      setRemovingId(null);
    }
  };

  if (cart.loading) {
    return (
      <div className="min-h-screen bg-[#FAF3E8]">
        <LoadingState message="Loading checkout..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF3E8]">
      <main className="mx-auto max-w-5xl px-5 py-10 lg:px-8 lg:py-14">
        {/* Back */}
        <button
          type="button"
          onClick={() => navigate("/cart")}
          className="mb-7 flex items-center gap-2 text-sm font-semibold text-[#6E1916] transition hover:text-[#B88625]"
        >
          <ArrowLeft size={17} />
          Back to Cart
        </button>

        {/* Heading */}
        <div className="mb-10">
          <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[3px] text-[#B88625]">
            <Utensils size={15} />
            Almost There
          </span>
          <h1
            className="text-4xl font-bold text-[#230606] sm:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Complete Your Order
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-7 text-[#8C7166]">
            Choose your payment method to confirm the order.
          </p>
        </div>

        {apiError && <ErrorBanner message={apiError} className="mb-5" />}

        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left Column: Payment Method */}
            <div className="lg:col-span-8">
              <PaymentMethodSelector
                paymentMethod={paymentMethod}
                onChange={setPaymentMethod}
              />
            </div>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-4">
              <OrderSummary
                subtotal={subtotal}
                total={total}
                buttonLabel="Place Order"
                onButtonClick={handlePlaceOrder}
                disabled={!cartItems.length || isSubmitting}
              />
            </div>
          </div>
        </form>
      </main>

      {/* Unavailable Items Modal */}
      <UnavailableItemsModal
        open={modalOpen}
        items={unavailableItems}
        onClose={() => setModalOpen(false)}
        onGoToCart={() => {
          setModalOpen(false);
          navigate("/cart");
        }}
        onRemove={handleRemoveUnavailable}
        removingId={removingId}
      />
    </div>
  );
}