"use client";

import React, { useState } from "react";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { X, Sparkles, Calendar, Users, MessageCircle, PartyPopper } from "lucide-react";
import { createBanquetInquiryWhatsAppUrl, formatDisplayDate } from "@/utils/whatsapp";

interface BanquetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BanquetModal({ isOpen, onClose }: BanquetModalProps) {
  const { config } = useDemoHotel();
  const { banquet, hotel } = config;
  const [eventType, setEventType] = useState(banquet.eventTypes[0] || "Weddings & Receptions");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("150 - 250 Guests");
  const [customNote, setCustomNote] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = createBanquetInquiryWhatsAppUrl(
      {
        eventType,
        eventDate,
        guestCount,
        customNote,
      },
      config
    );
    window.open(url, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 text-white">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close Banquet Inquiry Modal"
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/80 text-slate-300 hover:text-white border border-slate-700 hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
          <PartyPopper className="w-4 h-4" />
          <span>Banquet & Marriage Lawn Inquiry</span>
        </div>
        <h3 className="font-serif text-2xl font-bold text-white mb-1">Check Event Dates & Rates</h3>
        <p className="text-slate-400 text-xs sm:text-sm mb-6">
          Connect directly with {hotel.shortName} banquet manager on WhatsApp for custom menus, stage decor & dates.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Event Type */}
          <div>
            <label
              htmlFor="banquet-event-type"
              className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Event Type
            </label>
            <select
              id="banquet-event-type"
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-400"
            >
              {banquet.eventTypes.map((type, i) => (
                <option key={i} value={type}>
                  {type}
                </option>
              ))}
              <option value="Other Special Celebration">Other Special Celebration</option>
            </select>
          </div>

          {/* Tentative Date */}
          <div>
            <label
              htmlFor="banquet-tentative-date"
              className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-emerald-400" />
              Tentative Event Date
            </label>
            <input
              id="banquet-tentative-date"
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-400 [color-scheme:dark]"
            />
            {eventDate && (
              <span className="text-xs text-slate-400 block mt-1">
                Selected Date: {formatDisplayDate(eventDate)}
              </span>
            )}
          </div>

          {/* Guest Count */}
          <div>
            <label
              htmlFor="banquet-guest-count"
              className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5"
            >
              <Users className="w-3.5 h-3.5 text-emerald-400" />
              Expected Guest Count
            </label>
            <select
              id="banquet-guest-count"
              value={guestCount}
              onChange={(e) => setGuestCount(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-400"
            >
              <option value="50 - 100 Guests">50 - 100 Guests (Intimate Gathering)</option>
              <option value="100 - 200 Guests">100 - 200 Guests (Medium Event / Hall)</option>
              <option value="200 - 350 Guests">200 - 350 Guests (Large Wedding / Lawn)</option>
              <option value="350 - 450+ Guests">350 - 450+ Guests (Grand Gala Lawn + Hall)</option>
            </select>
          </div>

          {/* Custom Note */}
          <div>
            <label
              htmlFor="banquet-custom-note"
              className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5"
            >
              Additional Requests (Catering, Rooms, Decor)
            </label>
            <textarea
              id="banquet-custom-note"
              rows={2}
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="e.g. Need per-plate quotes for 200 pax + 10 guest rooms."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400 resize-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-extrabold text-slate-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 shadow-goldGlow transition-all duration-200"
          >
            <MessageCircle className="w-4 h-4 fill-slate-950/20" />
            <span>Send Banquet Inquiry on WhatsApp</span>
          </button>
        </form>
      </div>
    </div>
  );
}
