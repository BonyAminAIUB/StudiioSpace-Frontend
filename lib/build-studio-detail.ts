import type { Studio } from "@/types/studio";
import type {
  Amenity,
  GalleryImage,
  Review,
  StudioDetail,
} from "@/lib/mock-studio-detail";

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return (parts[0] ?? "SS").slice(0, 2).toUpperCase();
}

/** Splits "City, ST" style locations without leaving a trailing comma in the UI. */
function parseLocation(location: string): { city: string; state: string } {
  const parts = location
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length === 0) return { city: "", state: "" };

  const last = parts[parts.length - 1];
  if (/^[A-Za-z]{2}$/.test(last)) {
    return {
      city: parts.length > 1 ? parts[parts.length - 2] : "",
      state: last.toUpperCase(),
    };
  }
  return { city: last, state: "" };
}

function splitParagraphs(text?: string): string[] {
  const trimmed = text?.trim();
  if (!trimmed) return [];
  return trimmed
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

/** Maps amenity labels from the form onto the icons StudioInfo knows about. */
function guessAmenityIcon(label: string): string {
  const value = label.toLowerCase();
  if (/wi-?fi|internet/.test(value)) return "wifi";
  if (/parking|garage/.test(value)) return "car";
  if (/freight|elevator|load-?in/.test(value)) return "arrow-up-down";
  if (/climate|air| hvac|vent|heat/.test(value)) return "wind";
  if (/green room|makeup|vanity|dressing|restroom|door/.test(value)) return "door-open";
  if (/power|generator|electric|phase/.test(value)) return "zap";
  if (/cyclorama|green screen|curtain|blackout|acoustic|blind/.test(value)) return "blinds";
  return "lightbulb";
}

const GENERIC_OVERVIEW = [
  "Every booking includes access to our on-site support team, high-speed internet, and flexible load-in scheduling to keep your production on track.",
];

const GENERIC_REVIEWS: Review[] = [
  {
    author: "Alex Rivera",
    initials: "AR",
    role: "Producer",
    date: "Nov 2026",
    rating: 5,
    text: "Excellent space with great amenities. The host was responsive and the setup made our shoot day run smoothly.",
  },
  {
    author: "Jordan Lee",
    initials: "JL",
    role: "Director",
    date: "Oct 2026",
    rating: 5,
    text: "Clean, well-equipped, and easy to access. Would definitely book again for future productions.",
  },
];

/**
 * Builds the rich `StudioDetail` view-model the details page renders from a
 * single studio document returned by `GET /api/studios/:id`.
 *
 * Everything the backend stores (owner, overview, amenities, deposit,
 * capacity, spec) is used directly; presentation-only sections that have no
 * API source yet (specs bar, reviews) fall back to sensible defaults.
 */
export function buildStudioDetail(studio: Studio): StudioDetail {
  const { city, state } = parseLocation(studio.location);
  const ownerName = studio.ownerName?.trim() || "StudioSpace Host";
  const overview = splitParagraphs(studio.overview);

  const amenities: Amenity[] = (studio.amenities ?? []).map((label) => ({
    label,
    icon: guessAmenityIcon(label),
  }));

  const gallery: GalleryImage[] = studio.imageUrl
    ? [
        { url: studio.imageUrl, alt: studio.title },
        { url: studio.imageUrl, alt: `${studio.title} interior view` },
        { url: studio.imageUrl, alt: `${studio.title} equipment setup` },
        { url: studio.imageUrl, alt: `${studio.title} detail shot` },
        { url: studio.imageUrl, alt: `${studio.title} alternate angle` },
      ]
    : [];

  const reviewCount = studio.reviewCount ?? studio.reviewsCount ?? 0;

  return {
    _id: studio._id,
    title: studio.title,
    subtitle: studio.spec ?? "Premium Creative Workspace",
    category: studio.category,
    hourlyRate: studio.hourlyRate,
    rating: studio.rating,
    reviewCount,
    location: studio.location,
    city,
    state,
    imageUrl: studio.imageUrl,
    spec: studio.spec,
    maxCapacity: studio.maxCapacity,
    featured: studio.featured,
    verified: true,
    instantBook: true,
    securityDeposit: studio.securityDeposit ?? 200,
    host: {
      name: ownerName,
      initials: initialsOf(ownerName),
      verified: true,
      responseTime: "Responds within 30 mins",
      bio: studio.ownerEmail
        ? `Verified StudioSpace host (${studio.ownerEmail}) offering professional creative spaces for film, photo, and audio productions.`
        : "Experienced studio host offering professional creative spaces for film, photo, and audio productions.",
    },
    specs: {
      maxCapacity: `${studio.maxCapacity ?? 10} Crew`,
      area: studio.spec ?? "—",
      ceiling: "14 ft",
      power: "100A 3-Phase",
    },
    overview:
      overview.length > 0
        ? overview
        : [
            `${studio.title} is a professionally maintained ${studio.category.toLowerCase()} space designed for demanding creative productions. The room features controlled lighting, acoustic treatment, and full connectivity for modern workflows.`,
            ...GENERIC_OVERVIEW,
          ],
    gallery,
    amenities,
    reviewSummary: { average: studio.rating, total: reviewCount },
    reviews: GENERIC_REVIEWS.map((review) => ({
      ...review,
      rating: studio.rating,
    })),
  };
}
