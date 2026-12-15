import type { Studio } from "@/types/studio";

export interface GalleryImage {
  url: string;
  alt: string;
}

export interface Amenity {
  label: string;
  icon: string;
}

export interface Review {
  author: string;
  initials: string;
  role: string;
  date: string;
  rating: number;
  text: string;
}

/** Rich detail view-model — overrides the API's string fields with rich ones. */
export interface StudioDetail extends Omit<Studio, "amenities" | "overview"> {
  subtitle: string;
  city: string;
  state: string;
  verified: boolean;
  instantBook: boolean;
  host: {
    name: string;
    initials: string;
    verified: boolean;
    responseTime: string;
    bio: string;
  };
  specs: {
    maxCapacity: string;
    area: string;
    ceiling: string;
    power: string;
  };
  overview: string[];
  gallery: GalleryImage[];
  amenities: Amenity[];
  reviews: Review[];
  reviewSummary: {
    average: number;
    total: number;
  };
  securityDeposit: number;
}

export const STUDIO_DETAILS: Record<string, StudioDetail> = {
  "1": {
    _id: "1",
    title: "Luminary Cyc Loft",
    subtitle: "2,400 sq ft Cyclorama & Daylight Loft",
    category: "Photo Studios",
    hourlyRate: 145,
    rating: 4.9,
    reviewCount: 48,
    location: "Arts District, Los Angeles",
    city: "Los Angeles",
    state: "CA",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrCdQteKUYtBdYLwo7Dul983Px7ZeQYXuHIFW_UAH8bAazDNScBaPlJSgvdELXtKEAJipiRxUJmEkEf4l9EEBteHfQP4MI4RBpJBgdyBkq9gVHadUHujx2D4qyLhX4fZUCgKygOBXFa5WUKlcm4FhWS9IMCGa3ps41NEtIa2EPfxh5LCSWGHVv52c22I9r-QT7Qserfj2HUOAWvUmO3u4aFC1X6X9ql0GAv6kqb0TdxGB-0tm9A5y5u5XaiLu3bN",
    spec: "2,400 sq ft",
    maxCapacity: 25,
    featured: true,
    verified: true,
    instantBook: true,
    securityDeposit: 200,
    host: {
      name: "Marcus Vance",
      initials: "MV",
      verified: true,
      responseTime: "Responds within 15 mins",
      bio: "Commercial DP and studio owner with 12 years running stages in Downtown LA. Our on-site stage manager assists every crew with freight load-in, power distribution, and house grip setup.",
    },
    specs: {
      maxCapacity: "25 Crew",
      area: "2,400 sq ft",
      ceiling: "16 ft",
      power: "200A 3-Phase",
    },
    overview: [
      "Luminary Cyc Loft anchors on a freshly painted 20×20 ft two-wall cyclorama with a 16-foot clear ceiling, giving fashion, automotive, and commercial crews clean, shadow-free sweeps. North-facing industrial steel windows flood the stage with soft daylight until sunset, while motorized blackout shades seal the room for full strobe or cinema lighting control in under 30 seconds.",
      "Direct street-level access leads straight into a 10,000-lb freight elevator opening onto our polished concrete bay. Every hourly booking includes our house grip package (six C-stands, 12 sandbags, apple boxes, and V-flats), a private green room with two illuminated makeup stations, and 200A 3-phase cam-lok tie-in for heavy HMI or LED arrays.",
    ],
    gallery: [
      {
        url: "https://lh3.googleusercontent.com/aida/ALJJyrCdQteKUYtBdYLwo7Dul983Px7ZeQYXuHIFW_UAH8bAazDNScBaPlJSgvdELXtKEAJipiRxUJmEkEf4l9EEBteHfQP4MI4RBpJBgdyBkq9gVHadUHujx2D4qyLhX4fZUCgKygOBXFa5WUKlcm4FhWS9IMCGa3ps41NEtIa2EPfxh5LCSWGHVv52c22I9r-QT7Qserfj2HUOAWvUmO3u4aFC1X6X9ql0GAv6kqb0TdxGB-0tm9A5y5u5XaiLu3bN",
        alt: "Main cyclorama stage with model and photographer",
      },
      {
        url: "https://lh3.googleusercontent.com/aida/ALJJyrCoXS3YPPdBxoL5WXhcfWF0mSYWBteNN-jXszdU6JWdmzEDIFJ84hj1L96_8B_Z5wvALcw_IVCslkaOgEmY4rJR9Wm3keCaOOeOUZmaWvrDSSn60yNWaeyM7M190lUzePgn-rTUY6EPkA2QxxYD4g4cPw2h3Lyb0KR1AwFGsqt16VCe998RlepecrsCoKhp7jUnGf7nF7sRTBJ1Iqw3eTcB7Y6Ps0A8KSG4n0We8Lp63uDYyB6eh3uwq8I",
        alt: "Lighting equipment setup on cyc wall",
      },
      {
        url: "https://lh3.googleusercontent.com/aida/ALJJyrDgrJsarysMoPpvbjZRGJ9hCYXuBl6CqnILpR26d6AMhZzRLoDoYel2QyaUdGbcjcjKInOARxQQpXM3FDfRnqDI71G5OH3uBVvXBE_EZarGlUzzZJBUP9buDO_9h08jLGjkpiTsr_uFhOwsn-HnJM-uTnvMZwww_bZSVI4YOs2U9AgGa5PyzfrKU9VXLWzwXIBKQnTQMTUaSW8vsMo56Q22VwFfYfl_ZoK-Kwp_Yc-IUSjkl9SkcNPAFWOFWnqQ",
        alt: "Industrial windows and natural light",
      },
      {
        url: "https://lh3.googleusercontent.com/aida/ALJJyrBt2Ssr7eP3kBz7zpUMo4AS88-ii-J7DrnipnlKZwbHY4vJ3OvOS1x9RYpjYkBjkqNIcBTUlKj_wgLUhWFuoP_tLoHA6XXRU361WxrekYGpkfRrF6fsWg8ojGB5lMQxD1kSRGa-hugby8eN6TAxBjZQ7dIb8CmSFdAcFjbtk0lHwQnXotFSKgpLG8qOqeLtt9GaObm4zn8_utVGHuTQK4R115B5e7sQp8i4RFTYzeidvzve-bbSqyYrbIpPMg",
        alt: "Green room and makeup station",
      },
      {
        url: "https://lh3.googleusercontent.com/aida/ALJJyrCzpLQVKXeh1RO_9TKhQPQVW7a_8hELjABAotgtRF4LTOyn-ghjAD6GQx7lxA3qmWUpoYyWnMC0l6ObwykRdH9cedDi1-aKbYIVixlLF0HpjQMVbw-frl6M9_jzT0GbGTko0YmwXnhIn6K1jNVrVBxQEzSloFjdyUhC_62vLLftDvr66IYrI6uW8Jpc6Pb5iycGD8xV1d3-WibY0FHDmKByfa0TZnyf1pwoNW8vDE-uTNKrPrYC10LASNVh2_Y",
        alt: "Wardrobe and styling area",
      },
      {
        url: "https://lh3.googleusercontent.com/aida/ALJJyrDY0zycg8PxrAyKGjKWCEC_AoPzcDsvuk4eLyWSZUBfeXbTDvwzFWRbS5onW7U0SNSthmANlgCBrfGeV23eC0aPtFSoSrb-Nyv8Ec4HudM-Hy89wEZupfckh4jGK6S8A5A2Yral0pTich06OXwpasX6ocOm3fOeusqPl5AwC4-gagfLUcP1-MSDx3rJwES5DUWhyqgFCrJ-gbJsRHv0G1OlJNTslpf0veZDecAvFBNZ_3wTeSghXcEizllW",
        alt: "Exterior loading bay and freight access",
      },
    ],
    amenities: [
      { label: "Pre-lit 20×20 Cyc Wall", icon: "lightbulb" },
      { label: "Profoto Strobe Kit", icon: "zap" },
      { label: "Motorized Blackout Shades", icon: "blinds" },
      { label: "Freight Elevator", icon: "arrow-up-down" },
      { label: "Green Room & Vanity", icon: "door-open" },
      { label: "High-Speed Fiber Wi-Fi", icon: "wifi" },
      { label: "Silent HVAC", icon: "wind" },
      { label: "Dedicated Parking", icon: "car" },
    ],
    reviewSummary: { average: 4.9, total: 48 },
    reviews: [
      {
        author: "Elena Rostova",
        initials: "ER",
        role: "Fashion Photographer",
        date: "Nov 2026",
        rating: 5.0,
        text: "The cyc wall was spotless when we rolled in at 7 AM. Motorized blackout shades made switching from natural window light to Profoto strobes effortless, and our stylists loved the green room setup.",
      },
      {
        author: "Devon Brooks",
        initials: "DB",
        role: "Commercial Director",
        date: "Oct 2026",
        rating: 4.9,
        text: "Shot a two-day sneaker campaign with a 16-person crew. Having 200A 3-phase power and a wide freight elevator saved our grip team at least two hours on load-in. Silent HVAC kept boom audio crisp.",
      },
      {
        author: "Sonia Patel",
        initials: "SP",
        role: "Creative Producer",
        date: "Oct 2026",
        rating: 5.0,
        text: "Marcus and his stage manager were super responsive when we needed an extra hour for client selects. Transparent pricing and instant PDF invoice made wrap-out accounting painless.",
      },
    ],
  },
};

// Fallback: generate a basic detail for any other studio ID
export function getStudioDetail(id: string): StudioDetail | null {
  if (STUDIO_DETAILS[id]) return STUDIO_DETAILS[id];
  return null;
}
