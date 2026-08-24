"use client";

import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BookingBar from "@/components/BookingBar";
import TrustPerks from "@/components/TrustPerks";
import RoomsSection from "@/components/RoomsSection";
import BanquetSection from "@/components/BanquetSection";
import RoiCalculatorSection from "@/components/RoiCalculatorSection";
import DiningSection from "@/components/DiningSection";
import ExperienceGallery from "@/components/ExperienceGallery";
import AmenitiesGrid from "@/components/AmenitiesGrid";
import TransitGrid from "@/components/TransitGrid";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import MobileStickyCTA from "@/components/MobileStickyCTA";
import PitchDemoControls from "@/components/PitchDemoControls";
import WhatsAppSimulatorModal from "@/components/WhatsAppSimulatorModal";
import DigitalVoucherModal from "@/components/DigitalVoucherModal";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-slate-950 text-white selection:bg-emerald-500 selection:text-slate-950 font-sans">
      {/* 1. Client Pitch Presentation Controls & Floating Deck */}
      <PitchDemoControls />

      {/* 2. Sticky Luxury Navigation Header */}
      <Header />

      {/* 3. High-Impact Hero Section */}
      <Hero />

      {/* 4. Floating Interactive Booking Bar */}
      <BookingBar />

      {/* 5. Direct Booking Perks (3-Card Trust Grid) */}
      <TrustPerks />

      {/* 6. Rooms & Accommodations Showcase (3-Column Grid) */}
      <RoomsSection />

      {/* 7. Banquet & Marriage Lawn Showcase + Interactive Quote Estimator */}
      <BanquetSection />

      {/* 8. Interactive OTA Commission Savings & ROI Calculator */}
      <RoiCalculatorSection />

      {/* 9. Gourmet Dining & Rooftop Experience Showcase */}
      <DiningSection />

      {/* 10. Filterable Experience & Room Photo Gallery */}
      <ExperienceGallery />

      {/* 11. Property Amenities Grid */}
      <AmenitiesGrid />

      {/* 12. Transit & Connectivity */}
      <TransitGrid />

      {/* 13. Guest Testimonials & Social Proof */}
      <TestimonialsSection />

      {/* 14. Direct Booking FAQs Accordion */}
      <FAQSection />

      {/* 15. Comprehensive Footer */}
      <Footer />

      {/* 16. Persistent Mobile Sticky Action Bar */}
      <MobileStickyCTA />

      {/* 17. Interactive WhatsApp Chat Flow Simulator Modal */}
      <WhatsAppSimulatorModal />

      {/* 18. Luxury Printable Digital Stay Pass Voucher Modal */}
      <DigitalVoucherModal />
    </main>
  );
}
