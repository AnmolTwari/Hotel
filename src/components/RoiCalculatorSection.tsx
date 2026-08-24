"use client";

import React, { useState, useMemo } from "react";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { Calculator, TrendingUp, DollarSign, ShieldAlert, Sparkles, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { createDirectFrontDeskWhatsAppUrl } from "@/utils/whatsapp";

export default function RoiCalculatorSection() {
  const { config, openWhatsAppSimulator } = useDemoHotel();
  const { hotel } = config;

  // Interactive Slider States
  const [roomCount, setRoomCount] = useState<number>(24);
  const [averageRate, setAverageRate] = useState<number>(3500);
  const [occupancyRate, setOccupancyRate] = useState<number>(72);
  const [otaCommissionPct, setOtaCommissionPct] = useState<number>(22);
  const [directShiftPct, setDirectShiftPct] = useState<number>(45);

  // Financial Calculations
  const stats = useMemo(() => {
    const daysInMonth = 30;
    const totalPotentialNightsMonth = roomCount * daysInMonth;
    const occupiedNightsMonth = Math.round(totalPotentialNightsMonth * (occupancyRate / 100));
    const monthlyGrossRevenue = occupiedNightsMonth * averageRate;
    const annualGrossRevenue = monthlyGrossRevenue * 12;

    // Commission Loss if 100% was via OTAs
    const monthlyOtaLoss = Math.round(monthlyGrossRevenue * (otaCommissionPct / 100));
    const annualOtaLoss = monthlyOtaLoss * 12;

    // Direct WhatsApp Savings with the shifted percentage
    const monthlyDirectSavings = Math.round(monthlyOtaLoss * (directShiftPct / 100));
    const annualDirectSavings = monthlyDirectSavings * 12;

    return {
      occupiedNightsMonth,
      monthlyGrossRevenue,
      annualGrossRevenue,
      monthlyOtaLoss,
      annualOtaLoss,
      monthlyDirectSavings,
      annualDirectSavings,
    };
  }, [roomCount, averageRate, occupancyRate, otaCommissionPct, directShiftPct]);

  return (
    <section id="roi-calculator" className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden border-t border-slate-800">
      {/* Glow Effects */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Calculator className="w-4 h-4" />
            <span>Interactive Hotel ROI & Profit Calculator</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            How Much Are You <span className="text-red-400">Losing to OTAs</span> Every Year?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Portals like MakeMyTrip, Agoda & Booking.com take 18%–28% of your hard-earned room revenue. 
            Adjust the sliders below to see your hotel&apos;s direct savings potential.
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 bg-slate-950/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                <span>Property Parameters</span>
              </h3>
              <span className="text-xs text-slate-400">Live Real-Time Math</span>
            </div>

            {/* Slider 1: Total Rooms */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <label htmlFor="room-count-slider" className="font-medium text-slate-300">Total Available Rooms</label>
                <span className="font-bold text-emerald-400 text-base">{roomCount} Keys</span>
              </div>
              <input
                id="room-count-slider"
                type="range"
                min="5"
                max="100"
                step="1"
                value={roomCount}
                onChange={(e) => setRoomCount(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>5 Rooms</span>
                <span>50 Rooms</span>
                <span>100 Rooms</span>
              </div>
            </div>

            {/* Slider 2: Average Tariff (ADR) */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <label htmlFor="average-rate-slider" className="font-medium text-slate-300">Average Room Tariff (ADR)</label>
                <span className="font-bold text-emerald-400 text-base">₹{averageRate.toLocaleString("en-IN")} / night</span>
              </div>
              <input
                id="average-rate-slider"
                type="range"
                min="1500"
                max="15000"
                step="250"
                value={averageRate}
                onChange={(e) => setAverageRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>₹1,500</span>
                <span>₹7,500</span>
                <span>₹15,000</span>
              </div>
            </div>

            {/* Slider 3: Occupancy Rate */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <label htmlFor="occupancy-rate-slider" className="font-medium text-slate-300">Average Monthly Occupancy</label>
                <span className="font-bold text-amber-400 text-base">{occupancyRate}% ({stats.occupiedNightsMonth} room nights)</span>
              </div>
              <input
                id="occupancy-rate-slider"
                type="range"
                min="30"
                max="100"
                step="1"
                value={occupancyRate}
                onChange={(e) => setOccupancyRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>30% (Off-Season)</span>
                <span>65% (Avg)</span>
                <span>100% (Peak Season)</span>
              </div>
            </div>

            {/* Slider 4: OTA Commission % */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <label htmlFor="ota-commission-slider" className="font-medium text-slate-300">OTA Commission Cut (MMT/Agoda/Booking)</label>
                <span className="font-bold text-red-400 text-base">{otaCommissionPct}%</span>
              </div>
              <input
                id="ota-commission-slider"
                type="range"
                min="15"
                max="30"
                step="1"
                value={otaCommissionPct}
                onChange={(e) => setOtaCommissionPct(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-red-400"
              />
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>15%</span>
                <span>22% (Typical India)</span>
                <span>30%</span>
              </div>
            </div>

            {/* Slider 5: Shift to Direct WhatsApp */}
            <div className="space-y-2 pt-2 border-t border-slate-800/80">
              <div className="flex justify-between text-sm">
                <label htmlFor="direct-shift-slider" className="font-medium text-slate-200 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  Target Direct Bookings on WhatsApp
                </label>
                <span className="font-extrabold text-emerald-400 text-base">{directShiftPct}% of Total</span>
              </div>
              <input
                id="direct-shift-slider"
                type="range"
                min="20"
                max="80"
                step="5"
                value={directShiftPct}
                onChange={(e) => setDirectShiftPct(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>20% (Conservative)</span>
                <span>45% (Expected)</span>
                <span>80% (Aggressive Direct)</span>
              </div>
            </div>
          </div>

          {/* Results Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* The Huge Savings Callout Box */}
            <div className="bg-gradient-to-br from-emerald-950/90 via-slate-900 to-slate-950 border-2 border-emerald-500/50 rounded-3xl p-6 sm:p-8 shadow-luxury text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <DollarSign className="w-32 h-32 text-emerald-400" />
              </div>

              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 uppercase tracking-wider mb-2">
                Projected Direct Annual Recovery
              </span>

              <h3 className="font-serif text-4xl sm:text-5xl font-extrabold text-emerald-300 tracking-tight my-2">
                +₹{stats.annualDirectSavings.toLocaleString("en-IN")}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 font-medium">
                Extra pure profit added straight to your hotel bank account every year!
              </p>

              {/* Monthly breakdown */}
              <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-emerald-900/50 text-left">
                <div className="bg-slate-950/70 rounded-xl p-3 border border-emerald-900/40">
                  <span className="text-[11px] text-slate-400 block">Monthly Added Cash</span>
                  <span className="text-lg font-bold text-white">+₹{stats.monthlyDirectSavings.toLocaleString("en-IN")}</span>
                </div>
                <div className="bg-slate-950/70 rounded-xl p-3 border border-red-900/40">
                  <span className="text-[11px] text-slate-400 block">Annual Loss to OTAs</span>
                  <span className="text-lg font-bold text-red-400">-₹{stats.annualOtaLoss.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </div>

            {/* Strategic Hotelier Advantages */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-3xl p-6 space-y-3.5 text-xs sm:text-sm">
              <h4 className="font-bold text-white uppercase tracking-wider text-xs flex items-center gap-1.5 text-amber-400">
                <CheckCircle2 className="w-4 h-4" />
                Why Direct WhatsApp Converts 4x Better:
              </h4>
              <div className="space-y-2 text-slate-300">
                <div className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>100% Guest Phone Data Ownership:</strong> Build your own repeat guest database instead of letting OTAs own them.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>Instant Advance UPI Payments:</strong> Collect direct advance deposits with zero payment gateway holding periods.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>Zero Commission Markups:</strong> Offer guests the lowest rate while keeping 100% of the booking tariff.</span>
                </div>
              </div>

              {/* Live Interactive Pitch Triggers */}
              <div className="pt-3 flex flex-col sm:flex-row gap-2.5">
                <button
                  onClick={() => openWhatsAppSimulator()}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-emerald-300 hover:from-emerald-300 hover:to-emerald-200 transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Test WhatsApp Simulator</span>
                </button>
                <a
                  href={createDirectFrontDeskWhatsAppUrl("Hi! I would like to schedule a free Direct Booking Audit for my hotel property.", config)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-850 border border-slate-700 transition-all"
                >
                  <span>Request Full Hotel Audit</span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
