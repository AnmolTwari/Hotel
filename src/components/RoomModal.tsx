"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { RoomData } from "@/config/hotelData";
import { X, Check, BedDouble, Users, Maximize2, MessageCircle, ChevronLeft, ChevronRight, Smartphone } from "lucide-react";
import { createRoomBookingWhatsAppUrl } from "@/utils/whatsapp";

interface RoomModalProps {
  room: RoomData | null;
  onClose: () => void;
}

export default function RoomModal({ room, onClose }: RoomModalProps) {
  const { config, openWhatsAppSimulator } = useDemoHotel();
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  if (!room) return null;

  const images = room.gallery && room.gallery.length > 0 ? room.gallery : [room.image];

  const handleWhatsAppReserve = () => {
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

  const handleSimulateChat = () => {
    const today = new Date().toISOString().split("T")[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
    onClose();
    openWhatsAppSimulator({
      checkIn: today,
      checkOut: tomorrow,
      roomName: room.name,
      guests: room.occupancy,
      pricePerNight: room.price,
      originalPrice: room.originalPrice,
      customNote: `Inquiring about ${room.name} direct booking tariff.`,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close Room Details Modal"
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/80 text-slate-300 hover:text-white border border-slate-700 hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Container */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Main Image & Carousel */}
          <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-xl sm:rounded-2xl overflow-hidden bg-slate-950">
            <Image
              src={images[activeImageIdx]}
              alt={room.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 800px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

            {/* Gallery Navigation Arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={() =>
                    setActiveImageIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1))
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/70 text-white hover:bg-slate-900 border border-slate-700"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    setActiveImageIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1))
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/70 text-white hover:bg-slate-900 border border-slate-700"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            {/* Thumbnail dots */}
            <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImageIdx(i)}
                  className={`h-2 rounded-full transition-all ${
                    activeImageIdx === i ? "w-6 bg-emerald-400" : "w-2 bg-white/50"
                  }`}
                  aria-label={`Photo ${i + 1}`}
                />
              ))}
            </div>

            {/* Badge */}
            {room.badge && (
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-slate-950 uppercase tracking-wider shadow-md">
                {room.badge}
              </span>
            )}
          </div>

          {/* Room Title & Specs */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                {room.name}
              </h3>
              <div className="flex items-baseline gap-2">
                <span className="text-sm text-slate-400 line-through">
                  OTA: ₹{room.originalPrice.toLocaleString("en-IN")}
                </span>
                <span className="text-2xl font-extrabold text-emerald-400">
                  ₹{room.price.toLocaleString("en-IN")}
                </span>
                <span className="text-xs text-slate-400">/ night</span>
              </div>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              {room.tagline}
            </p>

            {/* Specs Row */}
            <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-center mb-6">
              <div className="flex flex-col items-center">
                <span className="text-slate-400 text-xs flex items-center gap-1">
                  <Maximize2 className="w-3.5 h-3.5 text-emerald-400" />
                  Room Size
                </span>
                <span className="font-semibold text-white mt-1 text-sm">{room.sizeSqFt} sq.ft</span>
              </div>
              <div className="flex flex-col items-center border-x border-slate-800">
                <span className="text-slate-400 text-xs flex items-center gap-1">
                  <BedDouble className="w-3.5 h-3.5 text-emerald-400" />
                  Bed Type
                </span>
                <span className="font-semibold text-white mt-1 text-sm">{room.bedType}</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-slate-400 text-xs flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-emerald-400" />
                  Max Guests
                </span>
                <span className="font-semibold text-white mt-1 text-sm">{room.occupancy}</span>
              </div>
            </div>

            {/* Full Amenities Checklist */}
            <div>
              <h4 className="font-serif text-lg font-bold text-white mb-3">
                All In-Room Inclusions & Amenities
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {room.allAmenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                    <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" />
                    </div>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-left hidden sm:block">
            <span className="text-xs text-slate-400 block">Direct Front Desk Booking Rate</span>
            <span className="text-sm font-bold text-emerald-400">
              Save ₹{(room.originalPrice - room.price).toLocaleString("en-IN")} / night vs Portals
            </span>
          </div>

          <div className="w-full sm:w-auto flex items-center gap-2">
            <button
              onClick={handleSimulateChat}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-bold text-slate-200 bg-slate-800 hover:bg-slate-750 border border-slate-700 transition-all"
            >
              <Smartphone className="w-4 h-4 text-emerald-400" />
              <span>Simulate Chat</span>
            </button>

            <button
              onClick={handleWhatsAppReserve}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-extrabold text-slate-950 bg-gradient-to-r from-emerald-400 to-emerald-300 hover:from-emerald-300 shadow-emeraldGlow transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950/20" />
              <span>Reserve on WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
