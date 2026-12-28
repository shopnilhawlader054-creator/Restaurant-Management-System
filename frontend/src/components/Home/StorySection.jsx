// src/components/home/StorySection.jsx
import React from "react";
import { Crown, Sparkles, ChefHat } from "lucide-react";
import Reveal from "../common/Reveal";

export default function StorySection() {
  return (
    <section
      id="story"
      className="border-y border-[#E6D5BC] bg-[#F5EAD7]/70 py-16"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:px-10">
        {/* Image */}
        <div className="lg:col-span-4">
          <Reveal duration={600}>
            <div className="overflow-hidden rounded-3xl border-2 border-[#E5B84B]/50 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=700&q=80"
                alt="Traditional Brass Handi Biryani"
                className="h-72 w-full object-cover"
              />
            </div>
          </Reveal>
        </div>

        {/* Narrative */}
        <div className="lg:col-span-4">
          <Reveal duration={500} delay={100}>
            <h2
              className="text-3xl font-bold leading-tight text-[#2A0808]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              The Legacy of <br />
              Mughlai Cuisine
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5E433B]">
              A rich culinary tradition born in royal kitchens, known for its
              bold flavours, aromatic whole spices, saffron infusions, and
              slow-cooked perfection passed down across generations.
            </p>
          </Reveal>
        </div>

        {/* Features */}
        <div className="space-y-5 lg:col-span-4">
          <Reveal duration={500} delay={100}>
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4A843] bg-white text-[#6E1916]">
                <Crown className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#2A0808]">
                  Royal Origins
                </h3>
                <p className="mt-0.5 text-xs text-[#6B4E46]">
                  Recipes inspired by the grandeur of historic royal courts.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal duration={500} delay={200}>
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4A843] bg-white text-[#6E1916]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#2A0808]">
                  Rich &amp; Aromatic
                </h3>
                <p className="mt-0.5 text-xs text-[#6B4E46]">
                  A balanced blend of hand-ground spices and slow dum cooking.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal duration={500} delay={300}>
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4A843] bg-white text-[#6E1916]">
                <ChefHat className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#2A0808]">
                  Timeless Favourites
                </h3>
                <p className="mt-0.5 text-xs text-[#6B4E46]">
                  Iconic dishes prepared fresh to order for every guest.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}