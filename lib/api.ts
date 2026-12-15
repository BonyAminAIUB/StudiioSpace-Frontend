import type { Studio, StudioCategoryName } from "@/types/studio";
import { getAuthHeaders } from "@/lib/auth-client";

/** Base URL of the Express + MongoDB backend. */
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

/** Error carrying the HTTP status so callers can distinguish 404s from outages. */
export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, init);
  } catch {
    throw new ApiError(
      "Could not reach the StudioSpace API. Make sure the backend is running.",
      0
    );
  }

  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { message?: string } | null;
    throw new ApiError(
      body?.message ?? `Request failed with status ${res.status}.`,
      res.status
    );
  }

  return (await res.json()) as T;
}

/** Public GET against the backend (studios, featured, detail). */
export function apiGet<T>(path: string): Promise<T> {
  return request<T>(path, {
    credentials: "include",
    headers: { Accept: "application/json" },
  });
}

/**
 * Authenticated POST against the backend.
 *
 * Sends `credentials: "include"` plus `Authorization: Bearer <jwt>` built by
 * `getAuthHeaders()` so the Express `jose` middleware can verify the caller.
 */
export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  const auth = await getAuthHeaders();
  return request<T>(path, {
    method: "POST",
    credentials: auth.credentials,
    headers: { ...auth.headers, Accept: "application/json" },
    body: JSON.stringify(body),
  });
}

/**
 * Authenticated GET against the backend (e.g. `/api/my-listings/:email`,
 * whose route is behind `verifyToken`).
 */
export async function apiGetAuth<T>(path: string): Promise<T> {
  const auth = await getAuthHeaders();
  return request<T>(path, {
    credentials: auth.credentials,
    headers: { ...auth.headers, Accept: "application/json" },
  });
}

/** Authenticated PATCH against the backend (edit studio, cancel booking…). */
export async function apiPatch<T>(path: string, body: unknown): Promise<T> {
  const auth = await getAuthHeaders();
  return request<T>(path, {
    method: "PATCH",
    credentials: auth.credentials,
    headers: { ...auth.headers, Accept: "application/json" },
    body: JSON.stringify(body),
  });
}

/** Authenticated DELETE against the backend (remove a listing…). */
export async function apiDelete<T>(path: string): Promise<T> {
  const auth = await getAuthHeaders();
  return request<T>(path, {
    method: "DELETE",
    credentials: auth.credentials,
    headers: { ...auth.headers, Accept: "application/json" },
  });
}

const KNOWN_CATEGORIES: StudioCategoryName[] = [
  "Photo Studios",
  "Sound Stages",
  "Podcast Rooms",
  "Music Suites",
  "Art Workshops",
];

const asString = (value: unknown, fallback = ""): string =>
  typeof value === "string" ? value : fallback;

const asNumber = (value: unknown, fallback = 0): number => {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const optionalNumber = (value: unknown): number | undefined => {
  if (value === undefined || value === null || value === "") return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
};

const optionalString = (value: unknown): string | undefined =>
  typeof value === "string" && value.trim() ? value : undefined;

/**
 * Maps a raw MongoDB document from the API onto the `Studio` shape the UI
 * expects (coercing types and reconciling `reviewsCount` vs `reviewCount`).
 */
export function normalizeStudio(raw: unknown): Studio {
  const doc = (typeof raw === "object" && raw !== null ? raw : {}) as Record<
    string,
    unknown
  >;

  const rawCategory = asString(doc.category, "Photo Studios");
  const category = (KNOWN_CATEGORIES as string[]).includes(rawCategory)
    ? (rawCategory as StudioCategoryName)
    : "Photo Studios";

  const reviewCount = doc.reviewsCount ?? doc.reviewCount;

  return {
    _id: asString(doc._id) || asString(doc.id),
    title: asString(doc.title, "Untitled Studio"),
    category,
    hourlyRate: asNumber(doc.hourlyRate),
    rating: asNumber(doc.rating, 5),
    reviewCount: asNumber(reviewCount),
    reviewsCount: asNumber(reviewCount),
    location: asString(doc.location),
    imageUrl: asString(doc.imageUrl),
    spec: optionalString(doc.spec),
    maxCapacity: optionalNumber(doc.maxCapacity),
    featured: Boolean(doc.featured),
    securityDeposit: optionalNumber(doc.securityDeposit),
    amenities: Array.isArray(doc.amenities)
      ? doc.amenities.filter((a): a is string => typeof a === "string")
      : undefined,
    overview: optionalString(doc.overview),
    ownerName: optionalString(doc.ownerName),
    ownerEmail: optionalString(doc.ownerEmail),
    createdAt: optionalString(doc.createdAt),
  };
}

/** Normalizes an array response, tolerating a non-array payload. */
export function normalizeStudios(raw: unknown): Studio[] {
  return Array.isArray(raw) ? raw.map(normalizeStudio) : [];
}
