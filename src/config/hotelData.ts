export interface RoomData {
  id: string;
  name: string;
  tagline: string;
  price: number;
  originalPrice: number;
  sizeSqFt: number;
  bedType: string;
  occupancy: string;
  keyAmenities: string[];
  allAmenities: string[];
  image: string;
  gallery: string[];
  badge?: string;
}

export interface AmenityData {
  id: string;
  title: string;
  description: string;
  iconName: "Wifi" | "Zap" | "Utensils" | "Car" | "ShieldCheck" | "Phone";
}

export interface TransitData {
  id: string;
  title: string;
  distance: string;
  duration: string;
  description: string;
  iconType: "train" | "bus" | "shopping";
}

export interface ReviewData {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  stayType: string;
  comment: string;
  verified: boolean;
}

export interface FAQData {
  question: string;
  answer: string;
}

export interface DiningItem {
  id: string;
  name: string;
  category: "Breakfast" | "Starters" | "Mains" | "Beverages" | "Desserts";
  price: number;
  description: string;
  image: string;
  isChefSpecial?: boolean;
  isVegetarian: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "rooms" | "banquet" | "dining" | "property";
  image: string;
  description?: string;
}

export interface HotelConfig {
  hotel: {
    name: string;
    shortName: string;
    tagline: string;
    subheadline: string;
    city: string;
    state: string;
    fullAddress: string;
    phone: string;
    phoneRaw: string;
    whatsappNumber: string; // International format without +, e.g. 919876543210
    email: string;
    googleRating: number;
    totalReviews: string;
    googleRatingBadgeText: string;
    googleMapsUrl: string;
    checkInTime: string;
    checkOutTime: string;
    frontDeskStatus: string;
    heroImages: string[];
  };
  directPerks: {
    title: string;
    highlight: string;
    description: string;
    icon: "ShieldCheck" | "Zap" | "Sparkles";
  }[];
  rooms: RoomData[];
  banquet: {
    title: string;
    subtitle: string;
    capacity: string;
    tagline: string;
    features: string[];
    eventTypes: string[];
    image: string;
    gallery: string[];
    startingPackage: string;
  };
  dining?: {
    restaurantName: string;
    timing: string;
    tagline: string;
    heroImage: string;
    signatureDishes: DiningItem[];
  };
  gallery?: GalleryItem[];
  amenities: AmenityData[];
  transit: TransitData[];
  reviews: ReviewData[];
  faqs: FAQData[];
}

/**
 * MASTER HOTEL CONFIGURATION
 * -------------------------------------------------------------
 * Swap property details, rates, WhatsApp number, and media here.
 * Changes reflect across the entire website instantly.
 */
