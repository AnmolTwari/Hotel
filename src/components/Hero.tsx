"use client";

import React from "react";
import Image from "next/image";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { Star, ShieldCheck, Zap, MessageCircle, Calendar, Sparkles } from "lucide-react";

export default function Hero() {
  const { config, openWhatsAppSimulator } = useDemoHotel();
  const { hotel, banquet } = config;

  const heroImage = hotel.heroImages?.[0] || "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80";

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-32 sm:pb-36 lg:pb-40 overflow-hidden bg-slate-950">
      {/* Background Image with Dark Vignette and Emerald Glow */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage}
          alt={hotel.name}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30 brightness-90 scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.25),rgba(255,255,255,0))]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Google Review Trust Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-gold-500/40 shadow-goldGlow mb-6 backdrop-blur-md animate-fade-in">
          <div className="flex items-center text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="text-xs sm:text-sm font-semibold text-slate-200">
            <span className="text-amber-400 font-bold">{hotel.googleRating} ★</span> on Google
          </span>
          <span className="text-slate-500 text-xs hidden sm:inline">•</span>
          <span className="text-xs text-emerald-400 font-medium hidden sm:inline">
            {hotel.totalReviews}
          </span>
        </div>

        {/* High-Impact Main Headline */}
        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-4">
          Direct Boutique Luxury in{" "}
          <span className="gold-gradient-text block sm:inline">{hotel.city}</span>
        </h1>

        {/* Property Tagline & Value Proposition */}
        <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed mb-8">
          Skip 25% third-party OTA commissions. Reserve directly on WhatsApp with the hotel front
          desk for the <span className="text-emerald-400 font-semibold">lowest guaranteed rates</span>, instant room vouchers, and VIP early check-in.
        </p>

        {/* Hero Quick Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mb-10">
          <a
            href="#booking-widget"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-base font-bold text-slate-950 bg-gradient-to-r from-emerald-400 via-emerald-300 to-emerald-400 hover:from-emerald-300 hover:to-emerald-200 shadow-emeraldGlow transition-all duration-200 transform hover:-translate-y-0.5"
          >
            <Calendar className="w-5 h-5 text-slate-950" />
            <span>Check Rates & Book Room</span>
          </a>

          <a
            href="#banquet"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-base font-semibold text-white bg-slate-900/90 hover:bg-slate-800 border border-emerald-500/30 hover:border-emerald-400 transition-all duration-200 backdrop-blur-sm"
          >
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span>Banquet & Marriage Lawn ({banquet.capacity})</span>
          </a>
        </div>

        {/* Trust Points Mini-Bar */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-2xl mx-auto pt-2 border-t border-slate-800/80 text-slate-400 text-xs sm:text-sm">
          <div className="flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>0% Commission</span>
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <Zap className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Instant Voucher</span>
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>24/7 Desk Chat</span>
          </div>
        </div>
      </div>
    </section>
  );
}
