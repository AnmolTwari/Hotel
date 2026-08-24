"use client";

import React, { useState, useEffect } from "react";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { X, CheckCheck, Send, Sparkles, QrCode, Phone, Video, MoreVertical, ExternalLink, Ticket } from "lucide-react";
import { formatDisplayDate, calculateNights, createRoomBookingWhatsAppUrl } from "@/utils/whatsapp";

export default function WhatsAppSimulatorModal() {
  const { isSimulatorOpen, simulatorParams, closeWhatsAppSimulator, config, openDigitalVoucher } = useDemoHotel();
  const { hotel } = config;

  const [simulatedStep, setSimulatedStep] = useState<number>(1);
  const [isTyping, setIsTyping] = useState<boolean>(true);

  useEffect(() => {
    if (isSimulatorOpen) {
      setSimulatedStep(1);
      setIsTyping(true);
      const timer = setTimeout(() => {
        setIsTyping(false);
        setSimulatedStep(2);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [isSimulatorOpen, simulatorParams]);

  if (!isSimulatorOpen || !simulatorParams) return null;

  const nights = calculateNights(simulatorParams.checkIn, simulatorParams.checkOut);
  const checkInStr = formatDisplayDate(simulatorParams.checkIn);
  const checkOutStr = formatDisplayDate(simulatorParams.checkOut);
  const pricePerNight = simulatorParams.pricePerNight || config.rooms[0]?.price || 2499;
  const originalPricePerNight = simulatorParams.originalPrice || config.rooms[0]?.originalPrice || 3499;
  const totalTariff = pricePerNight * nights;
  const totalSavings = (originalPricePerNight - pricePerNight) * nights;

  const handleOpenRealWhatsApp = () => {
    const url = createRoomBookingWhatsAppUrl(simulatorParams, config);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleGenerateVoucher = () => {
    closeWhatsAppSimulator();
    openDigitalVoucher({
      roomName: simulatorParams.roomName,
      checkIn: simulatorParams.checkIn,
      checkOut: simulatorParams.checkOut,
      nights: nights,
      guests: simulatorParams.guests,
      totalTariff: totalTariff,
      savings: totalSavings,
      hotelName: hotel.name,
      city: hotel.city,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Top Notice Bar */}
        <div className="bg-emerald-950 px-4 py-2 text-center text-xs font-semibold text-emerald-300 border-b border-emerald-800/50 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Live WhatsApp Business Flow Simulator
          </span>
          <button
            onClick={closeWhatsAppSimulator}
            className="p-1 rounded-full text-slate-400 hover:text-white"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* WhatsApp Mobile Mockup Header */}
        <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-emerald-700 border-2 border-white/40 flex items-center justify-center font-bold text-base text-white">
                {hotel.shortName.charAt(0)}
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#075E54]" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <h4 className="font-bold text-sm leading-tight text-white">
                  {hotel.shortName}
                </h4>
                <span className="text-emerald-300 text-xs">✓</span>
              </div>
              <p className="text-[11px] text-emerald-100">
                {isTyping ? "typing..." : "Official Business Account • Online"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-white/80">
            <Video className="w-4 h-4" />
            <Phone className="w-4 h-4" />
            <MoreVertical className="w-4 h-4" />
          </div>
        </div>

        {/* WhatsApp Chat Background & Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#0b141a] text-slate-100 font-sans text-xs sm:text-sm">
          {/* Encryption Notice */}
          <div className="text-center">
            <span className="inline-block bg-[#182229] text-[#ffd279] text-[10px] px-3 py-1 rounded-lg shadow-sm border border-amber-900/30">
              🔒 Messages to this business are end-to-end encrypted.
            </span>
          </div>

          {/* Guest Message Bubble (Sent) */}
          <div className="flex justify-end">
            <div className="bg-[#005c4b] text-white rounded-2xl rounded-tr-xs p-3.5 max-w-[85%] shadow-md space-y-1.5">
              <div className="font-bold text-amber-300 text-xs flex items-center gap-1">
                <span>🛎️ DIRECT ROOM RESERVATION INQUIRY</span>
              </div>
              <div className="text-xs space-y-0.5 border-t border-emerald-700/60 pt-1 text-slate-200">
                <p>🏨 <strong>Hotel:</strong> {hotel.name}</p>
                <p>📍 <strong>City:</strong> {hotel.city}</p>
                <p>🛏️ <strong>Room:</strong> {simulatorParams.roomName}</p>
                <p>📅 <strong>Dates:</strong> {checkInStr} → {checkOutStr} ({nights} {nights === 1 ? "Night" : "Nights"})</p>
                <p>👥 <strong>Guests:</strong> {simulatorParams.guests}</p>
                <p>💰 <strong>Direct Tariff:</strong> ₹{pricePerNight.toLocaleString("en-IN")}/night (Est. ₹{totalTariff.toLocaleString("en-IN")})</p>
                <p className="text-emerald-200 font-semibold">⚡ Direct Benefit: Zero OTA Commission & Front-Desk Priority</p>
              </div>
              <div className="flex items-center justify-end gap-1 text-[10px] text-emerald-200/80 pt-0.5">
                <span>12:02 PM</span>
                <CheckCheck className="w-3.5 h-3.5 text-sky-400" />
              </div>
            </div>
          </div>

          {/* Front Desk Simulated Typing */}
          {isTyping && (
            <div className="flex items-center gap-2 text-slate-400 text-xs p-2 bg-[#202c33] w-fit rounded-xl">
              <span className="animate-pulse">Front desk is typing response...</span>
            </div>
          )}

          {/* Front Desk Response Bubble (Received) */}
          {simulatedStep >= 2 && (
            <div className="flex justify-start animate-fade-in">
              <div className="bg-[#202c33] text-slate-100 rounded-2xl rounded-tl-xs p-3.5 max-w-[90%] shadow-md space-y-2 border border-slate-700/50">
                <p className="font-bold text-emerald-400 text-xs">
                  👋 Namaste from {hotel.shortName} Front Desk!
                </p>
                <p className="text-xs text-slate-200 leading-relaxed">
                  We are delighted to confirm that your requested category <strong>{simulatorParams.roomName}</strong> is available for your dates ({checkInStr} to {checkOutStr})!
                </p>

                {/* Direct Benefits Checklist */}
                <div className="bg-slate-950/60 rounded-xl p-2.5 space-y-1 text-[11px] text-emerald-300 border border-emerald-900/40">
                  <p className="font-bold text-white">🎁 Your Direct WhatsApp Booker Privileges:</p>
                  <p>✓ Lowest Guaranteed Direct Tariff: <strong>₹{pricePerNight.toLocaleString("en-IN")}/night</strong></p>
                  <p>✓ Direct Savings vs Portals: <strong>₹{totalSavings.toLocaleString("en-IN")} Total</strong></p>
                  <p>✓ VIP Early Check-In Allocated (11:00 AM)</p>
                  <p>✓ Complimentary High-Speed Optical Wi-Fi</p>
                </div>

                {/* Simulated UPI Payment Block */}
                <div className="bg-slate-900 rounded-xl p-2.5 border border-slate-700 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase">Instant Confirmation</span>
                    <span className="text-xs font-bold text-white">Scan UPI QR to Block Room</span>
                  </div>
                  <div className="p-1.5 bg-white rounded-lg text-slate-950 shrink-0">
                    <QrCode className="w-7 h-7" />
                  </div>
                </div>

                <div className="flex items-center justify-end text-[10px] text-slate-400">
                  <span>12:02 PM</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons in Modal Footer */}
        <div className="p-3.5 bg-slate-950 border-t border-slate-800 space-y-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              onClick={handleGenerateVoucher}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 shadow-goldGlow transition-all"
            >
              <Ticket className="w-4 h-4 text-slate-950" />
              <span>Generate Instant Stay Pass Voucher</span>
            </button>

            <button
              onClick={handleOpenRealWhatsApp}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-emeraldGlow transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open in Real WhatsApp App</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
