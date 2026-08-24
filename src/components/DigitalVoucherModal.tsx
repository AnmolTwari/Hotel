"use client";

import React from "react";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { X, Printer, Sparkles, CheckCircle2, QrCode, ShieldCheck, MapPin, Calendar, BedDouble, Users } from "lucide-react";
import { formatDisplayDate } from "@/utils/whatsapp";

export default function DigitalVoucherModal() {
  const { isVoucherOpen, voucherData, closeDigitalVoucher, config } = useDemoHotel();
  const { hotel } = config;

  if (!isVoucherOpen || !voucherData) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in print:p-0 print:bg-white">
      <div className="relative w-full max-w-2xl bg-slate-900 border-2 border-amber-400/50 rounded-3xl shadow-2xl overflow-hidden max-h-[95vh] flex flex-col text-white print:border-none print:shadow-none print:bg-white print:text-black">
        {/* Modal Top Bar (hidden during print) */}
        <div className="bg-slate-950 px-6 py-3 border-b border-slate-800 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Official Direct Booking Stay Pass</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500 hover:text-slate-950 text-xs font-bold transition-all border border-emerald-500/30"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={closeDigitalVoucher}
              className="p-1.5 rounded-full bg-slate-850 text-slate-400 hover:text-white border border-slate-700 transition-colors"
              aria-label="Close Voucher"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* The Printable Boarding Pass Luxury Voucher */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 print:bg-white print:text-black">
          {/* Voucher Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2 border-dashed border-amber-500/40">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-400 print:text-amber-700 block mb-1">
                ★ CONFIRMED DIRECT RESERVATION PASS
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-white print:text-black">
                {voucherData.hotelName || hotel.name}
              </h3>
              <p className="text-xs text-slate-400 print:text-slate-600 flex items-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                {voucherData.city || hotel.city} • Official Direct Guest Pass
              </p>
            </div>

            <div className="text-right sm:border-l sm:border-slate-800 sm:pl-6 print:border-slate-300">
              <span className="text-[10px] text-slate-400 print:text-slate-600 uppercase font-semibold block">
                Booking Reference
              </span>
              <span className="font-mono text-base font-extrabold text-emerald-400 print:text-emerald-700">
                {voucherData.bookingId}
              </span>
              <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 print:bg-emerald-100 print:text-emerald-800">
                0% OTA Fee Paid
              </span>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 print:border-slate-300 print:bg-slate-50">
            <div>
              <span className="text-[10px] font-semibold uppercase text-slate-400 print:text-slate-600 flex items-center gap-1 mb-1">
                <Calendar className="w-3 h-3 text-emerald-400" />
                Check-In
              </span>
              <span className="text-xs sm:text-sm font-bold text-white print:text-black block">
                {formatDisplayDate(voucherData.checkIn)}
              </span>
              <span className="text-[10px] text-emerald-400">From 12:00 PM</span>
            </div>

            <div>
              <span className="text-[10px] font-semibold uppercase text-slate-400 print:text-slate-600 flex items-center gap-1 mb-1">
                <Calendar className="w-3 h-3 text-amber-400" />
                Check-Out
              </span>
              <span className="text-xs sm:text-sm font-bold text-white print:text-black block">
                {formatDisplayDate(voucherData.checkOut)}
              </span>
              <span className="text-[10px] text-slate-400">By 11:00 AM ({voucherData.nights} N)</span>
            </div>

            <div>
              <span className="text-[10px] font-semibold uppercase text-slate-400 print:text-slate-600 flex items-center gap-1 mb-1">
                <BedDouble className="w-3 h-3 text-emerald-400" />
                Room Type
              </span>
              <span className="text-xs sm:text-sm font-bold text-white print:text-black truncate block">
                {voucherData.roomName}
              </span>
              <span className="text-[10px] text-slate-400">Guaranteed Allocated</span>
            </div>

            <div>
              <span className="text-[10px] font-semibold uppercase text-slate-400 print:text-slate-600 flex items-center gap-1 mb-1">
                <Users className="w-3 h-3 text-emerald-400" />
                Guests
              </span>
              <span className="text-xs sm:text-sm font-bold text-white print:text-black block">
                {voucherData.guests}
              </span>
              <span className="text-[10px] text-slate-400">Primary Guest</span>
            </div>
          </div>

          {/* Inclusions & QR Code Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center pt-2">
            <div className="sm:col-span-2 space-y-2">
              <span className="text-xs font-bold text-amber-400 print:text-amber-700 uppercase tracking-wider block">
                Direct Booker Privileges Included:
              </span>
              <div className="grid grid-cols-1 gap-1.5 text-xs text-slate-300 print:text-slate-700">
                {voucherData.inclusions.map((inc, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{inc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* QR Code Verification Box */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center flex flex-col items-center justify-center print:border-slate-300 print:bg-slate-100">
              <div className="p-2 bg-white rounded-xl text-slate-950 shadow-md">
                <QrCode className="w-16 h-16" />
              </div>
              <span className="text-[10px] text-slate-400 print:text-slate-600 font-mono mt-2 block">
                Scan at Front Desk Check-in
              </span>
            </div>
          </div>

          {/* Pricing & Footer Bar */}
          <div className="pt-4 border-t-2 border-dashed border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 print:border-slate-300">
            <div>
              <span className="text-xs text-slate-400 block">Total Tariff (All Taxes Incl.)</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-emerald-400 print:text-emerald-700">
                  ₹{voucherData.totalTariff.toLocaleString("en-IN")}
                </span>
                <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                  Direct Savings: ₹{voucherData.savings.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="text-right text-xs text-slate-400">
              <p>Direct Front Desk Support: <strong>{hotel.phone}</strong></p>
              <p className="text-[11px] text-emerald-400">Instant WhatsApp Verification</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
