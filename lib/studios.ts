import { getMongoClient } from "@/lib/mongodb";
import type { Studio, StudioCategoryName } from "@/types/studio";

export interface StudioCategoryItem {
  name: StudioCategoryName;
  slug: string;
  description: string;
  listingCount: string;
}

export const STUDIO_CATEGORIES: readonly StudioCategoryItem[] = [
  {
    name: "Photo Studios",
    slug: "Photo Studios",
    description:
      "Cyclorama walls, daylight lofts, and strobe-ready portrait bays.",
    listingCount: "140+ spaces",
  },
  {
    name: "Sound Stages",
    slug: "Sound Stages",
    description:
      "Pre-lit cinema stages, rigging grids, and acoustic film floors.",
    listingCount: "65+ spaces",
  },
  {
    name: "Podcast Rooms",
    slug: "Podcast Rooms",
    description:
      "Multi-cam video suites with broadcast mics and acoustic treatment.",
    listingCount: "95+ spaces",
  },
  {
    name: "Music Suites",
    slug: "Music Suites",
    description:
      "Analog mixing control rooms, live tracking rooms, and vocal booths.",
    listingCount: "80+ spaces",
  },
  {
    name: "Art Workshops",
    slug: "Art Workshops",
    description:
      "North-lit industrial lofts for ceramics, painting, and set builds.",
    listingCount: "55+ spaces",
  },
] as const;

const FALLBACK_FEATURED_STUDIOS: Studio[] = [
  {
    _id: "67a100000000000000000001",
    title: "Mercer Daylight Cyclorama Loft",
    category: "Photo Studios",
    hourlyRate: 95,
    rating: 4.9,
    reviewCount: 48,
    location: "SoHo, New York",
    imageUrl: "/images/studio-cyc-loft.png",
    maxCapacity: 18,
    featured: true,
  },
  {
    _id: "67a100000000000000000002",
    title: "Apex Stage 4 — Cinema Rigging Floor",
    category: "Sound Stages",
    hourlyRate: 210,
    rating: 5.0,
    reviewCount: 31,
    location: "Culver City, Los Angeles",
    imageUrl: "/images/studio-cinema-stage.png",
    maxCapacity: 40,
    featured: true,
  },
  {
    _id: "67a100000000000000000003",
    title: "Signal House 4-Cam Podcast Lounge",
    category: "Podcast Rooms",
    hourlyRate: 75,
    rating: 4.8,
    reviewCount: 64,
    location: "Williamsburg, Brooklyn",
    imageUrl: "/images/studio-podcast-lounge.png",
    maxCapacity: 8,
    featured: true,
  },
  {
    _id: "67a100000000000000000004",
    title: "Abbey Oak Live Tracking & Vocal Suite",
    category: "Music Suites",
    hourlyRate: 130,
    rating: 4.9,
    reviewCount: 39,
    location: "Berry Hill, Nashville",
    imageUrl: "/images/studio-music-room.png",
    maxCapacity: 12,
    featured: true,
  },
  {
    _id: "67a100000000000000000005",
    title: "Skylight Foundry Ceramics & Art Loft",
    category: "Art Workshops",
    hourlyRate: 68,
    rating: 4.8,
    reviewCount: 27,
    location: "Arts District, Portland",
    imageUrl: "/images/studio-art-workshop.png",
    maxCapacity: 20,
    featured: true,
  },
  {
    _id: "67a100000000000000000006",
    title: "Archway Editorial Fashion Studio",
    category: "Photo Studios",
    hourlyRate: 115,
    rating: 4.9,
    reviewCount: 52,
    location: "West Loop, Chicago",
    imageUrl: "/images/studio-editorial-suite.png",
    maxCapacity: 15,
    featured: true,
  },
];

export async function getFeaturedStudios(): Promise<Studio[]> {
  try {
    const client = await getMongoClient();
    if (!client) {
      return FALLBACK_FEATURED_STUDIOS;
    }

    const dbName = process.env.MONGODB_DB || "studiospace";
    const docs = await client
      .db(dbName)
      .collection("studios")
      .find({})
      .sort({ rating: -1, createdAt: -1 })
      .limit(6)
      .toArray();

    if (!docs.length) {
      return FALLBACK_FEATURED_STUDIOS;
    }

    return docs.map((doc) => ({
      _id: String(doc._id),
      title: String(doc.title ?? "Untitled Studio"),
      category: String(doc.category ?? "Photo Studios") as StudioCategoryName,
      hourlyRate: Number(doc.hourlyRate ?? 0),
      rating: Number(doc.rating ?? 4.8),
      reviewCount: doc.reviewCount ? Number(doc.reviewCount) : undefined,
      location: String(doc.location ?? "Location available on booking"),
      imageUrl: String(doc.imageUrl ?? "/images/studio-cyc-loft.png"),
      maxCapacity: doc.maxCapacity ? Number(doc.maxCapacity) : undefined,
      featured: Boolean(doc.featured ?? true),
    }));
  } catch {
    return FALLBACK_FEATURED_STUDIOS;
  }
}