export const HOTEL_CONFIG: HotelConfig = {
  hotel: {
    name: "The Royal Emerald Boutique Hotel & Banquets",
    shortName: "The Royal Emerald",
    tagline: "Regal Comfort Meets Effortless Direct Booking",
    subheadline:
      "Experience hand-crafted boutique hospitality in the heart of the city. Book directly on WhatsApp for lowest guaranteed rates, zero commission markups, and instant confirmation.",
    city: "Jaipur",
    state: "Rajasthan",
    fullAddress: "Plot 42, Heritage Boulevard, C-Scheme, Jaipur, Rajasthan 302001",
    phone: "+91 98765 43210",
    phoneRaw: "+919876543210",
    whatsappNumber: "919876543210",
    email: "frontdesk@royalemeraldhotel.com",
    googleRating: 4.8,
    totalReviews: "240+ Verified Reviews",
    googleRatingBadgeText: "Rated 4.8 ★ on Google with 240+ Verified Reviews",
    googleMapsUrl: "https://maps.google.com/?q=Jaipur+Boutique+Hotel",
    checkInTime: "12:00 PM",
    checkOutTime: "11:00 AM",
    frontDeskStatus: "Front Desk Live • Avg. response 2 mins",
    heroImages: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80",
    ],
  },

  directPerks: [
    {
      title: "Zero Commission Markup",
      highlight: "Lowest Guaranteed Rate",
      description:
        "Save 20% to 30% that online travel portals (OTAs) charge in middleman commissions. You pay the pure, direct front-desk tariff.",
      icon: "ShieldCheck",
    },
    {
      title: "Instant WhatsApp Confirmation",
      highlight: "Direct Front Desk Chat",
      description:
        "No waiting for email vouchers or portal sync delays. Receive your confirmed booking voucher and room block directly on WhatsApp.",
      icon: "Zap",
    },
    {
      title: "Priority Early Check-In",
      highlight: "VIP Direct Guest Privilege",
      description:
        "Direct bookers receive priority room allocation, complimentary early check-in & late checkout (subject to availability).",
      icon: "Sparkles",
    },
  ],

  rooms: [
    {
      id: "standard-ac",
      name: "Standard Deluxe AC Room",
      tagline: "Crisp, cozy and quiet boutique stay tailored for solo travellers & couples",
      price: 2499,
      originalPrice: 3499,
      sizeSqFt: 240,
      bedType: "Queen Comfort Bed",
      occupancy: "2 Adults, 1 Child",
      badge: "Best Value",
      keyAmenities: [
        "Quiet Inverter AC",
        "High-Speed 100 Mbps Wi-Fi",
        "43\" 4K Smart TV",
        "Attached Designer Bath",
      ],
      allAmenities: [
        "Queen Comfort Spring Mattress",
        "Inverter Split Air Conditioning",
        "High-Speed 100 Mbps Wi-Fi",
        "43\" 4K Smart TV with OTT Apps",
        "Ensuite Bathroom with 24/7 Hot Shower",
        "Electric Kettle with Tea/Coffee Kit",
        "Work Desk & Ergonomic Chair",
        "Daily Fresh Linen & Housekeeping",
      ],
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      id: "super-deluxe",
      name: "Super Deluxe Heritage Room",
      tagline: "Spacious boutique suite with artisanal wood finish & private sit-out balcony",
      price: 3499,
      originalPrice: 4999,
      sizeSqFt: 360,
      bedType: "King Royal Bed",
      occupancy: "2 Adults, 2 Children",
      badge: "Most Popular",
      keyAmenities: [
        "Private Sit-Out Balcony",
        "Complimentary Breakfast",
        "Mini Bar & Kettle",
        "Luxury Bath Amenities",
      ],
      allAmenities: [
        "King Royal Orthopedic Mattress",
        "Private Balcony with City/Courtyard View",
        "Complimentary Chef's Breakfast",
        "Mini Refrigerator & Beverage Station",
        "50\" Ultra HD Smart TV",
        "Rain Shower with Herbal Toiletries",
        "In-Room Electronic Digital Safe",
        "Plush Bathrobes & Soft Slippers",
      ],
      image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      id: "family-suite",
      name: "Royal Family Suite & Living",
      tagline: "Grand multi-room sanctuary with separate lounge area and supreme privacy",
      price: 5499,
      originalPrice: 7999,
      sizeSqFt: 560,
      bedType: "1 King + 1 Queen Bed",
      occupancy: "4 Adults, 2 Children",
      badge: "Luxury Choice",
      keyAmenities: [
        "Separate Living Lounge",
        "2 Attached Bathrooms",
        "Express Room Service",
        "Free High-Speed Wi-Fi",
      ],
      allAmenities: [
        "Master Bedroom + Connected Living Lounge",
        "Two Independent Ensuite Luxury Bathrooms",
        "Two 55\" 4K Smart LED TVs",
        "Complimentary Breakfast Buffet for All",
        "Mini Bar & Gourmet Coffee Machine",
        "Plush Sofa-cum-Bed & Lounge Seating",
        "Exclusive Express In-Room Dining Service",
        "Dedicated Luggage & Wardrobe Area",
      ],
      image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      ],
    },
  ],

  banquet: {
    title: "The Emerald Imperial Banquet & Marriage Lawn",
    subtitle: "Magnificent Venues for Grand Celebrations & Prestigious Events",
    capacity: "Up to 400 Guests",
    tagline:
      "Host picture-perfect weddings, royal ring ceremonies, milestone anniversaries, and high-impact corporate conclaves with end-to-end hospitality.",
    startingPackage: "Custom Menus & Per-Plate Packages Available",
    features: [
      "Centrally Air-Conditioned Pillarless Hall (200+ Guests)",
      "Lush Open-Air Green Lawn with Fairy Lights (400 Guests)",
      "In-House Masterchef Live Multi-Cuisine Catering Kitchen",
      "Dedicated Air-Conditioned Bridal & Groom Green Rooms",
      "Complimentary Valet Parking for 80+ Vehicles",
      "HD Projectors, Stage, Acoustics & Mood Lighting Setup",
    ],
    eventTypes: [
      "Weddings & Receptions",
      "Ring Ceremonies & Roka",
      "Corporate Conferences & Seminars",
      "Birthday & Anniversary Galas",
    ],
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
    ],
  },

  amenities: [
    {
      id: "wifi",
      title: "Free High-Speed Wi-Fi",
      description: "Dedicated 100 Mbps optical fiber network with seamless coverage across all rooms, dining, and lawn.",
      iconName: "Wifi",
    },
    {
      id: "power",
      title: "24/7 Heavy Power Backup",
      description: "100% uninterrupted power supply with silent industrial generator backup for zero downtime.",
      iconName: "Zap",
    },
    {
      id: "dining",
      title: "In-House Multi-Cuisine Dining",
      description: "Savor authentic regional Rajasthani dishes, North Indian delicacies, and continental breakfast.",
      iconName: "Utensils",
    },
    {
      id: "parking",
      title: "Secure On-Site Parking",
      description: "Gated parking compound with 24-hour security personnel and full HD CCTV surveillance.",
      iconName: "Car",
    },
    {
      id: "housekeeping",
      title: "Daily Sanitized Housekeeping",
      description: "Spotless room turnover, fresh crisp cotton linens, and sanitized toiletries on demand.",
      iconName: "ShieldCheck",
    },
    {
      id: "desk",
      title: "24/7 Front Desk & Concierge",
      description: "Warm round-the-clock front desk team ready for check-in, cab bookings, and local sightseeing guidance.",
      iconName: "Phone",
    },
  ],

  transit: [
    {
      id: "railway",
      title: "Jaipur Junction Railway Station",
      distance: "3.2 km",
      duration: "8 mins drive",
      description: "Quick direct cab or auto ride. Front desk can arrange scheduled station pick & drop.",
      iconType: "train",
    },
    {
      id: "bus",
      title: "Central Bus Stand (Sindhi Camp)",
      distance: "2.8 km",
      duration: "7 mins drive",
      description: "Smooth connectivity to intercity express volvo buses and state transport terminals.",
      iconType: "bus",
    },
    {
      id: "market",
      title: "MI Road & Main City Market",
      distance: "1.5 km",
      duration: "4 mins drive / 12 mins walk",
      description: "Immediate access to prime shopping arcades, handicraft bazaars, cafes, and heritage monuments.",
      iconType: "shopping",
    },
  ],

  reviews: [
    {
      id: "rev-1",
      name: "Rohit & Priya Sharma",
      location: "New Delhi",
      rating: 5,
      date: "August 2026",
      stayType: "Couples Holiday",
      comment:
        "Booking directly via WhatsApp saved us almost ₹1,200 per night compared to MakeMyTrip! The front desk replied within 1 minute, sent the confirmation PDF immediately, and gave us early check-in without fuss. The room was spotless and breakfast was delicious.",
      verified: true,
    },
    {
      id: "rev-2",
      name: "Vikram Singhania",
      location: "Mumbai",
      rating: 5,
      date: "July 2026",
      stayType: "Corporate Guest",
      comment:
        "The best boutique hotel experience in Jaipur. High-speed Wi-Fi worked flawlessly for my Zoom meetings, power backup was instant, and the staff is exceptionally courteous. Will definitely stay here again on my next business trip.",
      verified: true,
    },
    {
      id: "rev-3",
      name: "Meenakshi Agarwal",
      location: "Ahmedabad",
      rating: 5,
      date: "August 2026",
      stayType: "Family Vacation",
      comment:
        "We booked the Royal Family Suite for our family of 5. The two separate bathrooms and spacious living room made our 4-day vacation so comfortable. Highly recommend reaching out directly to the hotel manager on WhatsApp!",
      verified: true,
    },
  ],

  faqs: [
    {
      question: "Why should I book directly via WhatsApp instead of OTA apps?",
      answer:
        "When you book directly with us, you bypass the 20-30% middleman commission charged by portals like Booking.com and MakeMyTrip. This allows us to pass 100% of the savings to you with guaranteed lowest prices, complimentary early check-in priority, and zero cancellation fees for genuine date reschedules.",
    },
    {
      question: "How does the WhatsApp direct reservation work?",
      answer:
        "Select your dates and preferred room on our website and click 'Direct WhatsApp Booking'. A structured message opens in your WhatsApp with your exact dates. Our front desk reviews room availability instantly, shares your booking voucher, and accepts direct UPI/Card advance payment.",
    },
    {
      question: "Can I customize catering and decor for the banquet & marriage lawn?",
      answer:
        "Yes! We offer fully customizable per-plate catering menus (Pure Veg & Multi-Cuisine options) along with stage, sound, and floral decoration packages tailored to your guest count and budget.",
    },
    {
      question: "What are the standard Check-in and Check-out timings?",
      answer:
        "Our standard check-in is at 12:00 PM and check-out is at 11:00 AM. Direct WhatsApp guests receive priority allocation for complimentary early check-in or late check-out based on availability.",
    },
  ],
};
