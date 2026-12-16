
import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Phone,
  User,
  CreditCard,
  Wallet,
  ShieldCheck,
  ShoppingBag,
  Utensils,
  CheckCircle,
  Truck,
  Tag,
} from "lucide-react";

const INITIAL_CART = [
  {
    id: 1,
    name: "Chicken Biryani",
    price: 8.99,
    quantity: 2,
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300",
  },
  {
    id: 2,
    name: "Mughlai Chicken",
    price: 9.99,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300",
  },
  {
    id: 3,
    name: "Royal Seekh Kebab",
    price: 7.49,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=300",
  },
];

const DELIVERY_FEE = 2.0;

export default function Checkout({
  onNavigate = (path) => console.log("Navigate:", path),
  cartItems = INITIAL_CART,
  onPlaceOrder,
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    notes: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      ),
    [cartItems]
  );

  const deliveryFee = cartItems.length > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + deliveryFee;

  const updateField = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    } else if (!/^[0-9+\-\s]{10,15}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Please enter your delivery address.";
    }

    if (!formData.city.trim()) {
      newErrors.city = "Please enter your city.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (!cartItems.length) {
      alert("Your cart is empty!");
      return;
    }

    const orderData = {
      customer: formData,
      paymentMethod,
      items: cartItems,
      subtotal,
      deliveryFee,
      total,
    };

    try {
      setIsSubmitting(true);

      if (onPlaceOrder) {
        await onPlaceOrder(orderData);
      } else {
        console.log("Order Data:", orderData);
        alert("Demo order placed successfully!");
        onNavigate("/my-orders");
      }
    } catch (error) {
      console.error("Order submission failed:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#E6D5BC] bg-white px-4 py-3 text-sm text-[#230606] outline-none transition placeholder:text-[#A99A8A] focus:border-[#B88625] focus:ring-2 focus:ring-[#E5B84B]/20";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#3B0D0C]";

  return (
    <div className="min-h-screen bg-[#FAF3E8] font-['Plus_Jakarta_Sans',sans-serif]">

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#230606]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

          <button
            onClick={() => onNavigate("/")}
            className="text-left"
          >
            <h1 className="font-['Playfair_Display',serif] text-2xl font-bold tracking-wide text-[#E5B84B]">
              The Mughlai Room
            </h1>
            <p className="text-[9px] tracking-[4px] text-[#FAF3E8]/70">
              AUTHENTIC TASTE
            </p>
          </button>

          <div className="flex items-center gap-2 text-sm text-[#FAF3E8]">
            <ShieldCheck size={18} className="text-[#E5B84B]" />
            <span className="hidden sm:block">Secure Checkout</span>
          </div>

        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">

        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center gap-3 text-sm">
          <button
            onClick={() => onNavigate("/cart")}
            className="flex items-center gap-2 text-[#8C7166] transition hover:text-[#6E1916]"
          >
            <ShoppingBag size={16} />
            Cart
          </button>

          <span className="text-[#C7B49E]">/</span>

          <span className="font-semibold text-[#6E1916]">
            Checkout
          </span>
        </div>

        {/* Heading */}
        <div className="mb-10">
          <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[3px] text-[#B88625]">
            <Utensils size={15} />
            Almost There
          </span>

          <h2 className="font-['Playfair_Display',serif] text-4xl font-bold text-[#230606] sm:text-5xl">
            Complete Your Order
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-7 text-[#8C7166]">
            Just a few more details and your favorite dishes will be on
            their way to your doorstep.
          </p>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

            {/* Left Section */}
            <div className="space-y-7 lg:col-span-2">

              {/* Delivery Information */}
              <section className="rounded-3xl border border-[#E6D5BC] bg-white p-6 shadow-sm sm:p-8">

                <div className="mb-7 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8EEDB] text-[#8B251B]">
                    <MapPin size={23} />
                  </div>

                  <div>
                    <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-[#230606]">
                      Delivery Information
                    </h3>
                    <p className="mt-1 text-xs text-[#9B8276]">
                      Where should we deliver your food?
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  {/* Full Name */}
                  <div>
                    <label className={labelClass}>
                      Full Name <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <User
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B49C8C]"
                      />

                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={updateField}
                        placeholder="Enter your full name"
                        className={`${inputClass} pl-11`}
                      />
                    </div>

                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className={labelClass}>
                      Phone Number <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <Phone
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B49C8C]"
                      />

                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={updateField}
                        placeholder="01XXXXXXXXX"
                        className={`${inputClass} pl-11`}
                      />
                    </div>

                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Email Address
                      <span className="ml-2 text-xs font-normal text-[#A99A8A]">
                        (Optional)
                      </span>
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={updateField}
                      placeholder="example@email.com"
                      className={inputClass}
                    />
                  </div>

                  {/* Address */}
                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Delivery Address <span className="text-red-500">*</span>
                    </label>

                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={updateField}
                      rows="3"
                      placeholder="House no, Road no, Area, Landmark..."
                      className={`${inputClass} resize-none`}
                    />

                    {errors.address && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  {/* City */}
                  <div>
                    <label className={labelClass}>
                      City <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={updateField}
                      placeholder="Enter your city"
                      className={inputClass}
                    />

                    {errors.city && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  {/* Postal Code */}
                  <div>
                    <label className={labelClass}>
                      Postal Code
                      <span className="ml-2 text-xs font-normal text-[#A99A8A]">
                        (Optional)
                      </span>
                    </label>

                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={updateField}
                      placeholder="1200"
                      className={inputClass}
                    />
                  </div>

                </div>
              </section>

              {/* Payment Method */}
              <section className="rounded-3xl border border-[#E6D5BC] bg-white p-6 shadow-sm sm:p-8">

                <div className="mb-7 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8EEDB] text-[#8B251B]">
                    <Wallet size={23} />
                  </div>

                  <div>
                    <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-[#230606]">
                      Payment Method
                    </h3>
                    <p className="mt-1 text-xs text-[#9B8276]">
                      Choose how you want to pay.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">

                  {/* Cash on Delivery */}
                  <label
                    className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-5 transition ${
                      paymentMethod === "cod"
                        ? "border-[#B88625] bg-[#FFFBF2]"
                        : "border-[#E6D5BC] hover:border-[#D4A843]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={paymentMethod === "cod"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="h-4 w-4 accent-[#8B251B]"
                    />

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8EEDB] text-[#8B251B]">
                      <Truck size={22} />
                    </div>

                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-[#230606]">
                        Cash on Delivery
                      </h4>
                      <p className="mt-1 text-xs text-[#9B8276]">
                        Pay when your food arrives.
                      </p>
                    </div>

                    {paymentMethod === "cod" && (
                      <CheckCircle size={20} className="text-[#B88625]" />
                    )}
                  </label>

                  {/* Mobile Banking */}
                  <label
                    className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-5 transition ${
                      paymentMethod === "mobile_banking"
                        ? "border-[#B88625] bg-[#FFFBF2]"
                        : "border-[#E6D5BC] hover:border-[#D4A843]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="mobile_banking"
                      checked={paymentMethod === "mobile_banking"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="h-4 w-4 accent-[#8B251B]"
                    />

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8EEDB] text-[#8B251B]">
                      <Wallet size={22} />
                    </div>

                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-[#230606]">
                        Mobile Banking
                      </h4>
                      <p className="mt-1 text-xs text-[#9B8276]">
                        bKash / Nagad
                      </p>
                    </div>

                    {paymentMethod === "mobile_banking" && (
                      <CheckCircle size={20} className="text-[#B88625]" />
                    )}
                  </label>

                  {paymentMethod === "mobile_banking" && (
                    <div className="rounded-xl bg-[#FFF8E8] p-4 text-xs leading-6 text-[#795D37]">
                      Mobile banking payment integration is not connected
                      yet. This option is for future integration.
                    </div>
                  )}

                </div>
              </section>

              {/* Order Notes */}
              <section className="rounded-3xl border border-[#E6D5BC] bg-white p-6 shadow-sm sm:p-8">

                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8EEDB] text-[#8B251B]">
                    <Tag size={22} />
                  </div>

                  <div>
                    <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-[#230606]">
                      Order Notes
                    </h3>
                    <p className="mt-1 text-xs text-[#9B8276]">
                      Any special instructions?
                    </p>
                  </div>
                </div>

                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={updateField}
                  rows="3"
                  placeholder="e.g. Please call before delivery..."
                  className={`${inputClass} resize-none`}
                />

              </section>

            </div>

            {/* Right Section: Order Summary */}
            <aside className="lg:sticky lg:top-28">

              <div className="overflow-hidden rounded-3xl border border-[#E6D5BC] bg-white shadow-sm">

                <div className="bg-[#3B0D0C] p-6">
                  <div className="flex items-center gap-3">
                    <ShoppingBag className="text-[#E5B84B]" size={22} />

                    <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-white">
                      Order Summary
                    </h3>
                  </div>

                  <p className="mt-2 text-xs text-[#FAF3E8]/70">
                    Review your selected dishes.
                  </p>
                </div>

                <div className="p-6">

                  {/* Cart Items */}
                  <div className="space-y-5">
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-16 w-16 rounded-xl object-cover"
                        />

                        <div className="min-w-0 flex-1">
                          <h4 className="truncate text-sm font-bold text-[#3B0D0C]">
                            {item.name}
                          </h4>

                          <p className="mt-1 text-xs text-[#9B8276]">
                            Qty: {item.quantity}
                          </p>
                        </div>

                        <p className="text-sm font-bold text-[#6E1916]">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="my-6 border-t border-dashed border-[#E6D5BC]" />

                  {/* Price Details */}
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#8C7166]">Subtotal</span>
                      <span className="font-semibold text-[#3B0D0C]">
                        ${subtotal.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-[#8C7166]">Delivery Fee</span>
                      <span className="font-semibold text-[#3B0D0C]">
                        ${deliveryFee.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-[#8C7166]">Discount</span>
                      <span className="font-semibold text-[#6E1916]">
                        $0.00
                      </span>
                    </div>
                  </div>

                  <div className="my-6 border-t border-[#E6D5BC]" />

                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#230606]">
                      Total Amount
                    </span>

                    <span className="font-['Playfair_Display',serif] text-3xl font-bold text-[#6E1916]">
                      ${total.toFixed(2)}
                    </span>
                  </div>

                  {/* Place Order */}
                  <button
                    type="submit"
                    disabled={isSubmitting || cartItems.length === 0}
                    className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-[#6E1916] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-[#6E1916]/15 transition hover:bg-[#4E1210] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting ? "Placing Order..." : "Place Order"}

                    {!isSubmitting && <ArrowRight size={18} />}
                  </button>

                  <div className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-[#9B8276]">
                    <ShieldCheck size={16} className="text-[#B88625]" />
                    Your order information is secure.
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate("/cart")}
                    className="mt-5 flex w-full items-center justify-center gap-2 text-sm font-semibold text-[#8C7166] transition hover:text-[#6E1916]"
                  >
                    <ArrowLeft size={16} />
                    Back to Cart
                  </button>

                </div>
              </div>

              {/* Extra Note */}
              <div className="mt-5 rounded-2xl border border-[#E6D5BC] bg-[#F5EAD7] p-5">
                <div className="flex items-center gap-3">
                  <Utensils size={20} className="text-[#B88625]" />

                  <h4 className="font-['Playfair_Display',serif] font-bold text-[#3B0D0C]">
                    Freshly Prepared
                  </h4>
                </div>

                <p className="mt-2 text-xs leading-6 text-[#8C7166]">
                  Every dish is prepared fresh with carefully selected
                  ingredients, just for you.
                </p>
              </div>

            </aside>
          </div>
        </form>
      </main>

      {/* Footer */}
      <footer className="mt-12 bg-[#230606] px-5 py-8 text-center">
        <h3 className="font-['Playfair_Display',serif] text-xl font-bold text-[#E5B84B]">
          The Mughlai Room
        </h3>

        <p className="mt-2 text-xs text-[#FAF3E8]/60">
          Authentic taste. Royal experience.
        </p>

        <p className="mt-5 text-[11px] text-[#FAF3E8]/40">
          © {new Date().getFullYear()} The Mughlai Room. All rights reserved.
        </p>
      </footer>

    </div>
  );
}
