"use client";

import React from "react";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { Star, ShieldCheck, Quote, MessageCircle } from "lucide-react";
import { createDirectFrontDeskWhatsAppUrl } from "@/utils/whatsapp";

export default function TestimonialsSection() {
  const { config } = useDemoHotel();
  const { reviews, hotel } = config;

  return (
    <section id="reviews" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            Verified Guest Experiences
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Loved by Direct Bookers
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            See how guests save money and experience VIP hospitality when reserving directly on WhatsApp.
          </p>
        </div>

        {/* Reviews 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 shadow-lg relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-slate-800/80 pointer-events-none" />

              <div>
                {/* Rating stars */}
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs text-slate-400 ml-1 font-semibold">5.0 / 5.0</span>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-sm">{rev.name}</h4>
                  <span className="text-xs text-slate-400">
                    {rev.location} • {rev.stayType}
                  </span>
                </div>

                <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Bar */}
        <div className="mt-12 text-center">
          <a
            href={createDirectFrontDeskWhatsAppUrl(undefined, config)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-all shadow-emeraldGlow"
          >
            <MessageCircle className="w-4 h-4 fill-slate-950/20" />
            <span>Chat Directly with {hotel.shortName} Front Desk on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
