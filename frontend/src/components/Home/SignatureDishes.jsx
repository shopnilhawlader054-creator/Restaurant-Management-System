// src/components/home/SignatureDishes.jsx
import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "../common/Reveal";
import SignatureDishCard from "./SignatureDishCard";

export default function SignatureDishes({ foods = [], onNavigate }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
      <Reveal duration={400} className="text-center">
        <div className="inline-flex items-center gap-3">
          <span className="h-[1px] w-10 bg-[#D4A843]" />
          <span className="text-[#D4A843]">✦</span>
          <h2
            className="text-3xl font-bold text-[#2A0808] sm:text-4xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Our Signature Dishes
          </h2>
          <span className="text-[#D4A843]">✦</span>
          <span className="h-[1px] w-10 bg-[#D4A843]" />
        </div>
        <p className="mt-2 text-sm text-[#6B4E46]">
          A handpicked selection of our most-loved Mughlai classics.
        </p>
      </Reveal>

      <div className="relative mt-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {foods.map((food, index) => (
            <Reveal
              key={food.id}
              duration={400}
              delay={index * 100}
              className="h-full"
            >
              <SignatureDishCard food={food} onNavigate={onNavigate} />
            </Reveal>
          ))}
        </div>

        <button
          onClick={() => onNavigate("/menu")}
          aria-label="Previous dishes"
          className="absolute -left-4 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#2A0808] text-[#FAF3E8] shadow-lg transition hover:bg-[#561412] xl:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          onClick={() => onNavigate("/menu")}
          aria-label="Next dishes"
          className="absolute -right-4 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#2A0808] text-[#FAF3E8] shadow-lg transition hover:bg-[#561412] xl:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}