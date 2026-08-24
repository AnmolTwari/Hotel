"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { Calendar, Users, BedDouble, MessageCircle, Sparkles, ArrowRight, Smartphone } from "lucide-react";
import { createRoomBookingWhatsAppUrl, calculateNights, formatDisplayDate } from "@/utils/whatsapp";

export default function BookingBar() {
  const { config, openWhatsAppSimulator } = useDemoHotel();
  const { hotel, rooms } = config;

  // Helper to format ISO Date YYYY-MM-DD for local timezone
  const getTodayStr = () => {
    const d = new Date();
    return d.toISOString().split("T")[0];
  };

  const getTomorrowStr = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  };

  const [checkIn, setCheckIn] = useState(getTodayStr());
  const [checkOut, setCheckOut] = useState(getTomorrowStr());
  const [selectedRoomId, setSelectedRoomId] = useState(rooms[0]?.id || "");
  const [guests, setGuests] = useState("2 Adults, 0 Children");

  // Keep selectedRoomId updated if rooms change when switching presets
  useEffect(() => {
    if (rooms && rooms.length > 0) {
      if (!rooms.some((r) => r.id === selectedRoomId)) {
        setSelectedRoomId(rooms[0].id);
      }
    }
  }, [rooms, selectedRoomId]);

  // Selected room object
  const selectedRoom = useMemo(() => {
    return rooms.find((r) => r.id === selectedRoomId) || rooms[0] || {
      id: "room",
      name: "Deluxe Room",
      price: 2499,
      originalPrice: 3499,
      occupancy: "2 Adults",
    };
  }, [selectedRoomId, rooms]);

  // Night calculation
  const nights = useMemo(() => {
    return calculateNights(checkIn, checkOut);
  }, [checkIn, checkOut]);

  // Price & Savings Calculation
  const totalDirectEst = useMemo(() => {
    return (selectedRoom?.price || 0) * nights;
  }, [selectedRoom, nights]);

  const totalOtaEst = useMemo(() => {
    return (selectedRoom?.originalPrice || (selectedRoom?.price || 0) * 1.3) * nights;
  }, [selectedRoom, nights]);

  const totalSavings = totalOtaEst - totalDirectEst;

  // Handle Check-in change with auto check-out update if needed
  const handleCheckInChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newIn = e.target.value;
    setCheckIn(newIn);
    if (newIn >= checkOut) {
      const nextDay = new Date(newIn);
      nextDay.setDate(nextDay.getDate() + 1);
      setCheckOut(nextDay.toISOString().split("T")[0]);
    }
  };

  const handleWhatsAppBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const url = createRoomBookingWhatsAppUrl(
      {
        checkIn,
        checkOut,
        roomName: selectedRoom.name,
        guests,
        pricePerNight: selectedRoom.price,
        originalPrice: selectedRoom.originalPrice,
      },
      config
    );
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSimulateChat = () => {
    openWhatsAppSimulator({
      checkIn,
      checkOut,
      roomName: selectedRoom.name,
      guests,
      pricePerNight: selectedRoom.price,
      originalPrice: selectedRoom.originalPrice,
      customNote: "Inquiring about front-desk direct rates & availability.",
    });
  };

  return (
    <div
      id="booking-widget"
      className="relative z-20 -mt-16 sm:-mt-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="bg-slate-900/95 backdrop-blur-xl border-2 border-emerald-500/40 rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8 text-white">
        {/* Top Header & Trust Notice */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 sm:pb-6 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
            <h2 className="text-base sm:text-lg font-bold text-white tracking-wide">
              Direct Front Desk Room Reservation
            </h2>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              0% OTA Markup
            </span>
          </div>

          <div className="text-xs sm:text-sm text-slate-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              Estimated Direct Savings:{" "}
              <strong className="text-emerald-400 font-bold">
                ₹{totalSavings.toLocaleString("en-IN")}
              </strong>{" "}
              for {nights} {nights === 1 ? "night" : "nights"}
            </span>
          </div>
        </div>

        {/* Interactive Booking Form */}
        <form onSubmit={handleWhatsAppBooking} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* Check-In Date */}
            <div className="bg-slate-950/80 border border-slate-700/80 hover:border-emerald-500/60 rounded-xl p-3 transition-colors">
              <label
                htmlFor="check-in-date"
                className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                Check-In Date
              </label>
              <input
                id="check-in-date"
                type="date"
                min={getTodayStr()}
                value={checkIn}
                onChange={handleCheckInChange}
                required
                className="w-full bg-transparent text-white font-medium text-sm sm:text-base focus:outline-none cursor-pointer [color-scheme:dark]"
              />
              <span className="text-[11px] text-slate-400 block mt-0.5">
                {formatDisplayDate(checkIn)} (12:00 PM)
              </span>
            </div>

            {/* Check-Out Date */}
            <div className="bg-slate-950/80 border border-slate-700/80 hover:border-emerald-500/60 rounded-xl p-3 transition-colors">
              <label
                htmlFor="check-out-date"
                className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                Check-Out Date
              </label>
              <input
                id="check-out-date"
                type="date"
                min={checkIn || getTomorrowStr()}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                required
                className="w-full bg-transparent text-white font-medium text-sm sm:text-base focus:outline-none cursor-pointer [color-scheme:dark]"
              />
              <span className="text-[11px] text-slate-400 block mt-0.5">
                {formatDisplayDate(checkOut)} ({nights} {nights === 1 ? "night" : "nights"})
              </span>
            </div>

            {/* Room Type Selector */}
            <div className="bg-slate-950/80 border border-slate-700/80 hover:border-emerald-500/60 rounded-xl p-3 transition-colors">
              <label
                htmlFor="room-type"
                className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5"
              >
                <BedDouble className="w-3.5 h-3.5 text-emerald-400" />
                Room Category
              </label>
              <select
                id="room-type"
                value={selectedRoomId}
                onChange={(e) => setSelectedRoomId(e.target.value)}
                className="w-full bg-slate-950 text-white font-medium text-sm sm:text-base focus:outline-none cursor-pointer"
              >
                {rooms.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.name} — ₹{room.price.toLocaleString("en-IN")}/n
                  </option>
                ))}
              </select>
              <span className="text-[11px] text-emerald-400 block mt-0.5 font-medium">
                Direct Rate: ₹{selectedRoom.price.toLocaleString("en-IN")}{" "}
                <span className="line-through text-slate-400 font-normal">
                  ₹{selectedRoom.originalPrice.toLocaleString("en-IN")}
                </span>
              </span>
            </div>

            {/* Guests Selector */}
            <div className="bg-slate-950/80 border border-slate-700/80 hover:border-emerald-500/60 rounded-xl p-3 transition-colors">
              <label
                htmlFor="guest-count"
                className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5"
              >
                <Users className="w-3.5 h-3.5 text-emerald-400" />
                Guests & Adults
              </label>
              <select
                id="guest-count"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full bg-slate-950 text-white font-medium text-sm sm:text-base focus:outline-none cursor-pointer"
              >
                <option value="1 Adult, 0 Children">1 Adult (Solo Traveler)</option>
                <option value="2 Adults, 0 Children">2 Adults (Couple / Pair)</option>
                <option value="2 Adults, 1 Child">2 Adults + 1 Child</option>
                <option value="3 Adults, 0 Children">3 Adults (Triple Sharing)</option>
                <option value="4 Adults, 2 Children">4 Adults + 2 Children (Family)</option>
                <option value="5+ Group Inquiry">5+ Guests (Group Booking)</option>
              </select>
              <span className="text-[11px] text-slate-400 block mt-0.5">
                Max Occupancy: {selectedRoom.occupancy}
              </span>
            </div>
          </div>

          {/* Action Row & WhatsApp Booking Trigger */}
          <div className="pt-2 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
              <div className="p-2 rounded-lg bg-emerald-950/80 border border-emerald-800 text-emerald-300 shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-white">
                  Direct WhatsApp Rate:{" "}
                  <span className="text-emerald-400 text-base font-bold">
                    ₹{totalDirectEst.toLocaleString("en-IN")}
                  </span>{" "}
                  <span className="text-xs text-slate-400">
                    ({nights} {nights === 1 ? "night" : "nights"}, all incl.)
                  </span>
                </p>
                <p className="text-xs text-slate-400">
                  Pre-fills dates, guest count & price in WhatsApp • Instant Front Desk Response
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2.5">
              <button
                type="button"
                onClick={handleSimulateChat}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl text-xs font-bold text-slate-200 bg-slate-800 hover:bg-slate-750 border border-slate-700 transition-all"
                title="Test how the booking looks on WhatsApp simulator"
              >
                <Smartphone className="w-4 h-4 text-emerald-400" />
                <span>Simulate WhatsApp Flow</span>
              </button>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-extrabold text-slate-950 bg-gradient-to-r from-emerald-400 via-emerald-300 to-emerald-400 hover:from-emerald-300 hover:to-emerald-200 shadow-emeraldGlow transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageCircle className="w-5 h-5 fill-slate-950/20" />
                <span>Direct WhatsApp Booking</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
