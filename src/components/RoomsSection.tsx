"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { RoomData } from "@/config/hotelData";
import { BedDouble, Users, Maximize2, Check, MessageCircle, Eye, Sparkles } from "lucide-react";
import { createRoomBookingWhatsAppUrl } from "@/utils/whatsapp";
import RoomModal from "./RoomModal";

export default function RoomsSection() {
  const { config } = useDemoHotel();
  const { rooms, hotel } = config;
  const [selectedModalRoom, setSelectedModalRoom] = useState<RoomData | null>(null);

  const handleDirectReserve = (room: RoomData) => {
    const today = new Date().toISOString().split("T")[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
    const url = createRoomBookingWhatsAppUrl(
      {
        checkIn: today,
        checkOut: tomorrow,
        roomName: room.name,
        guests: room.occupancy,
        pricePerNight: room.price,
        originalPrice: room.originalPrice,
      },
      config
    );
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="rooms" className="py-20 bg-slate-950 text-white relative">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
            <BedDouble className="w-3.5 h-3.5" />
            Boutique Accommodations
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Curated Rooms & Suites
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Designed for soothing comfort, modern connectivity, and royal tranquility. Lock in our{" "}
            <span className="text-emerald-400 font-semibold">guaranteed lowest direct rates</span>{" "}
            without OTA platform markups.
          </p>
        </div>

        {/* 3-Column Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => {
            const savings = room.originalPrice - room.price;
            return (
              <div
                key={room.id}
                className="group relative bg-slate-900/90 rounded-2xl sm:rounded-3xl border border-slate-800 hover:border-emerald-500/50 shadow-xl hover:shadow-luxury transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Image Container with Badges */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />

                  {/* Top Badge: Best Value / Most Popular */}
                  {room.badge && (
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-slate-950 uppercase tracking-wider shadow-lg flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      {room.badge}
                    </span>
                  )}

                  {/* Savings Ribbon */}
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500 text-slate-950 shadow-md">
                    Save ₹{savings.toLocaleString("en-IN")} Direct
                  </span>

                  {/* View Details Quick Action Overlay */}
                  <button
                    onClick={() => setSelectedModalRoom(room)}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/80 hover:bg-slate-900 text-xs font-semibold text-slate-200 border border-slate-700 backdrop-blur-sm transition-all"
                  >
                    <Eye className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Photos ({room.gallery?.length || 3})</span>
                  </button>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    {/* Room Name & Tagline */}
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-1.5 group-hover:text-emerald-300 transition-colors">
                      {room.name}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-4">
                      {room.tagline}
                    </p>

                    {/* Room Specs Bar */}
                    <div className="grid grid-cols-3 gap-2 py-2.5 px-3 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] sm:text-xs text-slate-300 text-center mb-4">
                      <div className="flex flex-col items-center">
                        <span className="text-slate-400 text-[10px] flex items-center gap-1">
                          <Maximize2 className="w-3 h-3 text-emerald-400" />
                          Size
                        </span>
                        <span className="font-semibold text-white mt-0.5">{room.sizeSqFt} sq.ft</span>
                      </div>
                      <div className="flex flex-col items-center border-x border-slate-800">
                        <span className="text-slate-400 text-[10px] flex items-center gap-1">
                          <BedDouble className="w-3 h-3 text-emerald-400" />
                          Bed
                        </span>
                        <span className="font-semibold text-white mt-0.5 truncate max-w-full">
                          {room.bedType.split(" ")[0]}
                        </span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-slate-400 text-[10px] flex items-center gap-1">
                          <Users className="w-3 h-3 text-emerald-400" />
                          Limit
                        </span>
                        <span className="font-semibold text-white mt-0.5">
                          {room.occupancy.split(",")[0]}
                        </span>
                      </div>
                    </div>

                    {/* 4 Key Amenities */}
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                        Key Inclusions:
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {room.keyAmenities.slice(0, 4).map((amenity, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-1.5 text-xs text-slate-300"
                          >
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span className="truncate">{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pricing and Action Button */}
                  <div className="pt-4 border-t border-slate-800 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-xs text-slate-400 line-through block">
                          OTA: ₹{room.originalPrice.toLocaleString("en-IN")}
                        </span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-extrabold text-emerald-400">
                            ₹{room.price.toLocaleString("en-IN")}
                          </span>
                          <span className="text-xs text-slate-400">/ night</span>
                        </div>
                      </div>
                      <span className="text-[11px] font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                        Zero OTA Fee
                      </span>
                    </div>

                    {/* Reserve CTA */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <button
                        onClick={() => setSelectedModalRoom(room)}
                        className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 hover:text-white border border-slate-700 transition-all text-center"
                      >
                        View Details
                      </button>

                      <button
                        onClick={() => handleDirectReserve(room)}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-md transition-all transform active:scale-95"
                      >
                        <MessageCircle className="w-4 h-4 fill-slate-950/20" />
                        <span>Reserve Room</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox / Modal for Room Details */}
      <RoomModal room={selectedModalRoom} onClose={() => setSelectedModalRoom(null)} />
    </section>
  );
}
