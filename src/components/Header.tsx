"use client";

import React, { useState, useEffect } from "react";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { Phone, MessageCircle, Menu, X, Sparkles, MapPin, SlidersHorizontal } from "lucide-react";
import { createDirectFrontDeskWhatsAppUrl } from "@/utils/whatsapp";

export default function Header() {
  const { config, openWhatsAppSimulator, setIsPitchDeckOpen } = useDemoHotel();
  const { hotel } = config;
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Rooms & Rates", href: "#rooms" },
    { name: "Direct Perks", href: "#perks" },
    { name: "Banquets & Lawn", href: "#banquet" },
    { name: "Dining & Rooftop", href: "#dining" },
    { name: "Commission ROI", href: "#roi-calculator" },
    { name: "Amenities", href: "#amenities" },
    { name: "Location", href: "#transit" },
    { name: "Reviews", href: "#reviews" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-950/95 backdrop-blur-md shadow-lg border-b border-emerald-900/30 py-2.5"
          : "bg-gradient-to-b from-slate-950/95 via-slate-950/80 to-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo & City */}
          <a href="#" className="flex flex-col group shrink-0">
            <span className="font-serif text-lg sm:text-2xl font-bold tracking-wide text-white group-hover:text-emerald-400 transition-colors whitespace-nowrap">
              {hotel.shortName}
            </span>
            <span className="text-[11px] sm:text-xs text-emerald-400/90 flex items-center gap-1 font-medium tracking-wider uppercase whitespace-nowrap">
              <MapPin className="w-3 h-3 text-emerald-400 shrink-0" />
              {hotel.city} • Direct Booking Official
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-3.5 2xl:gap-5 shrink-0">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-semibold text-slate-300 hover:text-emerald-300 transition-colors py-1 whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            {/* Extended Direct Call Card */}
            <a
              href={`tel:${hotel.phoneRaw}`}
              className="group flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-850 border border-slate-800 hover:border-emerald-500/50 shadow-md transition-all duration-200 whitespace-nowrap shrink-0"
              title={`Call Hotel Front Desk: ${hotel.phone}`}
            >
              <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all duration-200 shrink-0">
                <Phone className="w-3.5 h-3.5" />
              </div>
              <div className="flex flex-col text-left leading-none">
                <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1 mb-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Front Desk
                </span>
                <span className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors tracking-tight whitespace-nowrap">
                  {hotel.phone}
                </span>
              </div>
            </a>

            {/* Direct WhatsApp CTA Button */}
            <a
              href={createDirectFrontDeskWhatsAppUrl(undefined, config)}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 via-emerald-300 to-emerald-400 hover:from-emerald-300 hover:to-emerald-200 shadow-emeraldGlow transition-all duration-200 group transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-700 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-900"></span>
              </span>
              <MessageCircle className="w-4 h-4 text-slate-950 fill-slate-950/20 shrink-0" />
              <span className="whitespace-nowrap">Direct WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu & Quick Phone */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href={`tel:${hotel.phoneRaw}`}
              aria-label="Call Front Desk"
              className="p-2 rounded-lg bg-slate-800 text-emerald-400 border border-slate-700"
            >
              <Phone className="w-4 h-4" />
            </a>

            <a
              href={createDirectFrontDeskWhatsAppUrl(undefined, config)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Direct WhatsApp Booking"
              className="p-2 rounded-lg bg-emerald-500 text-slate-950 font-bold"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950/20" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 hover:text-white"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-slate-950/98 border-b border-emerald-900/40 px-4 pt-3 pb-6 space-y-3 mt-2 shadow-2xl">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              {hotel.frontDeskStatus}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md text-xs font-medium text-slate-200 bg-slate-900 hover:bg-slate-800 hover:text-emerald-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <a
              href={createDirectFrontDeskWhatsAppUrl(undefined, config)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-all shadow-md"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950/20" />
              Chat on WhatsApp for Direct Rate
            </a>

            <a
              href={`tel:${hotel.phoneRaw}`}
              className="w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-700 hover:border-emerald-500/50"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider">24/7 Front Desk</span>
                  <span className="text-xs font-bold text-white">{hotel.phone}</span>
                </div>
              </div>
              <span className="text-xs text-emerald-400 font-medium">Tap to Call</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
