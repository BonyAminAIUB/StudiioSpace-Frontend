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
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCoXS3YPPdBxoL5WXhcfWF0mSYWBteNN-jXszdU6JWdmzEDIFJ84hj1L96_8B_Z5wvALcw_IVCslkaOgEmY4rJR9Wm3keCaOOeOUZmaWvrDSSn60yNWaeyM7M190lUzePgn-rTUY6EPkA2QxxYD4g4cPw2h3Lyb0KR1AwFGsqt16VCe998RlepecrsCoKhp7jUnGf7nF7sRTBJ1Iqw3eTcB7Y6Ps0A8KSG4n0We8Lp63uDYyB6eh3uwq8I",
    alt: "Architectural photography cyclorama studio lit with warm tungsten stage spotlights",
  },
  {
    eyebrow: "Soundproofed Cinema Sound Stages",
    headline: "Rigged Stages Ready for Roll Camera",
    subtext:
      "40-foot pre-lit grids, silent HVAC, and drive-in loading bays built for commercial shoots, music videos, and indie features.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrC5zt1vGJee5N2iRH0LdmybmjIYVm7njVTPlRqLmiRPQkRegb-1kzGr3AD_CnU45fJiXVnr8l4R0QmGP9vdchS_V7cUkVWv6X4MshtgHoO-hQNNQJ2MmeyUEMt3pGibU9qjF1vRSdyT-gvq6H9xOXYUH67exU3XhIQlT3_wCvUWEewHixwG3OamXlnE9qY94b0M8-I5Dz4r_OUcNNO0-tRVgQxoxaZnrskvzBsf1TkTa-aYtQqS8AKUOc0",
    alt: "Cinema sound stage with overhead matte black truss and amber stage lights",
  },
  {
    eyebrow: "4K Video & Broadcast Podcast Suites",
    headline: "Walk In, Hit Record, Leave With 4K Masters",
    subtext:
      "Tuned acoustic rooms with Shure SM7B chains, multi-cam switching, and warm stage lighting for flagship shows.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCzpLQVKXeh1RO_9TKhQPQVW7a_8hELjABAotgtRF4LTOyn-ghjAD6GQx7lxA3qmWUpoYyWnMC0l6ObwykRdH9cedDi1-aKbYIVixlLF0HpjQMVbw-frl6M9_jzT0GbGTko0YmwXnhIn6K1jNVrVBxQEzSloFjdyUhC_62vLLftDvr66IYrI6uW8Jpc6Pb5iycGD8xV1d3-WibY0FHDmKByfa0TZnyf1pwoNW8vDE-uTNKrPrYC10LASNVh2_Y",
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
      "https://lh3.googleusercontent.com/aida/ALJJyrCdQteKUYtBdYLwo7Dul983Px7ZeQYXuHIFW_UAH8bAazDNScBaPlJSgvdELXtKEAJipiRxUJmEkEf4l9EEBteHfQP4MI4RBpJBgdyBkq9gVHadUHujx2D4qyLhX4fZUCgKygOBXFa5WUKlcm4FhWS9IMCGa3ps41NEtIa2EPfxh5LCSWGHVv52c22I9r-QT7Qserfj2HUOAWvUmO3u4aFC1X6X9ql0GAv6kqb0TdxGB-0tm9A5y5u5XaiLu3bN",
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
      "https://lh3.googleusercontent.com/aida/ALJJyrCg51tukkTVVImxEIDvp_WsRF7KFZ-HG8BqH5XUkb32aMFE45QPaN_-gzPxW7jwwAprOFgY7UHfHehXp4C9_k5Zi2yDpoYhWgyRTGWt4IvWZa9T7-_Tpw26yOcqUY7BnUQgWj_xEryzrs4IrBG12cKsYVgX8smL-f7VHRtYj14CQfPTt8bxCCpKxxsNM0REEkEBJU0w5Vf2LGNtQaUZw6yge6jHKQaNUQ6d87W-whGMoDHTHHlUijNu3yCmqj-6",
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
      "https://lh3.googleusercontent.com/aida/ALJJyrAIuV0ZdhQzr0d37yMlPRkIB8VznDaixXXVL5RqyPMTkXkm0dOTjuJFZMOOPycqJ0it5-gLaJAmLn0xTPqaBpLMBO30qxSsupKP9AfDiQJ61VLh-plRO8-l2b8fCGjUrQBB8aisrSyT7JSvs-7iZwmO2vc_qQu4nw8nCeeoyOzLXqCBFSWpL9AHr-SqQXHlxqWOHKVc9kICmh-qMdCleGUy9IWmpfn0KDs53fnzT1bCYHR9u__DE8sCGxY",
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
      "https://lh3.googleusercontent.com/aida/ALJJyrDgrJsarysMoPpvbjZRGJ9hCYXuBl6CqnILpR26d6AMhZzRLoDoYel2QyaUdGbcjcjKInOARxQQpXM3FDfRnqDI71G5OH3uBVvXBE_EZarGlUzzZJBUP9buDO_9h08jLGjkpiTsr_uFhOwsn-HnJM-uTnvMZwww_bZSVI4YOs2U9AgGa5PyzfrKU9VXLWzwXIBKQnTQMTUaSW8vsMo56Q22VwFfYfl_ZoK-Kwp_Yc-IUSjkl9SkcNPAFWOFWnqQ",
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
      "https://lh3.googleusercontent.com/aida/ALJJyrBt2Ssr7eP3kBz7zpUMo4AS88-ii-J7DrnipnlKZwbHY4vJ3OvOS1x9RYpjYkBjkqNIcBTUlKj_wgLUhWFuoP_tLoHA6XXRU361WxrekYGpkfRrF6fsWg8ojGB5lMQxD1kSRGa-hugby8eN6TAxBjZQ7dIb8CmSFdAcFjbtk0lHwQnXotFSKgpLG8qOqeLtt9GaObm4zn8_utVGHuTQK4R115B5e7sQp8i4RFTYzeidvzve-bbSqyYrbIpPMg",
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
      "https://lh3.googleusercontent.com/aida/ALJJyrDY0zycg8PxrAyKGjKWCEC_AoPzcDsvuk4eLyWSZUBfeXbTDvwzFWRbS5onW7U0SNSthmANlgCBrfGeV23eC0aPtFSoSrb-Nyv8Ec4HudM-Hy89wEZupfckh4jGK6S8A5A2Yral0pTich06OXwpasX6ocOm3fOeusqPl5AwC4-gagfLUcP1-MSDx3rJwES5DUWhyqgFCrJ-gbJsRHv0G1OlJNTslpf0veZDecAvFBNZ_3wTeSghXcEizllW",
    spec: "RGB Matrix",
    maxCapacity: 18,
    featured: true,
  },
];
