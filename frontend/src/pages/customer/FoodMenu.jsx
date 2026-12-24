// src/pages/customer/FoodMenu.jsx
import React, { useState, useMemo } from "react";
import { Utensils } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Reveal from "../../components/common/Reveal";
import LoadingState from "../../components/common/LoadingState";
import ErrorBanner from "../../components/common/ErrorBanner";
import EmptyState from "../../components/common/EmptyState";

import MenuFilter from "../../components/menu/MenuFilters";
import MenuCategory from "../../components/menu/MenuCategoryPills";
import MenuGrid from "../../components/menu/MenuGrid";
import MenuToast from "../../components/menu/MenuToast";

import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { cartOperation } from "../../Helpers/cartOparation";

const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "rating", label: "Top rated" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

const ALL_CATEGORY = { id: "all", name: "All Menu" };

export default function FoodMenu() {
  const navigate = useNavigate();
  const { foods, categories, auth} = useAuth();
  const { fetchCart } = useCart();

  // Filter state
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("recommended");

  // Add to Cart state
  const [quantities, setQuantities] = useState({}); // { [foodId]: qty }
  const [addingId, setAddingId] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const [actionError, setActionError] = useState("");

  // Category pills
  const pills = useMemo(
    () => [ALL_CATEGORY, ...categories.data],
    [categories.data]
  );

  // visibleFoods — filter + sort
  const visibleFoods = useMemo(() => {
    const term = search.trim().toLowerCase();

    const list = foods.data.filter((food) => {
      if (selectedCategory !== "all" && food.category !== selectedCategory) {
        return false;
      }
      if (
        term &&
        !`${food.name} ${food.description || ""}`.toLowerCase().includes(term)
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
    return sorted;
  }, [foods.data, selectedCategory, search, sortBy]);

  // Quantity stepper
  const handleQuantityChange = (foodId, value) => {
    const qty = Math.max(1, Number(value) || 1);
    setQuantities((prev) => ({ ...prev, [foodId]: qty }));
  };

  // Add to Cart
  const handleAddToCart = async (food, qty) => {
    // Guest check
    if (!auth?.access) {
      navigate("/login");
      return;
    }

    if (!food.is_available) return;

    setAddingId(food.id);
    setActionError("");
    try {
      await cartOperation({
        action: "add",
        data: { food_id: food.id, quantity: qty },
      });
      await fetchCart();
      setToastMessage(`Added ${qty} × ${food.name} to your cart`);
      setTimeout(() => setToastMessage(""), 3000);
      // quantity রিসেট
      setQuantities((prev) => {
        const next = { ...prev };
        delete next[food.id];
        return next;
      });
    } catch (err) {
      setActionError(err?.message || "Failed to add to cart.");
    } finally {
      setAddingId(null);
    }
  };

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("all");
    setSortBy("recommended");
  };
function productDetails(id){
 const targeturl = `/food/${id}`
  navigate(targeturl)
}
  return (
    <div className="relative">
      {/* Toast */}
      <MenuToast message={toastMessage} />

      {/* FILTERS */}
      <section className="mx-auto max-w-7xl px-6 pt-10 lg:px-10">
        <Reveal>
          <MenuFilter
            search={search}
            onSearch={setSearch}
            sortBy={sortBy}
            onSortChange={setSortBy}
            sortOptions={SORT_OPTIONS}
          />
        </Reveal>
        <MenuCategory
          categories={pills}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </section>

      {/* GRID */}
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-8 lg:px-10">
        <p className="text-sm text-[#6B4E46]" aria-live="polite">
          {visibleFoods.length}{" "}
          {visibleFoods.length === 1 ? "dish" : "dishes"}
        </p>

        <ErrorBanner message={foods.error} className="mt-5" />
        {actionError && <ErrorBanner message={actionError} className="mt-3" />}

        {foods.loading ? (
          <LoadingState message="Loading menu..." />
        ) : visibleFoods.length === 0 ? (
          <EmptyState
            icon={Utensils}
            message="No dishes match your search. Try a different word or choose another category."
            actionLabel="Clear filters"
            onAction={resetFilters}
          />
        ) : (
          <MenuGrid
            foods={visibleFoods}
            productDetails={productDetails}
            quantities={quantities}
            onQuantityChange={handleQuantityChange}
            onAddToCart={handleAddToCart}
            addingId={addingId}
          />
        )}
      </section>
    </div>
  );
}