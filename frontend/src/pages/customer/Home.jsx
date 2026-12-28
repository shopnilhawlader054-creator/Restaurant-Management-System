// src/pages/Home.jsx
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Utensils } from "lucide-react";

import LoadingState from "../../components/common/LoadingState";
import ErrorBanner from "../../components/common/ErrorBanner";
import EmptyState from "../../components/common/EmptyState";

import HeroSection from "../../components/home/HeroSection";
import CategoryGrid from "../../components/home/CategoryGrid";
import SignatureDishes from "../../components/home/SignatureDishes";
import StorySection from "../../components/home/StorySection";
import ReviewsSection from "../../components/home/ReviewsSection";

import { useAuth } from "../../context/AuthContext";

const ALL_CATEGORY = { id: "all", name: "All Menu" };

export default function Home() {
  const navigate = useNavigate();
  const { foods, categories, auth } = useAuth();

  const [selectedCategory, setSelectedCategory] = useState("all");
  const user = auth?.user ?? null;

  const categoryList = useMemo(
    () => [ALL_CATEGORY, ...(categories.data ?? [])],
    [categories.data]
  );

  const visibleFoods = useMemo(() => {
    return (foods.data ?? []).filter((food) => {
      if (!food.is_available) return false;
      if (selectedCategory === "all") return true;
      return String(food.category) === String(selectedCategory);
    });
  }, [foods.data, selectedCategory]);

  if (foods.loading || categories.loading) {
    return (
      <div className="min-h-screen bg-[#FAF3E8]">
        <main className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <LoadingState message="Loading..." />
        </main>
      </div>
    );
  }

  if (foods.error || categories.error) {
    return (
      <div className="min-h-screen bg-[#FAF3E8]">
        <main className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <ErrorBanner message={foods.error || categories.error} />
        </main>
      </div>
    );
  }

    // foods খালি হলে EmptyState
  if (  (foods.data ?? []).length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF3E8]">
        <main className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <EmptyState
            icon={Utensils}
            message="No dishes available right now."
          />
        </main>
      </div>
    );
  }

  return (
    <div
      className="text-[#2A0808] selection:bg-[#E5B84B] selection:text-[#2A0808]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <HeroSection user={user} onNavigate={navigate} />

      <CategoryGrid
        categories={categoryList}
        selectedCategory={selectedCategory}
        onSelect={setSelectedCategory}
        onNavigate={navigate}
      />

      <SignatureDishes
        foods={visibleFoods.slice(0, 3)}
        onNavigate={navigate}
      />

      <StorySection />

      <ReviewsSection />
    </div>
  );
}