"use client";

import React, { useState } from "react";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { DEMO_PRESETS } from "@/config/demoPresets";
import {
  SlidersHorizontal,
  Sparkles,
  Layers,
  Presentation,
  CheckCircle2,
  RefreshCw,
  X,
  MessageCircle,
  Ticket,
  Calculator,
  Building2,
  Phone,
  MapPin,
  Flame,
  ArrowRight,
} from "lucide-react";

export default function PitchDemoControls() {
  const {
    activePresetId,
    setPreset,
    config,
    updateCustomHotel,
    resetToPreset,
    openWhatsAppSimulator,
    openDigitalVoucher,
  } = useDemoHotel();

  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"presets" | "customizer" | "pitch" | "tools">("presets");

  // Local form state for live customizer
  const [customName, setCustomName] = useState(config.hotel.name);
  const [customCity, setCustomCity] = useState(config.hotel.city);
  const [customPhone, setCustomPhone] = useState(config.hotel.phone);
  const [customWhatsApp, setCustomWhatsApp] = useState(config.hotel.whatsappNumber);

  const handleApplyCustomizer = (e: React.FormEvent) => {
    e.preventDefault();
    updateCustomHotel({
      name: customName,
      shortName: customName.split(" ")[0] || customName,
      city: customCity,
      phone: customPhone,
      phoneRaw: customPhone.replace(/\s+/g, ""),
      whatsappNumber: customWhatsApp.replace(/\D/g, ""),
    });
  };

  const handlePresetSelect = (presetId: string) => {
    setPreset(presetId);
    const target = DEMO_PRESETS.find((p) => p.id === presetId);
    if (target) {
      setCustomName(target.config.hotel.name);
      setCustomCity(target.config.hotel.city);
      setCustomPhone(target.config.hotel.phone);
      setCustomWhatsApp(target.config.hotel.whatsappNumber);
    }
  };

  return (
    <>
      {/* Floating Pitch & Demo Trigger Button */}
      <div className="fixed top-20 right-4 z-40 hidden sm:block print:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-slate-900/95 hover:bg-slate-850 text-white border border-amber-500/50 shadow-goldGlow hover:shadow-luxury backdrop-blur-xl transition-all duration-300 transform hover:scale-105"
        >
          <div className="w-6 h-6 rounded-full bg-amber-400/20 flex items-center justify-center text-amber-400 group-hover:rotate-45 transition-transform duration-300">
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
              Demo Controls
            </span>
            <span className="text-xs font-bold text-slate-200">
              Pitch Deck & Live Switcher
            </span>
          </div>
          <span className="flex h-2 w-2 relative ml-1">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
        </button>
      </div>

      {/* Floating Drawer / Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in print:hidden">
          <div className="relative w-full max-w-2xl bg-slate-950 border-2 border-amber-500/50 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-white">
            {/* Header */}
            <div className="bg-slate-900 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-white">
                    Client Pitch Presentation Controls
                  </h3>
                  <p className="text-xs text-slate-400">
                    Live demo tools to pitch boutique hotel owners and GMs
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white border border-slate-700"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-slate-800 bg-slate-950 px-6 pt-3 gap-2 overflow-x-auto">
              <button
                onClick={() => setActiveTab("presets")}
                className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  activeTab === "presets"
                    ? "border-amber-400 text-amber-400"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>1. Property Presets</span>
              </button>

              <button
                onClick={() => setActiveTab("customizer")}
                className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  activeTab === "customizer"
                    ? "border-amber-400 text-amber-400"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>2. Live Rebranding</span>
              </button>

              <button
                onClick={() => setActiveTab("pitch")}
                className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  activeTab === "pitch"
                    ? "border-amber-400 text-amber-400"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <Presentation className="w-4 h-4" />
                <span>3. Pitch Deck Talking Points</span>
              </button>

              <button
                onClick={() => setActiveTab("tools")}
                className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  activeTab === "tools"
                    ? "border-amber-400 text-amber-400"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>4. Demo Modals</span>
              </button>
            </div>

            {/* Tab Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              {/* TAB 1: PRESETS */}
              {activeTab === "presets" && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-300">
                    Select a preset to showcase how the design dynamically tailors to heritage palaces, beach villas, mountain chalets, and business hotels:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {DEMO_PRESETS.map((preset) => {
                      const isSelected = activePresetId === preset.id;
                      return (
                        <div
                          key={preset.id}
                          onClick={() => handlePresetSelect(preset.id)}
                          className={`cursor-pointer p-4 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                            isSelected
                              ? "bg-slate-900 border-amber-400 shadow-goldGlow"
                              : "bg-slate-950 border-slate-800 hover:border-slate-700"
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                                {preset.region}
                              </span>
                              {isSelected && (
                                <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  Active
                                </span>
                              )}
                            </div>
                            <h4 className="font-serif text-base font-bold text-white mb-1">
                              {preset.label}
                            </h4>
                            <p className="text-xs text-slate-400">
                              {preset.themeTag}
                            </p>
                          </div>

                          <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                            <span>From ₹{preset.config.rooms[0]?.price.toLocaleString("en-IN")}/n</span>
                            <span className="text-emerald-400 font-semibold">1-Click Switch</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 2: LIVE REBRANDING */}
              {activeTab === "customizer" && (
                <form onSubmit={handleApplyCustomizer} className="space-y-4">
                  <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-1">
                    <p className="font-bold text-amber-400 flex items-center gap-1.5">
                      <Flame className="w-4 h-4" />
                      Client Live Presentation Tip:
                    </p>
                    <p>
                      Ask the client: <em>&ldquo;What is your hotel name & front desk WhatsApp number?&rdquo;</em> Type it below and hit apply. The entire website, header, pricing, and WhatsApp triggers will rebrand to their property instantly!
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="custom-hotel-name" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                        Hotel Full Name
                      </label>
                      <input
                        id="custom-hotel-name"
                        type="text"
                        value={customName}
                        onChange={(e) => setCustomName(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                        placeholder="e.g. The Heritage Grand Palace"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="custom-city-location" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                        City / Location
                      </label>
                      <input
                        id="custom-city-location"
                        type="text"
                        value={customCity}
                        onChange={(e) => setCustomCity(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                        placeholder="e.g. Udaipur, Rajasthan"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="custom-whatsapp-number" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                        Front Desk WhatsApp Number (with Country Code)
                      </label>
                      <input
                        id="custom-whatsapp-number"
                        type="text"
                        value={customWhatsApp}
                        onChange={(e) => setCustomWhatsApp(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-400"
                        placeholder="e.g. 919876543210"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="custom-phone-display" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                        Display Phone Number
                      </label>
                      <input
                        id="custom-phone-display"
                        type="text"
                        value={customPhone}
                        onChange={(e) => setCustomPhone(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                        placeholder="e.g. +91 98765 43210"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3">
                    <button
                      type="button"
                      onClick={resetToPreset}
                      className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Reset to Preset</span>
                    </button>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-emerald-300 hover:from-emerald-300 transition-all shadow-emeraldGlow"
                    >
                      <span>Apply Changes Live</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              )}

              {/* TAB 3: PITCH TALKING POINTS */}
              {activeTab === "pitch" && (
                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                    <h4 className="font-bold text-amber-400 flex items-center gap-2">
                      <span>1. The OTA Commission Leakage</span>
                    </h4>
                    <p className="text-slate-300 leading-relaxed">
                      Hotels give away 18% to 28% of top-line revenue to MakeMyTrip/Booking.com. For a 25-room property, that is over <strong>₹25 Lakh to ₹45 Lakhs</strong> every year handed over to aggregators.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                    <h4 className="font-bold text-emerald-400 flex items-center gap-2">
                      <span>2. Why WhatsApp Direct Booking Converts 4x Better</span>
                    </h4>
                    <p className="text-slate-300 leading-relaxed">
                      In India, WhatsApp has a 98% message open rate within 3 minutes. Guests do not want to download a separate hotel app or fill lengthy booking engine checkout forms. A 1-click WhatsApp message opens instant direct conversation with front desk.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                    <h4 className="font-bold text-sky-400 flex items-center gap-2">
                      <span>3. 100% Guest Data Ownership</span>
                    </h4>
                    <p className="text-slate-300 leading-relaxed">
                      OTAs mask guest emails and phone numbers to prevent hotels from building direct relationships. With WhatsApp direct booking, the hotel retains 100% verified guest mobile numbers for remarketing, festivals, and repeat bookings.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                    <h4 className="font-bold text-purple-400 flex items-center gap-2">
                      <span>4. Zero Commission Advance Payments</span>
                    </h4>
                    <p className="text-slate-300 leading-relaxed">
                      Front desk can share direct UPI QR codes or bank payment links in WhatsApp chat. Money settles immediately into hotel accounts with zero OTA payment gateway holding delays.
                    </p>
                  </div>
                </div>
              )}

              {/* TAB 4: DEMO MODALS */}
              {activeTab === "tools" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div
                    onClick={() => {
                      setIsOpen(false);
                      openWhatsAppSimulator();
                    }}
                    className="cursor-pointer p-4 rounded-2xl bg-slate-900 border border-emerald-500/40 hover:border-emerald-400 transition-all flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
                        <MessageCircle className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-white">WhatsApp Simulator</h4>
                        <p className="text-xs text-slate-400">Preview guest chat flow & QR code</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-emerald-400" />
                  </div>

                  <div
                    onClick={() => {
                      setIsOpen(false);
                      openDigitalVoucher();
                    }}
                    className="cursor-pointer p-4 rounded-2xl bg-slate-900 border border-amber-500/40 hover:border-amber-400 transition-all flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400">
                        <Ticket className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-white">Digital Stay Pass</h4>
                        <p className="text-xs text-slate-400">Generate printable guest voucher</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-amber-400" />
                  </div>

                  <a
                    href="#roi-calculator"
                    onClick={() => setIsOpen(false)}
                    className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-red-500/20 text-red-400">
                        <Calculator className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-white">ROI & Savings Tool</h4>
                        <p className="text-xs text-slate-400">Jump to interactive math sliders</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </a>

                  <a
                    href="#banquet-calculator"
                    onClick={() => setIsOpen(false)}
                    className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-white">Banquet Quote Builder</h4>
                        <p className="text-xs text-slate-400">Jump to wedding & event estimator</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
