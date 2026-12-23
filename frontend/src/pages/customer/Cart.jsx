// src/pages/customer/Cart.jsx
// Main Cart page — state + API + layout

import React, { useState } from "react";
import { ShoppingCart } from "lucide-react";

import CartHeader from "../../components/common/carts/CartHeader";
import CartItemsSection from "../../components/common/carts/CartItemsSection";
import OrderSummary from "../../components/common/carts/OrderSummary";
import LoadingState from "../../components/common/LoadingState";
import ErrorBanner from "../../components/common/ErrorBanner";
import EmptyState from "../../components/common/EmptyState";
import { cartService } from "../../services/cartService";

import { useCart } from "../../context/CartContext";
import { cartOperation } from "../../Helpers/cartOparation";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const navigate = useNavigate();

  // =========================================================
  // useCart — cart data + helpers
  // =========================================================
  // cart = { data: { id, items, subtotal, total, ... }, loading, error }
  const { cart, fetchCart, removeCartItemFromState } = useCart();

  // =========================================================
  // Local state
  // =========================================================
  const [quantities, setQuantities] = useState({}); // { [itemId]: inputValue }
  const [updatingId, setUpdatingId] = useState(null);
  const [removingId, setRemovingId] = useState(null);
  const [actionError, setActionError] = useState("");
  const [clearcart, setClearCart] = useState({
    error: "",
    loading: false,
  });

  // =========================================================
  // Handlers
  // =========================================================

  /* ---------- Quantity input change (local only) ---------- */
  const handleQuantityChange = (itemId, value) => {
    setQuantities((prev) => ({ ...prev, [itemId]: value }));
  };

  /* ---------- Quantity blur → PATCH + fetchCart ---------- */
  const handleQuantityBlur = async (item) => {
    const raw = quantities[item.id] ?? item.quantity;
    const qty = Math.max(1, Number(raw) || 1);

    // কোনো পরিবর্তন নেই → return
    if (qty === Number(item.quantity)) {
      // local value রিসেট (server value)
      setQuantities((prev) => {
        const next = { ...prev };
        delete next[item.id];
        return next;
      });
      return;
    }

    setUpdatingId(item.id);
    setActionError("");
    try {
      await cartOperation({
        action: "update",
        itemId: item.id,
        data: { quantity: qty },
      });
      await fetchCart(); // ✅ update সফল → fetchCart
      // local value রিসেট (server থেকে নতুন value)
      setQuantities((prev) => {
        const next = { ...prev };
        delete next[item.id];
        return next;
      });
    } catch (err) {
      setActionError(err?.message || "Failed to update quantity.");
      // পুরনো value-এ রিসেট
      setQuantities((prev) => ({ ...prev, [item.id]: item.quantity }));
    } finally {
      setUpdatingId(null);
    }
  };

  /* ---------- Enter key → blur ---------- */
  const handleQuantityKeyDown = (e, item) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleQuantityBlur(item);
    }
  };

  /* ---------- Remove → DELETE + removeCartItemFromState ---------- */
  const handleRemove = async (item) => {
    setRemovingId(item.id);
    setActionError("");
    try {
      await cartOperation({
        action: "delete",
        itemId: item.id,
      });
      removeCartItemFromState(item.id); // ✅ local state থেকে সরাও
      // ❌ fetchCart() — কল করব না
    } catch (err) {
      setActionError(err?.message || "Failed to remove item.");
    } finally {
      setRemovingId(null);
    }
  };

  /* ---------- Continue shopping ---------- */
  const handleContinueShopping = () => {
    navigate("/menu");
  };

  // ========= CLEAR CART ===========
  async function clearCart() {
    try {
      setClearCart((prev) => ({ ...prev, loading: true, error: "" }));
      await cartService.clearCart();
      await fetchCart(); // ব্যাকএন্ডের সাথে sync রাখতে চাইলে
    } catch (error) {
      console.error("Failed to clear cart:", error);
      setClearCart((prev) => ({
        ...prev,
        error: error?.message || "Failed to clear cart.",
      }));
    } finally {
      setClearCart((prev) => ({ ...prev, loading: false }));
    }
  }

  // =========================================================
  // Render
  // =========================================================
  return (
    <div className="relative">
      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <CartHeader />

        {/* Loading */}
        {cart.loading && !cart.data?.items?.length ? (
          <LoadingState message="Loading cart..." />
        ) : cart.error ? (
          <ErrorBanner message={cart.error} />
        ) : (
          <>
            {actionError && (
              <ErrorBanner message={actionError} className="mb-5" />
            )}

            {clearcart.error && (
              <ErrorBanner message={clearcart.error} className="mb-5" />
            )}

            {/* Empty cart */}
            {!cart.data?.items || cart.data.items.length === 0 ? (
              <EmptyState
                icon={ShoppingCart}
                message="Your Cart is Empty. Looks like you haven't added any delicious food yet."
                actionLabel="Explore Menu"
                onAction={() => navigate("/menu")}
              />
            ) : (
              /* Cart layout */
              <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                <CartItemsSection
                  items={cart.data.items}
                  quantities={quantities}
                  onQuantityChange={handleQuantityChange}
                  onQuantityBlur={handleQuantityBlur}
                  onQuantityKeyDown={handleQuantityKeyDown}
                  onRemove={handleRemove}
                  updatingId={updatingId}
                  removingId={removingId}
                  clearCart={clearCart}
                  clearCartLoading={clearcart.loading}
                  onContinueShopping={handleContinueShopping}
                />

                <OrderSummary
                  subtotal={cart.data.subtotal}
                  total={cart.data.total}
                />
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}