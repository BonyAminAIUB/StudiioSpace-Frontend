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
      "/studios/luminary-cyc-loft.jpg",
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
      "/studios/echo-chamber-pod-suite.jpg",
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
      "/studios/glasshouse-daylight-loft.jpg",
  },
];

export const MY_BOOKINGS: BookingItem[] = [
  {
    id: "b1",
    studioId: "1",
    title: "Luminary Cyc Loft",
    location: "Arts District, Los Angeles",
    imageUrl:
      "/studios/luminary-cyc-loft.jpg",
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
      "/studios/velvet-stage-4.jpg",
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
      "/studios/analog-vault-studios.jpg",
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
      "/studios/echo-chamber-pod-suite.jpg",
    status: "Cancelled",
    date: "Oct 29, 2026",
    time: "3:00 PM – 5:00 PM",
    duration: "2 hrs",
    total: 270,
    deposit: 0,
    depositNote: "Cancelled 48hr prior",
  },
];
