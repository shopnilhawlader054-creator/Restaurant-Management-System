
import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  Star,
  Plus,
  Minus,
  Heart,
  Clock,
  Flame,
  ChefHat,
  Check,
  Truck,
  ShieldCheck,
  Utensils,
  Leaf,
  Share2,
} from "lucide-react";

const FOOD = {
  id: 1,
  name: "Royal Chicken Biryani",
  category: "Biryani",
  price: 12.99,
  oldPrice: 15.99,
  rating: 4.9,
  reviews: 128,
  description:
    "Experience the royal taste of authentic Mughlai Chicken Biryani. Prepared with premium basmati rice, tender chicken, aromatic spices, and our chef's special secret recipe. Every bite brings you the rich flavors of traditional royal cuisine.",
  ingredients: [
    "Premium Basmati Rice",
    "Fresh Chicken",
    "Saffron & Aromatic Spices",
    "Fresh Herbs",
    "Special Mughlai Masala",
  ],
  preparationTime: "25-30 min",
  spiceLevel: "Medium",
  serving: "1 Person",
  images: [
    "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=1000",
    "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=1000",
    "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=1000",
  ],
};

const RELATED_FOODS = [
  {
    id: 2,
    name: "Mughlai Chicken",
    category: "Curries",
    price: 10.99,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500",
  },
  {
    id: 3,
    name: "Royal Seekh Kebab",
    category: "Kebabs",
    price: 8.49,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500",
  },
  {
    id: 4,
    name: "Chicken Tikka",
    category: "Grilled",
    price: 9.99,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=500",
  },
];

