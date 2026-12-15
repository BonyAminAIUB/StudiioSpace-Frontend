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
      "/studios/luminary-cyc-loft.jpg",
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
        url: "/studios/luminary-cyc-loft.jpg",
        alt: "Main cyclorama stage with model and photographer",
      },
      {
        url: "/studios/glasshouse-daylight-loft.jpg",
        alt: "Lighting equipment setup on cyc wall",
      },
      {
        url: "/studios/analog-vault-studios.jpg",
        alt: "Industrial windows and natural light",
      },
      {
        url: "/studios/foundry-north-workshop.jpg",
        alt: "Green room and makeup station",
      },
      {
        url: "/studios/monolith-synth-lab.jpg",
        alt: "Wardrobe and styling area",
      },
      {
        url: "/studios/neon-prism-stage.jpg",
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
