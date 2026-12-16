
import React, { useMemo, useState } from "react";
import {
  ShoppingCart,
  Trash2,
  ArrowRight,
  ArrowLeft,
  Utensils,
  ShieldCheck,
  Tag,
} from "lucide-react";

// Demo cart data
const INITIAL_CART = [
  {
    id: 101,
    name: "Chicken Biryani",
    category: "Biryani",
    price: 8.99,
    quantity: 2,
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500",
  },
  {
    id: 102,
    name: "Mughlai Chicken",
    category: "Curries",
    price: 9.99,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500",
  },
  {
    id: 103,
    name: "Royal Seekh Kebab",
    category: "Kebabs",
    price: 7.49,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500",
  },
];

export default function Cart({
  onNavigate = (path) => console.log("Navigate:", path),
}) {
  const [cartItems, setCartItems] = useState(INITIAL_CART);

  const deliveryFee = cartItems.length > 0 ? 2.00 : 0;

  // Calculate subtotal
  const subtotal = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }, [cartItems]);

  const total = subtotal + deliveryFee;

  // Update quantity
  const updateQuantity = (id, value) => {
    const quantity = Math.max(1, Number(value) || 1);

    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Remove item
  const removeItem = (id) => {
    setCartItems((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <div
      className="min-h-screen bg-[#FAF3E8] text-[#2A0808]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >

      {/* ================= NAVBAR ================= */}
      <header className="bg-gradient-to-r from-[#230606] to-[#561412] text-[#FAF3E8]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">

          <button
            onClick={() => onNavigate("/")}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5B84B]/60 text-[#E5B84B]">
              <Utensils className="h-5 w-5" />
            </div>

            <div className="text-left">
              <span
                className="block text-lg font-bold"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                The Mughlai Room
              </span>

              <span className="text-[10px] uppercase tracking-[0.25em] text-[#E5B84B]">
                Restaurant
              </span>
            </div>
          </button>

          <button
            onClick={() => onNavigate("/menu")}
            className="flex items-center gap-2 text-sm font-semibold text-[#E5B84B] transition hover:text-white"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">
              Continue Shopping
            </span>
            <span className="sm:hidden">Menu</span>
          </button>

        </nav>
      </header>

      {/* ================= MAIN CONTENT ================= */}
      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-10">

        {/* Page Heading */}
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B88625]">
            <span className="h-px w-8 bg-[#D4A843]" />
            Your Selection
          </div>

          <h1
            className="text-3xl font-bold sm:text-4xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Your Shopping Cart
          </h1>

          <p className="mt-2 text-sm text-[#6B4E46]">
            Review your selected dishes before proceeding to checkout.
          </p>
        </div>

        {/* ================= EMPTY CART ================= */}
        {cartItems.length === 0 ? (

          <div className="rounded-3xl border border-[#E6D5BC] bg-white px-6 py-20 text-center shadow-sm">

            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#FAF3E8] text-[#6E1916]">
              <ShoppingCart className="h-9 w-9" />
            </div>

            <h2
              className="text-2xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Your Cart is Empty
            </h2>

            <p className="mt-2 text-sm text-[#6B4E46]">
              Looks like you haven't added any delicious food yet.
            </p>

            <button
              onClick={() => onNavigate("/menu")}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#E5B84B] px-7 py-3 font-bold text-[#2A0808] shadow-lg transition hover:bg-[#f0c75e]"
            >
              Explore Menu
              <ArrowRight className="h-4 w-4" />
            </button>

          </div>

        ) : (

          /* ================= CART LAYOUT ================= */
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">

            {/* ================= CART ITEMS ================= */}
            <section className="space-y-5 lg:col-span-8">

              {/* Section Header */}
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">
                  Cart Items

                  <span className="ml-2 text-sm font-medium text-[#8B6B5E]">
                    ({cartItems.length} items)
                  </span>
                </h2>

                <button
                  onClick={clearCart}
                  className="text-xs font-semibold text-[#A52A2A] transition hover:underline"
                >
                  Clear Cart
                </button>
              </div>

              {/* Food Item Cards */}
              {cartItems.map((item) => (

                <div
                  key={item.id}
                  className="group rounded-3xl border border-[#E6D5BC] bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5"
                >

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

                    {/* Food Image */}
                    <div className="h-36 w-full shrink-0 overflow-hidden rounded-2xl sm:h-28 sm:w-28">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Food Information */}
                    <div className="min-w-0 flex-1">

                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#B88625]">
                        {item.category}
                      </span>

                      <h3
                        className="mt-1 text-lg font-bold text-[#2A0808]"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {item.name}
                      </h3>

                      <p className="mt-1 text-sm text-[#8B6B5E]">
                        ${item.price.toFixed(2)} / item
                      </p>

                      {/* Quantity Input */}
                      <div className="mt-4 flex flex-wrap items-center gap-3">

                        <label
                          htmlFor={`quantity-${item.id}`}
                          className="text-xs font-semibold text-[#6B4E46]"
                        >
                          Quantity
                        </label>

                        <input
                          id={`quantity-${item.id}`}
                          type="number"
                          min="1"
                          step="1"
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantity(item.id, e.target.value)
                          }
                          className="h-9 w-20 rounded-lg border border-[#E6D5BC] bg-[#FAF3E8] px-3 text-center text-sm font-bold text-[#2A0808] outline-none transition focus:border-[#D4A843] focus:ring-2 focus:ring-[#E5B84B]/20"
                        />

                      </div>
                    </div>

                    {/* Price & Delete */}
                    <div className="flex items-center justify-between gap-4 border-t border-[#E6D5BC] pt-3 sm:min-w-[125px] sm:flex-col sm:items-end sm:justify-center sm:border-0 sm:pt-0">

                      {/* Item Total */}
                      <div className="text-left sm:text-right">
                        <p className="text-[10px] uppercase tracking-wider text-[#8B6B5E]">
                          Item Total
                        </p>

                        <p className="mt-1 text-xl font-extrabold text-[#561412]">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      {/* Delete Button */}
                      <button
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        title="Remove item"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-red-100 bg-red-50 text-red-500 transition duration-200 hover:border-red-300 hover:bg-red-100 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>

                    </div>

                  </div>
                </div>
              ))}

              {/* Continue Shopping */}
              <button
                onClick={() => onNavigate("/menu")}
                className="inline-flex items-center gap-2 pt-3 text-sm font-bold text-[#6E1916] transition hover:text-[#B88625]"
              >
                <ArrowLeft className="h-4 w-4" />
                Continue Shopping
              </button>

            </section>

            {/* ================= ORDER SUMMARY ================= */}
            <aside className="lg:sticky lg:top-6 lg:col-span-4">

              <div className="overflow-hidden rounded-3xl bg-[#4E1210] text-[#FAF3E8] shadow-xl">

                {/* Summary Header */}
                <div className="border-b border-[#FAF3E8]/15 px-6 py-6">

                  <h2
                    className="text-xl font-bold"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Order Summary
                  </h2>

                  <p className="mt-1 text-xs text-[#E2CEB5]">
                    Your delicious meal is almost ready!
                  </p>

                </div>

                <div className="space-y-5 p-6">

                  {/* Price Details */}
                  <div className="space-y-4">

                    <div className="flex justify-between text-sm">
                      <span className="text-[#E2CEB5]">
                        Subtotal
                      </span>

                      <span className="font-semibold">
                        ${subtotal.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-[#E2CEB5]">
                        Delivery Fee
                      </span>

                      <span className="font-semibold">
                        ${deliveryFee.toFixed(2)}
                      </span>
                    </div>

                  </div>

                  <div className="border-t border-dashed border-[#FAF3E8]/30" />

                  {/* Grand Total */}
                  <div className="flex items-center justify-between">

                    <span className="font-semibold">
                      Total Amount
                    </span>

                    <span className="text-2xl font-extrabold text-[#E5B84B]">
                      ${total.toFixed(2)}
                    </span>

                  </div>

                  {/* Checkout Button */}
                  <button
                    onClick={() => onNavigate("/checkout")}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E5B84B] px-5 py-4 text-sm font-extrabold text-[#2A0808] shadow-lg transition duration-300 hover:bg-[#f2ca63] active:scale-95"
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  {/* Security Info */}
                  <div className="flex items-center justify-center gap-2 pt-2 text-xs text-[#E2CEB5]">
                    <ShieldCheck className="h-4 w-4 text-[#E5B84B]" />
                    Secure & Easy Ordering
                  </div>

                </div>
              </div>

              {/* Promo Note */}
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#E6D5BC] bg-white p-4">

                <Tag className="h-5 w-5 shrink-0 text-[#B88625]" />

                <div>
                  <h3 className="text-xs font-bold text-[#2A0808]">
                    Freshly Prepared
                  </h3>

                  <p className="mt-1 text-[11px] leading-relaxed text-[#8B6B5E]">
                    Every dish is prepared with care using fresh ingredients.
                  </p>
                </div>

              </div>

            </aside>
          </div>
        )}
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="mt-16 bg-[#230606] px-6 py-7 text-center text-xs text-[#B69B84]">
        © {new Date().getFullYear()} The Mughlai Room. All Rights Reserved.
      </footer>

    </div>
  );
}