export default function FoodDetails({
  food = FOOD,
  onNavigate = (path) => console.log("Navigate:", path),
  onAddToCart = (item) => console.log("Add to cart:", item),
}) {
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [added, setAdded] = useState(false);

  const [activeTab, setActiveTab] = useState("description");

  const images = food.images || FOOD.images;

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleAddToCart = () => {
    onAddToCart({
      id: food.id,
      name: food.name,
      price: food.price,
      image: images[0],
      quantity,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const relatedFoods = RELATED_FOODS.filter(
    (item) => item.id !== food.id
  );

  return (
    <div className="min-h-screen bg-[#FAF3E8] font-['Plus_Jakarta_Sans',sans-serif]">

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#230606]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

          <button onClick={() => onNavigate("/")}>
            <h1 className="font-['Playfair_Display',serif] text-2xl font-bold text-[#E5B84B]">
              The Mughlai Room
            </h1>
            <p className="text-[9px] tracking-[4px] text-[#FAF3E8]/70">
              AUTHENTIC TASTE
            </p>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate("/cart")}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#E5B84B]/30 text-[#E5B84B] transition hover:bg-[#E5B84B] hover:text-[#230606]"
            >
              <ShoppingBag size={19} />
            </button>

            <button
              onClick={() => onNavigate("/menu")}
              className="hidden rounded-full bg-[#E5B84B] px-5 py-2.5 text-sm font-bold text-[#230606] transition hover:bg-[#D4A843] sm:block"
            >
              Explore Menu
            </button>
          </div>

        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-5 py-8 lg:px-8 lg:py-12">

        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center gap-3 text-sm">
          <button
            onClick={() => onNavigate("/")}
            className="text-[#8C7166] transition hover:text-[#6E1916]"
          >
            Home
          </button>

          <span className="text-[#C7B49E]">/</span>

          <button
            onClick={() => onNavigate("/menu")}
            className="text-[#8C7166] transition hover:text-[#6E1916]"
          >
            Menu
          </button>

          <span className="text-[#C7B49E]">/</span>

          <span className="font-semibold text-[#6E1916]">
            {food.name}
          </span>
        </div>

        {/* Back Button */}
        <button
          onClick={() => onNavigate("/menu")}
          className="mb-7 flex items-center gap-2 text-sm font-semibold text-[#6E1916] transition hover:text-[#B88625]"
        >
          <ArrowLeft size={17} />
          Back to Menu
        </button>

        {/* Product Details */}
        <section className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">

          {/* Image Gallery */}
          <div>

            {/* Main Image */}
            <div className="group relative overflow-hidden rounded-[28px] border border-[#E6D5BC] bg-white shadow-sm">

              <img
                src={images[activeImage]}
                alt={food.name}
                className="h-[350px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[480px]"
              />

              {/* Discount */}
              {food.oldPrice && (
                <span className="absolute left-5 top-5 rounded-full bg-[#6E1916] px-4 py-2 text-xs font-bold text-white">
                  SPECIAL OFFER
                </span>
              )}

              {/* Favorite */}
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg transition hover:scale-110"
              >
                <Heart
                  size={20}
                  className={
                    isFavorite
                      ? "fill-[#8B251B] text-[#8B251B]"
                      : "text-[#6E1916]"
                  }
                />
              </button>

              {/* Image Counter */}
              <div className="absolute bottom-5 right-5 rounded-full bg-[#230606]/80 px-4 py-2 text-xs font-semibold text-white">
                {activeImage + 1} / {images.length}
              </div>

            </div>

            {/* Thumbnails */}
            <div className="mt-4 grid grid-cols-3 gap-4">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={`overflow-hidden rounded-2xl border-2 transition ${
                    activeImage === index
                      ? "border-[#B88625] shadow-md"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${food.name} ${index + 1}`}
                    className="h-24 w-full object-cover sm:h-28"
                  />
                </button>
              ))}
            </div>

          </div>

          {/* Product Information */}
          <div className="lg:pt-3">

            {/* Category */}
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F2E5CE] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#8B251B]">
              <ChefHat size={15} />
              {food.category}
            </span>

            {/* Name */}
            <h2 className="mt-5 font-['Playfair_Display',serif] text-4xl font-bold leading-tight text-[#230606] sm:text-5xl">
              {food.name}
            </h2>

            {/* Rating */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={17}
                    className="fill-[#D4A843] text-[#D4A843]"
                  />
                ))}
              </div>

              <span className="text-sm font-bold text-[#3B0D0C]">
                {food.rating}
              </span>

              <span className="text-sm text-[#9B8276]">
                ({food.reviews} Reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <span className="font-['Playfair_Display',serif] text-4xl font-bold text-[#6E1916]">
                ${Number(food.price).toFixed(2)}
              </span>

              {food.oldPrice && (
                <>
                  <span className="text-xl text-[#A99A8A] line-through">
                    ${Number(food.oldPrice).toFixed(2)}
                  </span>

                  <span className="rounded-full bg-[#F5E5D7] px-3 py-1 text-xs font-bold text-[#8B251B]">
                    Special Price
                  </span>
                </>
              )}
            </div>

            <div className="my-7 border-t border-[#E6D5BC]" />

            {/* Description */}
            <p className="text-sm leading-8 text-[#806A5F]">
              {food.description}
            </p>

            {/* Food Information */}
            <div className="mt-7 grid grid-cols-3 gap-3">

              <div className="rounded-2xl border border-[#E6D5BC] bg-white p-4 text-center">
                <Clock size={21} className="mx-auto text-[#B88625]" />
                <p className="mt-3 text-xs font-bold text-[#3B0D0C]">
                  {food.preparationTime || "25-30 min"}
                </p>
                <p className="mt-1 text-[10px] text-[#9B8276]">
                  Prep Time
                </p>
              </div>

              <div className="rounded-2xl border border-[#E6D5BC] bg-white p-4 text-center">
                <Flame size={21} className="mx-auto text-[#B88625]" />
                <p className="mt-3 text-xs font-bold text-[#3B0D0C]">
                  {food.spiceLevel || "Medium"}
                </p>
                <p className="mt-1 text-[10px] text-[#9B8276]">
                  Spice Level
                </p>
              </div>

              <div className="rounded-2xl border border-[#E6D5BC] bg-white p-4 text-center">
                <Utensils size={21} className="mx-auto text-[#B88625]" />
                <p className="mt-3 text-xs font-bold text-[#3B0D0C]">
                  {food.serving || "1 Person"}
                </p>
                <p className="mt-1 text-[10px] text-[#9B8276]">
                  Serving
                </p>
              </div>

            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-8 rounded-3xl border border-[#E6D5BC] bg-white p-5 sm:p-6">

              <div className="flex flex-wrap items-center justify-between gap-4">

                <div>
                  <p className="text-sm font-bold text-[#3B0D0C]">
                    Select Quantity
                  </p>
                  <p className="mt-1 text-xs text-[#9B8276]">
                    Choose how many you want.
                  </p>
                </div>

                <div className="flex items-center gap-4 rounded-xl border border-[#E6D5BC] px-3 py-2">
                  <button
                    type="button"
                    onClick={decreaseQuantity}
                    disabled={quantity <= 1}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5EAD7] text-[#6E1916] transition hover:bg-[#E5B84B] disabled:opacity-40"
                  >
                    <Minus size={16} />
                  </button>

                  <span className="min-w-6 text-center font-bold text-[#230606]">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={increaseQuantity}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5EAD7] text-[#6E1916] transition hover:bg-[#E5B84B]"
                  >
                    <Plus size={16} />
                  </button>
                </div>

              </div>

              {/* Add Button */}
              <button
                onClick={handleAddToCart}
                className={`mt-6 flex w-full items-center justify-center gap-3 rounded-xl px-5 py-4 text-sm font-bold text-white shadow-lg transition ${
                  added
                    ? "bg-emerald-700"
                    : "bg-[#6E1916] shadow-[#6E1916]/15 hover:bg-[#4E1210]"
                }`}
              >
                {added ? (
                  <>
                    <Check size={19} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag size={19} />
                    Add to Cart — ${(food.price * quantity).toFixed(2)}
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

            </div>

            {/* Delivery Note */}
            <div className="mt-5 flex items-start gap-3 rounded-2xl bg-[#F5EAD7] p-4">
              <Truck size={20} className="mt-1 shrink-0 text-[#B88625]" />

              <div>
                <p className="text-sm font-bold text-[#3B0D0C]">
                  Fresh Delivery Guaranteed
                </p>
                <p className="mt-1 text-xs leading-6 text-[#8C7166]">
                  Freshly prepared and carefully packed before delivery.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Ingredients & Description */}
        <section className="mt-16 rounded-3xl border border-[#E6D5BC] bg-white p-6 shadow-sm sm:p-9">

          <div className="flex flex-wrap gap-8 border-b border-[#E6D5BC]">

            <button
              onClick={() => setActiveTab("description")}
              className={`pb-4 text-sm font-bold transition ${
                activeTab === "description"
                  ? "border-b-2 border-[#B88625] text-[#6E1916]"
                  : "text-[#A99A8A] hover:text-[#6E1916]"
              }`}
            >
              Description
            </button>

            <button
              onClick={() => setActiveTab("ingredients")}
              className={`pb-4 text-sm font-bold transition ${
                activeTab === "ingredients"
                  ? "border-b-2 border-[#B88625] text-[#6E1916]"
                  : "text-[#A99A8A] hover:text-[#6E1916]"
              }`}
            >
              Ingredients
            </button>

          </div>

          {activeTab === "description" && (
            <div className="pt-7">
              <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-[#230606]">
                A Royal Culinary Experience
              </h3>

              <p className="mt-4 max-w-4xl text-sm leading-8 text-[#806A5F]">
                {food.description}
              </p>
            </div>
          )}

          {activeTab === "ingredients" && (
            <div className="pt-7">
              <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-[#230606]">
                What's Inside
              </h3>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {(food.ingredients || FOOD.ingredients).map(
                  (ingredient, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5EAD7] text-[#B88625]">
                        <Leaf size={16} />
                      </div>

                      <span className="text-sm font-medium text-[#5B4038]">
                        {ingredient}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          )}

        </section>

        {/* Related Foods */}
        <section className="mt-20">

          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[3px] text-[#B88625]">
                You May Also Like
              </span>

              <h3 className="mt-3 font-['Playfair_Display',serif] text-3xl font-bold text-[#230606] sm:text-4xl">
                Explore More Dishes
              </h3>
            </div>

            <button
              onClick={() => onNavigate("/menu")}
              className="flex items-center gap-2 text-sm font-bold text-[#6E1916] transition hover:text-[#B88625]"
            >
              View All
              <ArrowRight size={17} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {relatedFoods.map((item) => (
              <div
                key={item.id}
                className="group overflow-hidden rounded-3xl border border-[#E6D5BC] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-56 w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-[#230606]/85 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#E5B84B]">
                    {item.category}
                  </span>

                </div>

                <div className="p-5">

                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-['Playfair_Display',serif] text-xl font-bold text-[#230606]">
                      {item.name}
                    </h4>

                    <div className="flex items-center gap-1 text-xs font-bold text-[#8C7166]">
                      <Star
                        size={14}
                        className="fill-[#D4A843] text-[#D4A843]"
                      />
                      {item.rating}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-xl font-bold text-[#6E1916]">
                      ${item.price.toFixed(2)}
                    </span>

                    <button
                      onClick={() =>
                        onNavigate(`/food/${item.id}`)
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6E1916] text-white transition hover:bg-[#E5B84B] hover:text-[#230606]"
                    >
                      <ArrowRight size={18} />
                    </button>
                  </div>

                </div>
              </div>
            ))}

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="mt-20 bg-[#230606] px-5 py-10 text-center">
        <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-[#E5B84B]">
          The Mughlai Room
        </h3>

        <p className="mt-2 text-xs tracking-wider text-[#FAF3E8]/60">
          AUTHENTIC TASTE. ROYAL EXPERIENCE.
        </p>

        <p className="mt-6 text-[11px] text-[#FAF3E8]/40">
          © {new Date().getFullYear()} The Mughlai Room. All rights reserved.
        </p>
      </footer>

    </div>
  );
}
