export type StudioCategoryName =
  | "Photo Studios"
  | "Sound Stages"
  | "Podcast Rooms"
  | "Music Suites"
  | "Art Workshops";

/**
 * Studio document as returned by the Express API
 * (`GET /api/studios`, `GET /api/studios/featured`, `GET /api/studios/:id`).
 *
 * Optional fields are present when the document was created through the
 * Add Studio form; older/seeded documents may only carry the card fields.
 */
export interface Studio {
  _id: string;
  title: string;
  category: StudioCategoryName;
  hourlyRate: number;
  rating: number;
  /** Legacy/mock field name — the API writes `reviewsCount`. */
  reviewCount?: number;
  /** Field name written by `POST /api/studios`. */
  reviewsCount?: number;
  location: string;
  imageUrl: string;
  spec?: string;
  maxCapacity?: number;
  featured?: boolean;
  securityDeposit?: number;
  amenities?: string[];
  overview?: string;
  ownerName?: string;
  ownerEmail?: string;
  createdAt?: string;
}
