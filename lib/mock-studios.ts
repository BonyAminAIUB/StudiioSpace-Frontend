import type { Studio } from "@/types/studio";

export const ALL_STUDIOS: Studio[] = [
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
    rating: 4.8,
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
  {
    _id: "7",
    title: "Glasshouse Daylight Loft",
    category: "Photo Studios",
    hourlyRate: 120,
    rating: 4.9,
    reviewCount: 73,
    location: "Dogpatch, San Francisco",
    imageUrl:
      "/studios/glasshouse-daylight-loft.jpg",
    spec: "North Light",
    maxCapacity: 16,
    featured: true,
  },
  {
    _id: "8",
    title: "Redline Foley & ADR Stage",
    category: "Sound Stages",
    hourlyRate: 240,
    rating: 4.8,
    reviewCount: 56,
    location: "Media District, Burbank",
    imageUrl:
      "/studios/redline-foley-adr-stage.jpg",
    spec: "Dolby 7.1.4",
    maxCapacity: 30,
    featured: true,
  },
  {
    _id: "9",
    title: "Monolith Synth Lab",
    category: "Music Suites",
    hourlyRate: 110,
    rating: 4.9,
    reviewCount: 88,
    location: "Williamsburg, Brooklyn",
    imageUrl:
      "/studios/monolith-synth-lab.jpg",
    spec: "Modular Rack",
    maxCapacity: 10,
    featured: true,
  },
];

export const CATEGORY_OPTIONS = [
  "All Studios",
  "Photo Studios",
  "Sound Stages",
  "Podcast Rooms",
  "Music Suites",
  "Art Workshops",
] as const;

export const PRICE_OPTIONS = [
  { label: "Any Price", min: 0, max: Infinity },
  { label: "Under $100/hr", min: 0, max: 100 },
  { label: "$100 – $200/hr", min: 100, max: 200 },
  { label: "$200 – $300/hr", min: 200, max: 300 },
  { label: "Over $300/hr", min: 300, max: Infinity },
] as const;

export const SORT_OPTIONS = [
  "Top Rated",
  "Price: Low to High",
  "Price: High to Low",
  "Newest",
] as const;
