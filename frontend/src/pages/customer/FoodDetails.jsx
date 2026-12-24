// src/pages/customer/CustomerFoodDetails.jsx
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Utensils } from "lucide-react";

import Breadcrumb from "../../components/common/Breadcrumb";
import BackButton from "../../components/common/BackButton";
import EmptyState from "../../components/common/EmptyState";
import LoadingState from "../../components/common/LoadingState";
import ErrorBanner from "../../components/common/ErrorBanner";
import CartActionBar from "../../components/common/CartActionBar";
import MenuToast from "../../components/menu/MenuToast";
import FoodImage from "../../components/common/food-details/FoodImage";
import AvailabilityBadge from "../../components/common/food-details/AvailabilityBadge";
import FoodInfo from "../../components/common/food-details/FoodInfo";
import DeliveryNote from "../../components/common/food-details/DeliveryNote";
import Reveal from "../../components/common/Reveal";

import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { cartOperation } from "../../Helpers/cartOparation";

export default function CustomerFoodDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const { foods, auth } = useAuth();
  const { fetchCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [actionError, setActionError] = useState("");

  // Find product by URL id
  const food = foods.data?.find((f) => String(f.id) === String(id));

  const handleAddToCart = async (targetFood, qty) => {
    // Guest check
    if (!auth?.access) {
      navigate("/login");
      return;
    }

    if (!targetFood.is_available) return;

    setAdding(true);
    setActionError("");
    try {
      await cartOperation({
        action: "add",
        data: { food_id: targetFood.id, quantity: qty },
      });
      await fetchCart();
      setToastMessage(`Added ${qty} × ${targetFood.name} to your cart`);
      setTimeout(() => setToastMessage(""), 3000);
      setQuantity(1);
    } catch (err) {
      setActionError(err?.message || "Failed to add to cart.");
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF3E8]">
      <MenuToast message={toastMessage} />

      <main className="mx-auto max-w-7xl px-5 py-8 lg:px-8 lg:py-12">
        {/* Loading */}
        {foods.loading ? (
          <LoadingState message="Loading dish..." />
        ) : foods.error ? (
          <ErrorBanner message={foods.error} />
        ) : !food ? (
          <EmptyState
            icon={Utensils}
            message="Food not found. It may have been removed."
            actionLabel="Back to Menu"
            onAction={() => navigate("/menu")}
          />
        ) : (
          <>
            <Breadcrumb foodName={food.name} onNavigate={navigate} />
            <BackButton onNavigate={navigate} />

            {actionError && (
              <ErrorBanner message={actionError} className="mb-5" />
            )}

            <section className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">
              <Reveal delay={0}>
              {/* Left: Image */}
              <FoodImage
                image={food.image}
                isAvailable={food.is_available}
              />
              </Reveal>

              {/* Right: Info */}
              <div>
                <AvailabilityBadge isAvailable={food.is_available} />
                <FoodInfo food={food} />

                <div className="mt-8">
                  <Reveal delay={100}>
                  <CartActionBar
                    quantity={quantity}
                    disabled={!food.is_available}
                    adding={adding}
                    onQuantityChange={setQuantity}
                    onAddToCart={(qty) => handleAddToCart(food, qty)}
                  />
                  </Reveal>
                </div>

                <DeliveryNote />
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}