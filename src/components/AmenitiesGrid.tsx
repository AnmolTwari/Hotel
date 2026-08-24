"use client";

import React from "react";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { Wifi, Zap, Utensils, Car, ShieldCheck, Phone, CheckCircle } from "lucide-react";

export default function AmenitiesGrid() {
  const { config } = useDemoHotel();
  const { amenities } = config;

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case "Wifi":
        return <Wifi className="w-7 h-7 text-emerald-400" />;
      case "Zap":
        return <Zap className="w-7 h-7 text-amber-400" />;
      case "Utensils":
        return <Utensils className="w-7 h-7 text-emerald-300" />;
      case "Car":
        return <Car className="w-7 h-7 text-amber-300" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-7 h-7 text-emerald-400" />;
      case "Phone":
        return <Phone className="w-7 h-7 text-amber-400" />;
      default:
        return <CheckCircle className="w-7 h-7 text-emerald-400" />;
    }
  };

  return (
    <section id="amenities" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
            <CheckCircle className="w-3.5 h-3.5" />
            Comfort & Convenience
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Premium Property Amenities
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Every amenity is engineered to make your stay effortless, comfortable, and memorable.
          </p>
        </div>

        {/* 6 Clean Icon Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {amenities.map((item) => (
            <div
              key={item.id}
              className="group bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-7 transition-all duration-300 hover:shadow-luxury hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-md">
                {renderIcon(item.iconName)}
              </div>

              <h3 className="font-serif text-lg sm:text-xl font-bold text-white mb-2.5 group-hover:text-emerald-300 transition-colors">
                {item.title}
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
