"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useDemoHotel } from "@/context/DemoHotelContext";
import { Camera, X, ChevronLeft, ChevronRight, Sparkles, Maximize2 } from "lucide-react";
import { GalleryItem } from "@/config/hotelData";

export default function ExperienceGallery() {
  const { config } = useDemoHotel();
  const { gallery, hotel } = config;

  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);

  if (!gallery || gallery.length === 0) return null;

  const filters = [
    { id: "all", label: "All Views" },
    { id: "rooms", label: "Rooms & Suites" },
    { id: "banquet", label: "Banquets & Lawns" },
    { id: "dining", label: "Dining & Rooftop" },
    { id: "property", label: "Property & Facade" },
  ];

  const filteredItems =
    activeFilter === "all"
      ? gallery
      : gallery.filter((item) => item.category === activeFilter);

  const activePhoto = activePhotoIdx !== null ? filteredItems[activePhotoIdx] : null;

  return (
    <section id="gallery" className="py-24 bg-slate-900/60 text-white relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Camera className="w-4 h-4" />
            <span>Visual Property Tour</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            The {hotel.shortName} Experience
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Explore authentic photos of our curated rooms, grand event lawns, dining pavilions, and tranquil spaces.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => {
                setActiveFilter(f.id);
                setActivePhotoIdx(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeFilter === f.id
                  ? "bg-emerald-400 text-slate-950 shadow-emeraldGlow"
                  : "bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id || index}
              onClick={() => setActivePhotoIdx(index)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer border border-slate-800 hover:border-emerald-400/60 shadow-lg hover:shadow-luxury transition-all duration-300 bg-slate-950"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {item.title}
                  </h4>
                  {item.description && (
                    <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="p-2 rounded-lg bg-slate-900/80 text-emerald-400 border border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activePhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
          <button
            onClick={() => setActivePhotoIdx(null)}
            className="absolute top-6 right-6 z-20 p-2.5 rounded-full bg-slate-900 text-slate-300 hover:text-white border border-slate-700"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev / Next Arrows */}
          {filteredItems.length > 1 && (
            <>
              <button
                onClick={() =>
                  setActivePhotoIdx((prev) =>
                    prev === 0 ? filteredItems.length - 1 : (prev || 0) - 1
                  )
                }
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/80 text-white hover:bg-slate-800 border border-slate-700 z-20"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() =>
                  setActivePhotoIdx((prev) =>
                    prev === filteredItems.length - 1 ? 0 : (prev || 0) + 1
                  )
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/80 text-white hover:bg-slate-800 border border-slate-700 z-20"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Modal Container */}
          <div className="relative max-w-4xl w-full bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={activePhoto.image}
                alt={activePhoto.title}
                fill
                className="object-contain bg-slate-950"
              />
            </div>
            <div className="p-6 border-t border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-xl font-bold text-white">
                  {activePhoto.title}
                </h3>
                {activePhoto.description && (
                  <p className="text-sm text-slate-400 mt-1">
                    {activePhoto.description}
                  </p>
                )}
              </div>
              <span className="text-xs text-slate-500">
                {(activePhotoIdx || 0) + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
