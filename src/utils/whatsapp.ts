import { HOTEL_CONFIG, HotelConfig } from "@/config/hotelData";

export interface BookingInquiryParams {
  checkIn: string;
  checkOut: string;
  roomName: string;
  guests: string;
  pricePerNight?: number;
  originalPrice?: number;
  customNote?: string;
}

export interface BanquetInquiryParams {
  eventType: string;
  eventDate?: string;
  guestCount?: string;
  contactName?: string;
  customNote?: string;
}

export interface DiningInquiryParams {
  restaurantName: string;
  dishName?: string;
  guestCount?: string;
  timeSlot?: string;
  date?: string;
}

/**
 * Calculates number of nights between two date strings (YYYY-MM-DD)
 */
export function calculateNights(checkInStr: string, checkOutStr: string): number {
  if (!checkInStr || !checkOutStr) return 1;
  const inDate = new Date(checkInStr);
  const outDate = new Date(checkOutStr);
  const diffTime = outDate.getTime() - inDate.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 1;
}

/**
 * Formats YYYY-MM-DD into human readable "DD MMM YYYY" (e.g. 24 Aug 2026)
 */
export function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return "";
  try {
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      const year = parseInt(parts[0]);
      const month = parseInt(parts[1]) - 1;
      const day = parseInt(parts[2]);
      const date = new Date(year, month, day);
      return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    }
    return dateStr;
  } catch {
    return dateStr;
  }
}

/**
 * Builds structured direct WhatsApp booking URL for rooms
 */
export function createRoomBookingWhatsAppUrl(
  params: BookingInquiryParams,
  configOverride?: HotelConfig
): string {
  const config = configOverride || HOTEL_CONFIG;
  const { hotel } = config;
  const nights = calculateNights(params.checkIn, params.checkOut);
  const checkInFormatted = formatDisplayDate(params.checkIn) || "As per inquiry";
  const checkOutFormatted = formatDisplayDate(params.checkOut) || "As per inquiry";

  let priceLine = "";
  if (params.pricePerNight) {
    const totalEst = params.pricePerNight * nights;
    priceLine = `\n💰 *Direct Tariff:* ₹${params.pricePerNight.toLocaleString("en-IN")}/night (Est. ₹${totalEst.toLocaleString("en-IN")} for ${nights} ${nights === 1 ? "night" : "nights"})\n⚡ *Benefit:* Zero OTA Commission & Direct Front-Desk Priority`;
  }

  const message = [
    `🛎️ *DIRECT ROOM RESERVATION INQUIRY*`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `🏨 *Hotel:* ${hotel.name}`,
    `📍 *Location:* ${hotel.city}, ${hotel.state}`,
    ``,
    `🛏️ *Room Category:* ${params.roomName}`,
    `📅 *Check-In:* ${checkInFormatted}`,
    `📅 *Check-Out:* ${checkOutFormatted} (${nights} ${nights === 1 ? "Night" : "Nights"})`,
    `👥 *Guests:* ${params.guests}`,
    priceLine,
    `━━━━━━━━━━━━━━━━━━━━`,
    `_Hello Front Desk! I am inquiring directly via your official website. Please confirm availability, best direct rate, and payment details to confirm our booking._`,
    params.customNote ? `\n💬 *Special Note:* ${params.customNote}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const cleanPhone = (hotel.whatsappNumber || "919876543210").replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds structured WhatsApp URL for Banquet and Lawn Event Inquiries
 */
export function createBanquetInquiryWhatsAppUrl(
  params: BanquetInquiryParams,
  configOverride?: HotelConfig
): string {
  const config = configOverride || HOTEL_CONFIG;
  const { hotel, banquet } = config;
  const eventDateFormatted = params.eventDate
    ? formatDisplayDate(params.eventDate)
    : "Date to be discussed";

  const message = [
    `🎉 *BANQUET & EVENT BOOKING INQUIRY*`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `🏨 *Venue:* ${banquet.title}`,
    `📍 *Hotel:* ${hotel.name}, ${hotel.city}`,
    ``,
    `🎪 *Event Type:* ${params.eventType}`,
    `📅 *Tentative Date:* ${eventDateFormatted}`,
    `👥 *Expected Guests:* ${params.guestCount || "100 - 300 Guests"}`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `_Hello Banquets Manager! I am inquiring directly from your website for event dates and catering packages. Please share package brochures, per-plate menus, and availability._`,
    params.customNote ? `\n💬 *Notes:* ${params.customNote}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const cleanPhone = (hotel.whatsappNumber || "919876543210").replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds structured WhatsApp URL for Dining / Table Reservations
 */
export function createDiningInquiryWhatsAppUrl(
  params: DiningInquiryParams,
  configOverride?: HotelConfig
): string {
  const config = configOverride || HOTEL_CONFIG;
  const { hotel } = config;

  const message = [
    `🍽️ *TABLE & DINING RESERVATION INQUIRY*`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `🏨 *Hotel:* ${hotel.name}`,
    `📍 *Restaurant:* ${params.restaurantName}`,
    params.dishName ? `🍲 *Signature Dish Inquired:* ${params.dishName}` : "",
    params.guestCount ? `👥 *Guests:* ${params.guestCount}` : "",
    params.timeSlot ? `⏰ *Time Slot:* ${params.timeSlot}` : "",
    params.date ? `📅 *Date:* ${params.date}` : "",
    `━━━━━━━━━━━━━━━━━━━━`,
    `_Hello Dining Team! I would like to reserve a table / order room dining service directly from your menu._`,
  ]
    .filter(Boolean)
    .join("\n");

  const cleanPhone = (hotel.whatsappNumber || "919876543210").replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * General instant front desk chat link
 */
export function createDirectFrontDeskWhatsAppUrl(
  customMessage?: string,
  configOverride?: HotelConfig
): string {
  const config = configOverride || HOTEL_CONFIG;
  const { hotel } = config;
  const defaultMsg = `👋 *Hi Front Desk team (${hotel.shortName})!* I am visiting your official website and would like to inquire about room reservations / banquet availability.`;
  const text = customMessage || defaultMsg;
  const cleanPhone = (hotel.whatsappNumber || "919876543210").replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}
