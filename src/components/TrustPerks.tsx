"use client";

import React from "react";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { ShieldCheck, Zap, Sparkles, CheckCircle2 } from "lucide-react";

export default function TrustPerks() {
  const { config } = useDemoHotel();
  const { directPerks } = config;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "ShieldCheck":
        return <ShieldCheck className="w-8 h-8 text-emerald-400" />;
      case "Zap":
        return <Zap className="w-8 h-8 text-amber-400" />;
      case "Sparkles":
        return <Sparkles className="w-8 h-8 text-emerald-300" />;
      default:
        return <ShieldCheck className="w-8 h-8 text-emerald-400" />;
    }
  };

  return (
    <section id="perks" className="py-20 bg-slate-900/50 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Direct Booker Privileges
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Why Book Directly on WhatsApp?
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Third-party booking portals charge up to 30% in middleman commissions. Booking direct
            with our front desk passes all those savings straight to you.
          </p>
        </div>

        {/* 3-Card Trust Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {directPerks.map((perk, idx) => (
            <div
              key={idx}
              className="relative group bg-slate-950/80 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-7 transition-all duration-300 hover:shadow-luxury hover:-translate-y-1 flex flex-col justify-between"
            >
              {/* Top Accent Gradient Line */}
              <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-emerald-500 via-amber-400 to-emerald-500 rounded-full opacity-30 group-hover:opacity-100 transition-opacity duration-300" />

              <div>
                <div className="w-14 h-14 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-md">
                  {getIcon(perk.icon)}
                </div>

                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
                  {perk.highlight}
                </span>

                <h3 className="font-serif text-xl font-bold text-white mb-3">
                  {perk.title}
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed">
                  {perk.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center text-xs font-semibold text-emerald-400 gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Guaranteed on Official WhatsApp</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
