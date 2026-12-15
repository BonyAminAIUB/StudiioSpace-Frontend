import type { Studio } from "@/types/studio";

export interface HeroSlide {
  eyebrow: string;
  headline: string;
  subtext: string;
  image: string;
  alt: string;
}

export interface CategoryItem {
  name: string;
  slug: string;
  count: string;
  icon: string;
}

export const MOCK_HERO_SLIDES: HeroSlide[] = [
  {
    eyebrow: "Cyclorama & Daylight Photo Lofts",
    headline: "Book Production-Grade Studios On Demand",
    subtext:
      "Pre-lit cyclorama walls, cinema sound stages, and acoustically tuned podcast suites—rented directly from working creators by the hour.",
    image: "/hero/cyclorama.jpg",
    alt: "Architectural photography cyclorama studio lit with warm tungsten stage spotlights",
  },
  {
    eyebrow: "Soundproofed Cinema Sound Stages",
    headline: "Rigged Stages Ready for Roll Camera",
    subtext:
      "40-foot pre-lit grids, silent HVAC, and drive-in loading bays built for commercial shoots, music videos, and indie features.",
    image: "/hero/soundstage.jpg",
    alt: "Cinema sound stage with overhead matte black truss and amber stage lights",
  },
  {
    eyebrow: "4K Video & Broadcast Podcast Suites",
    headline: "Walk In, Hit Record, Leave With 4K Masters",
    subtext:
      "Tuned acoustic rooms with Shure SM7B chains, multi-cam switching, and warm stage lighting for flagship shows.",
    image: "/hero/podcast.jpg",
    alt: "Neon-lit podcast lounge with broadcast microphones and acoustic wood walls",
  },
];

export const MOCK_CATEGORIES: CategoryItem[] = [
  { name: "Photo Studios", slug: "Photo Studios", count: "340 spaces", icon: "camera" },
  { name: "Sound Stages", slug: "Sound Stages", count: "185 stages", icon: "video" },
  { name: "Podcast Rooms", slug: "Podcast Rooms", count: "290 suites", icon: "mic" },
  { name: "Music Suites", slug: "Music Suites", count: "245 rooms", icon: "audio-lines" },
  { name: "Art Workshops", slug: "Art Workshops", count: "180 lofts", icon: "palette" },
];

export const MOCK_FEATURED_STUDIOS: Studio[] = [
  {
    _id: "1",
    title: "Luminary Cyc Loft",
    category: "Photo Studios",
    hourlyRate: 145,
    rating: 4.9,
    reviewCount: 127,
    location: "Arts District, Los Angeles",
    imageUrl:
      "/studios/luminary-cyc-loft.jpg",
    spec: "2,400 sq ft",
    maxCapacity: 20,
    featured: true,
  },
  {
    _id: "2",
    title: "Velvet Stage 4",
    category: "Sound Stages",
    hourlyRate: 280,
    rating: 4.9,
    reviewCount: 89,
    location: "Greenpoint, Brooklyn",
    imageUrl:
      "/studios/velvet-stage-4.jpg",
    spec: "4,800 sq ft",
    maxCapacity: 45,
    featured: true,
  },
  {
    _id: "3",
    title: "Echo Chamber Pod Suite",
    category: "Podcast Rooms",
    hourlyRate: 85,
    rating: 4.8,
    reviewCount: 203,
    location: "East Austin, Austin",
    imageUrl:
      "/studios/echo-chamber-pod-suite.jpg",
    spec: "4-Mic 4K Rig",
    maxCapacity: 8,
    featured: true,
  },
  {
    _id: "4",
    title: "Analog Vault Studios",
    category: "Music Suites",
    hourlyRate: 130,
    rating: 5.0,
    reviewCount: 64,
    location: "Berry Hill, Nashville",
    imageUrl:
      "/studios/analog-vault-studios.jpg",
    spec: "32-Ch Console",
    maxCapacity: 12,
    featured: true,
  },
  {
    _id: "5",
    title: "Foundry North Workshop",
    category: "Art Workshops",
    hourlyRate: 95,
    rating: 4.8,
    reviewCount: 41,
    location: "West Loop, Chicago",
    imageUrl:
      "/studios/foundry-north-workshop.jpg",
    spec: "1,900 sq ft",
    maxCapacity: 15,
    featured: true,
  },
  {
    _id: "6",
    title: "Neon Prism Stage",
    category: "Photo Studios",
    hourlyRate: 165,
    rating: 4.9,
    reviewCount: 95,
    location: "Wynwood, Miami",
    imageUrl:
      "/studios/neon-prism-stage.jpg",
    spec: "RGB Matrix",
    maxCapacity: 18,
    featured: true,
  },
];
