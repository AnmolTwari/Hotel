"use client";

import React, { useState, useMemo } from "react";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { Sparkles, Users, Calendar, Check, Send, PartyPopper, Plus, ShieldCheck } from "lucide-react";
import { createBanquetInquiryWhatsAppUrl } from "@/utils/whatsapp";

interface MenuTier {
  id: string;
  name: string;
  pricePerPlate: number;
  badge: string;
  inclusions: string[];
}

const MENU_TIERS: MenuTier[] = [
  {
    id: "silver",
    name: "Silver Heritage Buffet",
    pricePerPlate: 899,
    badge: "Great Value",
    inclusions: [
      "2 Veg / Non-Veg Starters",
      "2 Main Curries + Dal Makhani",
      "Jeera Rice & Assorted Breads",
      "Fresh Green Salad & Raita",
      "Hot Gulab Jamun Dessert",
    ],
  },
  {
    id: "gold",
    name: "Gold Royal Banquet Spread",
    pricePerPlate: 1399,
    badge: "Most Popular",
    inclusions: [
      "4 Signature Live Starters",
      "Live Chaat / Pasta Station",
      "3 Royal Curries + Paneer Lababdar",
      "Dum Biryani & Clay Oven Breads",
      "2 Gourmet Desserts & Ice Cream",
      "Welcome Mocktails & Juices",
    ],
  },
  {
    id: "platinum",
    name: "Platinum Imperial Masterchef Feast",
    pricePerPlate: 1899,
    badge: "Ultimate Luxury",
    inclusions: [
      "6 Multi-Cuisine Starters",
      "Live Barbecue & Artisan Grills",
      "4 Chef Signature Mains + Biryani",
      "Custom Dessert Studio with Rabri",
      "Unlimited Mocktail Bar & Shakes",
      "Dedicated Butler Silver Service",
    ],
  },
];

interface AddOn {
  id: string;
  name: string;
  price: number;
  iconText: string;
}

const ADD_ONS: AddOn[] = [
  { id: "floral", name: "Royal Floral Stage & Mandap Decor", price: 45000, iconText: "🌸" },
  { id: "sound", name: "Pro DJ, Stage Lighting & Acoustics", price: 25000, iconText: "🎵" },
  { id: "bridal", name: "AC Bridal & Groom Green Rooms", price: 12000, iconText: "👰" },
  { id: "drone", name: "HD Video & Drone Coverage Team", price: 35000, iconText: "📸" },
  { id: "bar", name: "Specialty Mocktail & Coffee Lounge", price: 15000, iconText: "🍸" },
];

