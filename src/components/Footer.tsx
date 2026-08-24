"use client";

import React from "react";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { MapPin, Phone, Mail, MessageCircle, ShieldCheck, Heart, ExternalLink } from "lucide-react";
import { createDirectFrontDeskWhatsAppUrl } from "@/utils/whatsapp";

export default function Footer() {
  const { config } = useDemoHotel();
  const { hotel, rooms, banquet } = config;

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800/80 pt-16 pb-24 md:pb-12 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-850">
          {/* Brand & Address Column */}
          <div className="space-y-4">
            <div>
              <h3 className="font-serif text-xl font-bold text-white tracking-wide">
                {hotel.name}
              </h3>
              <p className="text-xs text-emerald-400 font-medium tracking-wider uppercase mt-0.5">
                Boutique Hotel & Luxury Banquets
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              {hotel.subheadline}
            </p>

            <div className="flex items-start gap-2 text-xs text-slate-300 pt-1">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{hotel.fullAddress}</span>
            </div>
          </div>

          {/* Quick Direct Booking Channels */}
          <div className="space-y-4">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">
              Front Desk & Reservations
            </h4>

            <ul className="space-y-3 text-xs sm:text-sm">
              <li>
                <a
                  href={`tel:${hotel.phoneRaw}`}
                  className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>Call: {hotel.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={createDirectFrontDeskWhatsAppUrl(undefined, config)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp: +{hotel.whatsappNumber}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${hotel.email}`}
                  className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-emerald-400" />
                  <span>{hotel.email}</span>
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-emerald-400 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Zero OTA Middleman Fees</span>
              </span>
            </div>
          </div>

          {/* Room Categories */}
          <div className="space-y-4">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">
              Accommodations
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {rooms.map((r) => (
                <li key={r.id}>
                  <a
                    href="#rooms"
                    className="hover:text-emerald-400 transition-colors flex items-center justify-between"
                  >
                    <span>{r.name}</span>
                    <span className="text-emerald-400 font-semibold">₹{r.price}/n</span>
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-slate-900">
                <a href="#banquet" className="hover:text-amber-400 transition-colors block">
                  <span className="text-amber-400 font-semibold">
                    Grand Banquet & Marriage Lawn
                  </span>
                  <span className="text-[11px] block text-slate-400">Up to {banquet.capacity}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Location & Map Directions */}
          <div className="space-y-4">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">
              Map & Connectivity
            </h4>
            <p className="text-xs text-slate-400">
              Check-In: <strong className="text-white">{hotel.checkInTime}</strong> | Check-Out:{" "}
              <strong className="text-white">{hotel.checkOutTime}</strong>
            </p>

            <a
              href={hotel.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-700 text-slate-200 text-xs font-semibold hover:text-white transition-all"
            >
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400">
              ⚡ Instant WhatsApp responses managed directly by duty hotel manager.
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {hotel.name}. All rights reserved.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Direct Commission-Free Reservation System</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
