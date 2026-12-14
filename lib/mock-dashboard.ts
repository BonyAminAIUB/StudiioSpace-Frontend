export interface ListingItem {
  id: string;
  title: string;
  category: string;
  hourlyRate: number;
  deposit: number;
  rating: number;
  location: string;
  imageUrl: string;
}

export type BookingStatus = "Pending" | "Confirmed" | "Completed" | "Cancelled";

export interface BookingItem {
  id: string;
  studioId: string;
  title: string;
  location: string;
  imageUrl: string;
  status: BookingStatus;
  date: string;
  time: string;
  duration: string;
  total: number;
  depositNote: string;
  deposit: number;
}

export const AMENITY_OPTIONS = [
  "Cyclorama Wall",
  "Lighting Rig",
  "Green Screen",
  "Acoustic Treatment",
  "High-Speed Wi-Fi",
  "Makeup Vanity",
  "Freight Elevator",
  "Free Parking",
] as const;

export const HOST_PROFILE = {
  name: "Maya Lin",
  email: "maya@studiospace.io",
};

export const MY_LISTINGS: ListingItem[] = [
  {
    id: "1",
    title: "Luminary Cyc Loft",
    category: "Photo Studios",
    hourlyRate: 145,
    deposit: 200,
    rating: 4.9,
    location: "Arts District, Los Angeles",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrCdQteKUYtBdYLwo7Dul983Px7ZeQYXuHIFW_UAH8bAazDNScBaPlJSgvdELXtKEAJipiRxUJmEkEf4l9EEBteHfQP4MI4RBpJBgdyBkq9gVHadUHujx2D4qyLhX4fZUCgKygOBXFa5WUKlcm4FhWS9IMCGa3ps41NEtIa2EPfxh5LCSWGHVv52c22I9r-QT7Qserfj2HUOAWvUmO3u4aFC1X6X9ql0GAv6kqb0TdxGB-0tm9A5y5u5XaiLu3bN",
  },
  {
    id: "3",
    title: "Echo Chamber Pod Suite",
    category: "Podcast Rooms",
    hourlyRate: 85,
    deposit: 100,
    rating: 4.8,
    location: "East Austin, Austin",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrAIuV0ZdhQzr0d37yMlPRkIB8VznDaixXXVL5RqyPMTkXkm0dOTjuJFZMOOPycqJ0it5-gLaJAmLn0xTPqaBpLMBO30qxSsupKP9AfDiQJ61VLh-plRO8-l2b8fCGjUrQBB8aisrSyT7JSvs-7iZwmO2vc_qQu4nw8nCeeoyOzLXqCBFSWpL9AHr-SqQXHlxqWOHKVc9kICmh-qMdCleGUy9IWmpfn0KDs53fnzT1bCYHR9u__DE8sCGxY",
  },
  {
    id: "7",
    title: "Glasshouse Daylight Loft",
    category: "Photo Studios",
    hourlyRate: 120,
    deposit: 150,
    rating: 4.9,
    location: "Dogpatch, San Francisco",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrCoXS3YPPdBxoL5WXhcfWF0mSYWBteNN-jXszdU6JWdmzEDIFJ84hj1L96_8B_Z5wvALcw_IVCslkaOgEmY4rJR9Wm3keCaOOeOUZmaWvrDSSn60yNWaeyM7M190lUzePgn-rTUY6EPkA2QxxYD4g4cPw2h3Lyb0KR1AwFGsqt16VCe998RlepecrsCoKhp7jUnGf7nF7sRTBJ1Iqw3eTcB7Y6Ps0A8KSG4n0We8Lp63uDYyB6eh3uwq8I",
  },
];

export const MY_BOOKINGS: BookingItem[] = [
  {
    id: "b1",
    studioId: "1",
    title: "Luminary Cyc Loft",
    location: "Arts District, Los Angeles",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrCdQteKUYtBdYLwo7Dul983Px7ZeQYXuHIFW_UAH8bAazDNScBaPlJSgvdELXtKEAJipiRxUJmEkEf4l9EEBteHfQP4MI4RBpJBgdyBkq9gVHadUHujx2D4qyLhX4fZUCgKygOBXFa5WUKlcm4FhWS9IMCGa3ps41NEtIa2EPfxh5LCSWGHVv52c22I9r-QT7Qserfj2HUOAWvUmO3u4aFC1X6X9ql0GAv6kqb0TdxGB-0tm9A5y5u5XaiLu3bN",
    status: "Confirmed",
    date: "Dec 20, 2026",
    time: "10:00 AM – 2:00 PM",
    duration: "4 hrs",
    total: 780,
    deposit: 200,
    depositNote: "Incl. $200 deposit",
  },
  {
    id: "b2",
    studioId: "2",
    title: "Velvet Stage 4",
    location: "Greenpoint, Brooklyn",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrCg51tukkTVVImxEIDvp_WsRF7KFZ-HG8BqH5XUkb32aMFE45QPaN_-gzPxW7jwwAprOFgY7UHfHehXp4C9_k5Zi2yDpoYhWgyRTGWt4IvWZa9T7-_Tpw26yOcqUY7BnUQgWj_xEryzrs4IrBG12cKsYVgX8smL-f7VHRtYj14CQfPTt8bxCCpKxxsNM0REEkEBJU0w5Vf2LGNtQaUZw6yge6jHKQaNUQ6d87W-whGMoDHTHHlUijNu3yCmqj-6",
    status: "Pending",
    date: "Dec 27, 2026",
    time: "9:00 AM – 3:00 PM",
    duration: "6 hrs",
    total: 2080,
    deposit: 400,
    depositNote: "Incl. $400 deposit",
  },
  {
    id: "b3",
    studioId: "4",
    title: "Analog Vault Studios",
    location: "Berry Hill, Nashville",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrDgrJsarysMoPpvbjZRGJ9hCYXuBl6CqnILpR26d6AMhZzRLoDoYel2QyaUdGbcjcjKInOARxQQpXM3FDfRnqDI71G5OH3uBVvXBE_EZarGlUzzZJBUP9buDO_9h08jLGjkpiTsr_uFhOwsn-HnJM-uTnvMZwww_bZSVI4YOs2U9AgGa5PyzfrKU9VXLWzwXIBKQnTQMTUaSW8vsMo56Q22VwFfYfl_ZoK-Kwp_Yc-IUSjkl9SkcNPAFWOFWnqQ",
    status: "Completed",
    date: "Nov 14, 2026",
    time: "1:00 PM – 5:00 PM",
    duration: "4 hrs",
    total: 670,
    deposit: 0,
    depositNote: "Deposit refunded",
  },
  {
    id: "b4",
    studioId: "3",
    title: "Echo Chamber Pod Suite",
    location: "East Austin, Austin",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrAIuV0ZdhQzr0d37yMlPRkIB8VznDaixXXVL5RqyPMTkXkm0dOTjuJFZMOOPycqJ0it5-gLaJAmLn0xTPqaBpLMBO30qxSsupKP9AfDiQJ61VLh-plRO8-l2b8fCGjUrQBB8aisrSyT7JSvs-7iZwmO2vc_qQu4nw8nCeeoyOzLXqCBFSWpL9AHr-SqQXHlxqWOHKVc9kICmh-qMdCleGUy9IWmpfn0KDs53fnzT1bCYHR9u__DE8sCGxY",
    status: "Cancelled",
    date: "Oct 29, 2026",
    time: "3:00 PM – 5:00 PM",
    duration: "2 hrs",
    total: 270,
    deposit: 0,
    depositNote: "Cancelled 48hr prior",
  },
];
