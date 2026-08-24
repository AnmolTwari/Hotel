"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { Sparkles, Users, Check, MessageCircle, Calendar, Phone, Award } from "lucide-react";
import { createBanquetInquiryWhatsAppUrl } from "@/utils/whatsapp";
import BanquetModal from "./BanquetModal";
import BanquetQuoteCalculator from "./BanquetQuoteCalculator";

export default function BanquetSection() {
  const { config } = useDemoHotel();
  const { banquet, hotel } = config;
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="banquet" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Glow Orbs */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main High-Contrast Banner Box */}
        <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-2 border-amber-500/40 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden">
          {/* Top Gold Ribbon */}
          <div className="absolute top-0 right-0 transform translate-x-8 translate-y-4 rotate-45 hidden md:block">
            <div className="bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-extrabold text-xs py-1 px-10 shadow-lg tracking-wider uppercase">
              Premier Venue
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content Column (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Events • Weddings • Corporate</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {banquet.title}
              </h2>

              {/* Event Capacity Callout Tag */}
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-900 border border-emerald-500/40 text-emerald-300">
                <Users className="w-5 h-5 text-emerald-400" />
                <span className="font-bold text-base sm:text-lg text-white">
                  Capacity: {banquet.capacity}
                </span>
                <span className="text-xs text-slate-400">
                  (Hall: 200 Pax | Lawn: 400 Pax)
                </span>
              </div>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                {banquet.tagline}
              </p>

              {/* Suitable Event Badges */}
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                  Ideal For All Celebrations:
                </span>
                <div className="flex flex-wrap gap-2">
                  {banquet.eventTypes.map((type, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-800/90 text-slate-200 border border-slate-700"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              {/* 6 Key Venue Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {banquet.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-sm text-slate-300">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-emerald-400" />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  onClick={() => setModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-base font-extrabold text-slate-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 shadow-goldGlow transition-all duration-200 transform hover:-translate-y-0.5"
                >
                  <Calendar className="w-5 h-5 text-slate-950" />
                  <span>Inquire for Banquet Dates</span>
                </button>

                <a
                  href={`tel:${hotel.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl text-sm font-bold text-white bg-slate-950 hover:bg-slate-850 border border-slate-700 hover:border-slate-600 transition-all"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>Direct Call: {hotel.phone}</span>
                </a>
              </div>
            </div>

            {/* Right Visual Column (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-amber-500/30 shadow-2xl group">
                <Image
                  src={banquet.image}
                  alt={banquet.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-950/90 border border-slate-700 backdrop-blur-md">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-amber-400" />
                      Lawn + AC Hall Combo
                    </span>
                    <span className="text-emerald-400 font-semibold">Catering & Decor</span>
                  </div>
                </div>
              </div>

              {/* Mini Gallery Strip */}
              <div className="grid grid-cols-2 gap-3">
                {banquet.gallery.slice(1, 3).map((imgUrl, i) => (
                  <div
                    key={i}
                    className="relative aspect-[16/10] rounded-xl overflow-hidden border border-slate-800 group"
                  >
                    <Image
                      src={imgUrl}
                      alt={`Banquet photo ${i + 2}`}
                      fill
                      sizes="300px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Embedded Interactive Banquet Quote Builder */}
        <BanquetQuoteCalculator />
      </div>

      {/* Banquet Date Inquiry Modal */}
      <BanquetModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
