"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { HotelConfig, HOTEL_CONFIG } from "@/config/hotelData";
import { DEMO_PRESETS, DemoPreset } from "@/config/demoPresets";
import { BookingInquiryParams } from "@/utils/whatsapp";

export interface DigitalVoucherData {
  bookingId: string;
  guestName: string;
  guestPhone: string;
  hotelName: string;
  city: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: string;
  totalTariff: number;
  savings: number;
  qrCodeUrl?: string;
  inclusions: string[];
}

interface DemoHotelContextType {
  activePresetId: string;
  activePreset: DemoPreset;
  config: HotelConfig;
  setPreset: (presetId: string) => void;
  updateCustomHotel: (updates: Partial<HotelConfig["hotel"]>) => void;
  resetToPreset: () => void;
  
  // WhatsApp Simulator Modal Controls
  isSimulatorOpen: boolean;
  simulatorParams: BookingInquiryParams | null;
  openWhatsAppSimulator: (params?: BookingInquiryParams) => void;
  closeWhatsAppSimulator: () => void;

  // Digital Voucher Modal Controls
  isVoucherOpen: boolean;
  voucherData: DigitalVoucherData | null;
  openDigitalVoucher: (data?: Partial<DigitalVoucherData>) => void;
  closeDigitalVoucher: () => void;

  // Pitch Deck Controls
  isPitchDeckOpen: boolean;
  setIsPitchDeckOpen: (open: boolean) => void;
}

const DemoHotelContext = createContext<DemoHotelContextType | undefined>(undefined);

export function DemoHotelProvider({ children }: { children: React.ReactNode }) {
  const [activePresetId, setActivePresetId] = useState<string>("jaipur-heritage");
  const [currentConfig, setCurrentConfig] = useState<HotelConfig>(
    DEMO_PRESETS[0]?.config || HOTEL_CONFIG
  );

  // Modal States
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [simulatorParams, setSimulatorParams] = useState<BookingInquiryParams | null>(null);

  const [isVoucherOpen, setIsVoucherOpen] = useState(false);
  const [voucherData, setVoucherData] = useState<DigitalVoucherData | null>(null);

  const [isPitchDeckOpen, setIsPitchDeckOpen] = useState(false);

  const activePreset =
    DEMO_PRESETS.find((p) => p.id === activePresetId) || DEMO_PRESETS[0];

  const setPreset = (presetId: string) => {
    const found = DEMO_PRESETS.find((p) => p.id === presetId);
    if (found) {
      setActivePresetId(presetId);
      setCurrentConfig(JSON.parse(JSON.stringify(found.config)));
    }
  };

  const updateCustomHotel = (updates: Partial<HotelConfig["hotel"]>) => {
    setCurrentConfig((prev) => ({
      ...prev,
      hotel: {
        ...prev.hotel,
        ...updates,
      },
    }));
  };

  const resetToPreset = () => {
    if (activePreset) {
      setCurrentConfig(JSON.parse(JSON.stringify(activePreset.config)));
    }
  };

  const openWhatsAppSimulator = (params?: BookingInquiryParams) => {
    const defaultParams: BookingInquiryParams = {
      checkIn: new Date().toISOString().split("T")[0],
      checkOut: new Date(Date.now() + 86400000).toISOString().split("T")[0],
      roomName: currentConfig.rooms[0]?.name || "Standard Deluxe Room",
      guests: "2 Adults, 0 Children",
      pricePerNight: currentConfig.rooms[0]?.price || 2499,
      originalPrice: currentConfig.rooms[0]?.originalPrice || 3499,
      customNote: "Inquiring about early check-in & best direct tariff.",
    };
    setSimulatorParams(params || defaultParams);
    setIsSimulatorOpen(true);
  };

  const closeWhatsAppSimulator = () => {
    setIsSimulatorOpen(false);
  };

  const openDigitalVoucher = (customData?: Partial<DigitalVoucherData>) => {
    const checkInDate = new Date().toISOString().split("T")[0];
    const checkOutDate = new Date(Date.now() + 86400000 * 2).toISOString().split("T")[0];
    const room = currentConfig.rooms[0];
    const defaultVoucher: DigitalVoucherData = {
      bookingId: `BK-${Math.floor(100000 + Math.random() * 900000)}`,
      guestName: "Priya & Rohit Sharma",
      guestPhone: "+91 98111 22334",
      hotelName: currentConfig.hotel.name,
      city: currentConfig.hotel.city,
      roomName: room?.name || "Super Deluxe Heritage Room",
      checkIn: checkInDate,
      checkOut: checkOutDate,
      nights: 2,
      guests: "2 Adults",
      totalTariff: (room?.price || 3499) * 2,
      savings: ((room?.originalPrice || 4999) - (room?.price || 3499)) * 2,
      inclusions: [
        "Complimentary Chef's Breakfast",
        "VIP Priority Early Check-In (11:00 AM)",
        "Zero OTA Commission Direct Guarantee",
        "Free High-Speed Wi-Fi & Parking",
      ],
      ...customData,
    };
    setVoucherData(defaultVoucher);
    setIsVoucherOpen(true);
  };

  const closeDigitalVoucher = () => {
    setIsVoucherOpen(false);
  };

  return (
    <DemoHotelContext.Provider
      value={{
        activePresetId,
        activePreset,
        config: currentConfig,
        setPreset,
        updateCustomHotel,
        resetToPreset,
        isSimulatorOpen,
        simulatorParams,
        openWhatsAppSimulator,
        closeWhatsAppSimulator,
        isVoucherOpen,
        voucherData,
        openDigitalVoucher,
        closeDigitalVoucher,
        isPitchDeckOpen,
        setIsPitchDeckOpen,
      }}
    >
      {children}
    </DemoHotelContext.Provider>
  );
}

export function useDemoHotel() {
  const context = useContext(DemoHotelContext);
  if (!context) {
    throw new Error("useDemoHotel must be used within a DemoHotelProvider");
  }
  return context;
}
