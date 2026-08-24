"use client";

import React, { useState } from "react";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { HelpCircle, ChevronDown, MessageCircle } from "lucide-react";
import { createDirectFrontDeskWhatsAppUrl } from "@/utils/whatsapp";

export default function FAQSection() {
  const { config } = useDemoHotel();
  const { faqs, hotel } = config;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-slate-900/60 border-t border-slate-800 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            Frequently Asked Questions
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Direct Booking & Hotel Policies
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Everything you need to know about reserving directly and enjoying your stay at {hotel.name}.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "bg-slate-950/90 border-emerald-500/50 shadow-md"
                    : "bg-slate-950/50 border-slate-800 hover:border-slate-700"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-4 px-6 flex items-center justify-between text-left gap-4 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-base sm:text-lg font-semibold text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-emerald-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 border-t border-slate-800/80 text-sm sm:text-base text-slate-300 leading-relaxed animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Extra Question Help */}
        <div className="mt-10 p-6 rounded-2xl bg-slate-950 border border-slate-800 text-center sm:flex sm:items-center sm:justify-between">
          <div className="text-left mb-4 sm:mb-0">
            <h3 className="font-bold text-white text-base">Have a custom question or group query?</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Our front desk manager is ready to assist you right away.
            </p>
          </div>

          <a
            href={createDirectFrontDeskWhatsAppUrl(`Hi! I have a question regarding booking details at ${hotel.name}.`, config)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-all shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-slate-950/20" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
