"use client";

import React from "react";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { MapPin, Navigation, Compass, ExternalLink } from "lucide-react";

export default function TransitGrid() {
  const { config } = useDemoHotel();
  const { transit, hotel } = config;

  return (
    <section id="transit" className="py-20 bg-slate-900/60 border-t border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5" />
            Prime Central Location
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Transit & Connectivity
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Located in prime {hotel.city}, enjoy swift connectivity to major transport hubs and bustling heritage markets.
          </p>
        </div>

        {/* 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {transit.map((item) => (
            <div
              key={item.id}
              className="group bg-slate-950 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-7 transition-all duration-300 hover:shadow-card hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-emerald-400 group-hover:scale-105 transition-transform">
                    <Navigation className="w-5 h-5" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    {item.duration}
                  </span>
                </div>

                <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                  Distance: {item.distance}
                </div>

                <h3 className="font-serif text-xl font-bold text-white mb-2">
                  {item.title}
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-850 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  Cab & Auto on Demand
                </span>
                <a
                  href={hotel.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 font-semibold inline-flex items-center gap-1"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
