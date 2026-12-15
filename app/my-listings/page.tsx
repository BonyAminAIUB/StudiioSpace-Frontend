"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Star } from "lucide-react";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { DeleteListingModal } from "@/components/dashboard/delete-listing-modal";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { MY_LISTINGS, type ListingItem } from "@/lib/mock-dashboard";

export default function MyListingsPage() {
  const router = useRouter();
  const [listings, setListings] = useState<ListingItem[]>(MY_LISTINGS);
  const [deleteTarget, setDeleteTarget] = useState<ListingItem | null>(null);

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const removed = deleteTarget;
    setListings((prev) => prev.filter((l) => l.id !== removed.id));
    setDeleteTarget(null);
    toast.success("Listing deleted", {
      description: `"${removed.title}" was permanently removed from StudioSpace.`,
    });
  };

  return (
    <>
      <DashboardNav />

      <ProtectedRoute>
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

        {/* Listings Table */}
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

          {/* Rows */}
          {listings.length === 0 ? (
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
                Add New Studio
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
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <DeleteListingModal
          listing={deleteTarget}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={handleConfirmDelete}
        />
      )}
      </ProtectedRoute>
    </>
  );
}