export default function BanquetQuoteCalculator() {
  const { config } = useDemoHotel();
  const { banquet, hotel } = config;

  const [eventType, setEventType] = useState("Wedding & Reception");
  const [guests, setGuests] = useState(180);
  const [selectedTierId, setSelectedTierId] = useState("gold");
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["floral", "sound"]);
  const [eventDate, setEventDate] = useState("");

  const selectedTier = useMemo(() => {
    return MENU_TIERS.find((t) => t.id === selectedTierId) || MENU_TIERS[1];
  }, [selectedTierId]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Math Calculations
  const cateringTotal = guests * selectedTier.pricePerPlate;
  const addonsTotal = useMemo(() => {
    return selectedAddons.reduce((sum, id) => {
      const addon = ADD_ONS.find((a) => a.id === id);
      return sum + (addon?.price || 0);
    }, 0);
  }, [selectedAddons]);

  const grandTotal = cateringTotal + addonsTotal;

  const handleSendToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const addonNames = selectedAddons
      .map((id) => ADD_ONS.find((a) => a.id === id)?.name)
      .filter(Boolean)
      .join(", ");

    const note = `Selected Menu: ${selectedTier.name} (₹${selectedTier.pricePerPlate}/plate) | Add-ons: ${addonNames || "None"} | Estimated Total: ₹${grandTotal.toLocaleString("en-IN")}`;

    const url = createBanquetInquiryWhatsAppUrl(
      {
        eventType,
        eventDate,
        guestCount: `${guests} Guests`,
        customNote: note,
      },
      config
    );
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div id="banquet-calculator" className="bg-slate-950/90 border border-amber-500/30 rounded-3xl p-6 sm:p-8 lg:p-10 text-white shadow-2xl mt-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
            <PartyPopper className="w-3.5 h-3.5" />
            <span>Interactive Event & Wedding Quote Builder</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Build Your Custom Banquet Package
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Pick guest count, catering menus & decor options for instant direct pricing.
          </p>
        </div>

        <div className="text-right hidden md:block">
          <span className="text-xs text-slate-400 block">Venue Capacity</span>
          <span className="text-sm font-bold text-amber-400">{banquet.capacity}</span>
        </div>
      </div>

      <form onSubmit={handleSendToWhatsApp} className="mt-8 space-y-8">
        {/* Step 1: Event Type & Guest Count */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label htmlFor="calculator-event-type" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Event Celebration Type
            </label>
            <select
              id="calculator-event-type"
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400"
            >
              <option value="Wedding & Reception">💍 Wedding & Reception (Grand Gala)</option>
              <option value="Ring Ceremony / Roka">✨ Ring Ceremony / Engagement / Roka</option>
              <option value="Sangeet & Cocktail Night">💃 Sangeet, Mehendi & Cocktails</option>
              <option value="Corporate Conclave">👔 Corporate Conference / Conclave</option>
              <option value="Birthday / Anniversary">🎂 Milestone Birthday / Anniversary</option>
            </select>
          </div>

          <div>
            <label htmlFor="calculator-tentative-date" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Tentative Event Date
            </label>
            <input
              id="calculator-tentative-date"
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400 [color-scheme:dark]"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="calculator-guest-slider" className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-emerald-400" />
                Expected Guests
              </label>
              <span className="text-sm font-extrabold text-amber-400">{guests} Guests</span>
            </div>
            <input
              id="calculator-guest-slider"
              type="range"
              min="50"
              max="450"
              step="10"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>50 Guests</span>
              <span>250 Guests</span>
              <span>450 Guests</span>
            </div>
          </div>
        </div>

        {/* Step 2: Catering Tier Selection */}
        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Select Masterchef Catering Menu Package</span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {MENU_TIERS.map((tier) => {
              const isSelected = selectedTierId === tier.id;
              return (
                <div
                  key={tier.id}
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`cursor-pointer rounded-2xl p-5 border-2 transition-all duration-200 flex flex-col justify-between ${
                    isSelected
                      ? "bg-slate-900 border-amber-400 shadow-goldGlow scale-[1.02]"
                      : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                        {tier.badge}
                      </span>
                      {isSelected && (
                        <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center text-xs font-bold">
                          ✓
                        </span>
                      )}
                    </div>
                    <h4 className="font-serif text-lg font-bold text-white mb-1">
                      {tier.name}
                    </h4>
                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="text-2xl font-extrabold text-amber-300">
                        ₹{tier.pricePerPlate}
                      </span>
                      <span className="text-xs text-slate-400">/ plate</span>
                    </div>

                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {tier.inclusions.map((inc, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
                    Est. Catering: ₹{(guests * tier.pricePerPlate).toLocaleString("en-IN")}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 3: Event Setup & Decor Add-ons */}
        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
            Custom Decor & Production Add-Ons
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ADD_ONS.map((addon) => {
              const isChecked = selectedAddons.includes(addon.id);
              return (
                <div
                  key={addon.id}
                  onClick={() => toggleAddon(addon.id)}
                  className={`cursor-pointer p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                    isChecked
                      ? "bg-amber-500/10 border-amber-400/60 text-white"
                      : "bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg">{addon.iconText}</span>
                    <div>
                      <h5 className="text-xs font-semibold text-white">{addon.name}</h5>
                      <span className="text-[11px] text-amber-400 font-bold">
                        +₹{addon.price.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center text-xs font-bold ${
                      isChecked
                        ? "bg-amber-400 border-amber-400 text-slate-950"
                        : "border-slate-700 bg-slate-950"
                    }`}
                  >
                    {isChecked && "✓"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 4: Summary Bar & Send Quote Button */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border-2 border-amber-400/40 rounded-2xl p-6 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center lg:text-left">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center justify-center lg:justify-start gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Instant All-Inclusive Event Quote Estimate
            </span>
            <div className="flex items-baseline justify-center lg:justify-start gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold text-white">
                ₹{grandTotal.toLocaleString("en-IN")}
              </span>
              <span className="text-xs text-slate-400">
                (for {guests} Guests • ₹{Math.round(grandTotal / guests).toLocaleString("en-IN")}/head all-in)
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Includes {selectedTier.name} + {selectedAddons.length} Premium Decor/Sound Add-Ons
            </p>
          </div>

          <button
            type="submit"
            className="w-full lg:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-extrabold text-slate-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 shadow-goldGlow transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
          >
            <Send className="w-5 h-5 text-slate-950" />
            <span>Send Custom Quote to Banquet Manager</span>
          </button>
        </div>
      </form>
    </div>
  );
}
