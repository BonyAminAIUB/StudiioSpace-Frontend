export type StudioCategoryName =
  | "Photo Studios"
  | "Sound Stages"
  | "Podcast Rooms"
  | "Music Suites"
  | "Art Workshops";

export interface Studio {
  _id: string;
  title: string;
  category: StudioCategoryName;
  hourlyRate: number;
  rating: number;
  reviewCount?: number;
  location: string;
  imageUrl: string;
  spec?: string;
  maxCapacity?: number;
  featured?: boolean;
}
