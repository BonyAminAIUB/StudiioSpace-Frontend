"use client";

import { Trash2, X } from "lucide-react";
import type { ListingItem } from "@/lib/mock-dashboard";

interface DeleteListingModalProps {
  listing: ListingItem;
  onCancel: () => void;
  onConfirm: () => void;
}

export function DeleteListingModal({
  listing,
  onCancel,
  onConfirm,
}: DeleteListingModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onCancel}
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-listing-title"
        className="relative w-full max-w-md rounded-xl bg-light-surface-card/95 dark:bg-dark-surface-card/95 backdrop-blur-xl border border-light-outline dark:border-dark-outline shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
      >
        <button
          type="button"
          aria-label="Close dialog"
          onClick={onCancel}
          className="absolute top-4 right-4 inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface-muted dark:text-dark-on-surface-muted hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-state-change"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="p-6 flex flex-col gap-4">
          <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-error/15 text-error">
            <Trash2 className="w-5 h-5" aria-hidden="true" />
          </span>

          <div>
            <h2
              id="delete-listing-title"
              className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface"
            >
              Delete Studio Listing?
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2 leading-relaxed">
              This action cannot be undone and will permanently remove{" "}
              <span className="text-light-on-surface dark:text-dark-on-surface font-medium">
                {listing.title}
              </span>{" "}
              from StudioSpace.
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 mt-1">
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex items-center justify-center px-4 py-2.5 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-light-outline dark:hover:bg-dark-outline transition-colors duration-state-change"
            >
              Keep Listing
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="inline-flex items-center justify-center px-4 py-2.5 rounded bg-error text-on-error font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              Confirm Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
