"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { Utensils, Sparkles, Clock, MessageCircle, Flame, Leaf } from "lucide-react";
import { createDiningInquiryWhatsAppUrl } from "@/utils/whatsapp";

export default function DiningSection() {
  const { config } = useDemoHotel();
  const { dining, hotel } = config;

  const [activeCategory, setActiveCategory] = useState<string>("all");

  if (!dining || !dining.signatureDishes || dining.signatureDishes.length === 0) {
    return null;
  }

  const categories = ["all", "Breakfast", "Mains", "Beverages", "Desserts"];

  const filteredDishes =
    activeCategory === "all"
      ? dining.signatureDishes
      : dining.signatureDishes.filter((d) => d.category === activeCategory);

  const handleOrderOrReserve = (dishName?: string) => {
    const url = createDiningInquiryWhatsAppUrl(
      {
        restaurantName: dining.restaurantName,
        dishName: dishName,
        timeSlot: "Dinner (8:00 PM)",
        guestCount: "2-4 Guests",
      },
      config
    );
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="dining" className="py-24 bg-slate-950 text-white relative overflow-hidden border-t border-slate-800">
      {/* Background Accent Glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Utensils className="w-4 h-4" />
            <span>Gourmet Culinary Experience</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            {dining.restaurantName}
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            {dining.tagline}
          </p>

          <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/30">
            <Clock className="w-3.5 h-3.5" />
            <span>Open: {dining.timing}</span>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? "bg-amber-400 text-slate-950 shadow-goldGlow"
                  : "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800"
              }`}
            >
              {cat === "all" ? "All Specialties" : cat}
            </button>
          ))}
        </div>

        {/* Signature Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredDishes.map((dish) => (
            <div
              key={dish.id}
              className="group bg-slate-900/90 border border-slate-800 hover:border-amber-500/40 rounded-2xl overflow-hidden shadow-xl hover:shadow-luxury transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 300px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />

                {/* Chef Special Badge */}
                {dish.isChefSpecial && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950 uppercase tracking-wider flex items-center gap-1 shadow-md">
                    <Flame className="w-3 h-3 fill-slate-950" />
                    Chef&apos;s Special
                  </span>
                )}

                {/* Veg / Non-Veg Indicator */}
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-950/80 backdrop-blur-sm flex items-center gap-1 border border-slate-700">
                  {dish.isVegetarian ? (
                    <>
                      <Leaf className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-300">Pure Veg</span>
                    </>
                  ) : (
                    <span className="text-red-400">Non-Veg</span>
                  )}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h4 className="font-serif text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                    {dish.name}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {dish.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xl font-extrabold text-amber-400">
                    ₹{dish.price}
                  </span>

                  <button
                    onClick={() => handleOrderOrReserve(dish.name)}
                    className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-all shadow-sm"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-slate-950/20" />
                    <span>Order / Reserve</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Callout */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-slate-800 text-center sm:flex sm:items-center sm:justify-between">
          <div className="text-left mb-4 sm:mb-0">
            <h3 className="font-serif text-xl font-bold text-white">
              Planning a Special Dinner or Rooftop High-Tea?
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Direct table bookings receive priority candle-light seating & complimentary welcome mocktails.
            </p>
          </div>

          <button
            onClick={() => handleOrderOrReserve()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-all shadow-goldGlow shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-slate-950/20" />
            <span>Reserve Table on WhatsApp</span>
          </button>
        </div>
      </div>
    </section>
  );
}
