"use client";

import React from "react";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { MessageCircle, Phone, Smartphone } from "lucide-react";
import { createDirectFrontDeskWhatsAppUrl } from "@/utils/whatsapp";

export default function MobileStickyCTA() {
  const { config, openWhatsAppSimulator } = useDemoHotel();
  const { hotel } = config;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-slate-950/95 backdrop-blur-xl border-t border-emerald-900/40 p-2.5 shadow-2xl safe-area-bottom print:hidden">
      <div className="max-w-md mx-auto grid grid-cols-2 gap-2">
        {/* Direct Call Button */}
        <a
          href={`tel:${hotel.phoneRaw}`}
          className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-bold text-slate-200 bg-slate-900 border border-slate-700 active:bg-slate-800 transition-colors"
        >
          <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Call Desk</span>
        </a>

        {/* WhatsApp Direct Rate Button */}
        <a
          href={createDirectFrontDeskWhatsAppUrl(undefined, config)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-extrabold text-slate-950 bg-gradient-to-r from-emerald-400 via-emerald-300 to-emerald-400 active:opacity-90 shadow-md transition-all relative overflow-hidden"
        >
          <MessageCircle className="w-4 h-4 fill-slate-950/20 shrink-0" />
          <span className="truncate">Book on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
