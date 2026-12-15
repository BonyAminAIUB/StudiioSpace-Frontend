"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Star, TriangleAlert, RotateCcw } from "lucide-react";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { DeleteListingModal } from "@/components/dashboard/delete-listing-modal";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { DashboardListSkeleton } from "@/components/skeletons/dashboard-list-skeleton";
import { ApiError, apiDelete, apiGetAuth, normalizeStudio } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import type { ListingItem } from "@/lib/mock-dashboard";

type LoadState = "loading" | "ready" | "error";

/** Maps an API studio document onto the table's row shape. */
function toListingItem(raw: unknown): ListingItem {
  const studio = normalizeStudio(raw);
  return {
    id: studio._id,
    title: studio.title,
    category: studio.category,
    hourlyRate: studio.hourlyRate,
    deposit: studio.securityDeposit ?? 0,
    rating: studio.rating,
    location: studio.location,
    imageUrl: studio.imageUrl,
  };
}

function MyListingsContent() {
  const router = useRouter();
  const { data: session } = useSession();
  const email = session?.user?.email ?? "";

  const [listings, setListings] = useState<ListingItem[] | null>(null);
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [attempt, setAttempt] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState<ListingItem | null>(null);

  useEffect(() => {
    if (!email) return;
    let cancelled = false;

    apiGetAuth<unknown[]>(`/api/my-listings/${encodeURIComponent(email)}`)
      .then((rows) => {
        if (cancelled) return;
        setListings(Array.isArray(rows) ? rows.map(toListingItem) : []);
        setLoadState("ready");
      })
      .catch((error: ApiError) => {
        if (cancelled) return;
        setListings([]);
        setLoadState("error");
        toast.error("Couldn't load your listings", {
          description: error.message,
        });
      });

    return () => {
      cancelled = true;
      // The route's <Activity> tears down effects while hidden but preserves
      // component state — dropping back to "loading" here means the reveal
      // renders the skeleton instead of a stale "no listings yet" flash.
      setLoadState("loading");
    };
  }, [email, attempt]);

  const handleConfirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    const removed = deleteTarget;
    const removedIndex = listings?.findIndex((l) => l.id === removed.id) ?? -1;

    // Optimistic removal — the row disappears immediately.
    setListings((prev) => (prev ?? []).filter((l) => l.id !== removed.id));
    setDeleteTarget(null);

    try {
      await apiDelete(`/api/studios/${removed.id}`);
      toast.success("Listing deleted", {
        description: `"${removed.title}" was permanently removed from StudioSpace.`,
      });
    } catch (error) {
      // Roll back so a failed delete doesn't silently lose the row.
      setListings((prev) => {
        const next = [...(prev ?? [])];
        const at = removedIndex >= 0 && removedIndex <= next.length ? removedIndex : next.length;
        next.splice(at, 0, removed);
        return next;
      });
      toast.error("Couldn't delete listing", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
    }
  }, [deleteTarget, listings]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            My Studio Listings
          </h1>
          <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1.5">
            Manage hourly rates, deposits, and availability across your
            published spaces.
          </p>
        </div>
        <Link
          href="/add-studio"
          className="inline-flex items-center justify-center gap-2 shrink-0 px-4 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          Add New Studio
        </Link>
      </div>

      {/* Fetching — branded table skeleton */}
      {loadState === "loading" && (
        <div aria-busy="true" aria-label="Loading your listings">
          <DashboardListSkeleton variant="listings" />
        </div>
      )}

      {/* Fetch failed */}
      {loadState === "error" && (
        <div className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline px-5 py-16 text-center">
          <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-error/10 text-error mb-4">
            <TriangleAlert className="w-6 h-6" aria-hidden="true" />
          </span>
          <p className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-2">
            We couldn&apos;t load your listings
          </p>
          <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mb-5">
            The StudioSpace API didn&apos;t respond. Check that the backend is
            running, then try again.
          </p>
          <button
            type="button"
            onClick={() => {
              setLoadState("loading");
              setAttempt((n) => n + 1);
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Try Again
          </button>
        </div>
      )}

      {/* Loaded */}
      {loadState === "ready" && (
        <div className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline overflow-hidden">
          {/* Table header (desktop) */}
          <div className="hidden md:grid grid-cols-[2.2fr_1fr_0.7fr_0.7fr_0.7fr_1fr] gap-4 px-5 py-3.5 border-b border-light-outline dark:border-dark-outline bg-light-surface-elevated dark:bg-dark-surface-elevated">
            {["Studio", "Category", "Rate", "Deposit", "Rating", "Actions"].map(
              (heading) => (
                <span
                  key={heading}
                  className={`font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase tracking-wide ${
                    heading === "Actions" ? "text-right" : ""
                  }`}
                >
                  {heading}
                </span>
              )
            )}
          </div>

          {/* Rows / Empty state */}
          {!listings || listings.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <p className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-2">
                No listings yet
              </p>
              <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mb-5">
                Publish your first studio to start receiving booking requests.
              </p>
              <Link
                href="/add-studio"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                List Your First Studio
              </Link>
            </div>
          ) : (
            listings.map((listing, index) => (
              <div
                key={listing.id}
                className={`flex flex-col md:grid md:grid-cols-[2.2fr_1fr_0.7fr_0.7fr_0.7fr_1fr] gap-3 md:gap-4 md:items-center px-5 py-4 ${
                  index !== listings.length - 1
                    ? "border-b border-light-outline dark:border-dark-outline"
                    : ""
                }`}
              >
                {/* Studio */}
                <div className="flex items-center gap-3 min-w-0">
                  <span className="relative w-14 h-11 rounded overflow-hidden shrink-0 bg-light-surface-elevated dark:bg-dark-surface-elevated">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={listing.imageUrl}
                      alt={listing.title}
                      className="w-full h-full object-cover"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {listing.title}
                    </span>
                    <span className="block truncate font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {listing.location}
                    </span>
                  </span>
                </div>

                {/* Category */}
                <div className="md:contents">
                  <span className="md:hidden font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase tracking-wide">
                    Category
                  </span>
                  <span>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-vibrant-indigo/15 text-vibrant-indigo dark:bg-dark-secondary/15 dark:text-dark-secondary font-label text-label-sm">
                      {listing.category}
                    </span>
                  </span>
                </div>

                {/* Rate */}
                <div className="flex md:contents items-center gap-3">
                  <span className="md:hidden font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase tracking-wide">
                    Rate
                  </span>
                  <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    ${listing.hourlyRate}/hr
                  </span>
                </div>

                {/* Deposit */}
                <div className="flex md:contents items-center gap-3">
                  <span className="md:hidden font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase tracking-wide">
                    Deposit
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
                    ${listing.deposit}
                  </span>
                </div>

                {/* Rating */}
                <div className="flex md:contents items-center gap-3">
                  <span className="md:hidden font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase tracking-wide">
                    Rating
                  </span>
                  <span className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    <Star
                      className="w-3.5 h-3.5 text-electric-amber"
                      fill="currentColor"
                      aria-hidden="true"
                    />
                    {listing.rating.toFixed(1)}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex md:contents items-center gap-2 md:justify-end">
                  <span className="md:hidden font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase tracking-wide">
                    Actions
                  </span>
                  <button
                    type="button"
                    onClick={() => router.push(`/studios/edit/${listing.id}`)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-vibrant-indigo text-vibrant-indigo dark:border-dark-secondary dark:text-dark-secondary bg-transparent font-label text-label-sm hover:bg-vibrant-indigo/10 dark:hover:bg-dark-secondary/10 transition-colors duration-state-change"
                  >
                    <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                    Update
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(listing)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-error text-error bg-transparent font-label text-label-sm hover:bg-error/10 transition-colors duration-state-change"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <DeleteListingModal
          listing={deleteTarget}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
}

export default function MyListingsPage() {
  return (
    <>
      <DashboardNav />

      <ProtectedRoute>
        <MyListingsContent />
      </ProtectedRoute>
    </>
  );
}
