"use client";

import { SearchX } from "lucide-react";

interface StudiosEmptyStateProps {
  onReset: () => void;
}

export function StudiosEmptyState({ onReset }: StudiosEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-on-surface-muted dark:text-dark-on-surface-muted mb-5">
        <SearchX className="w-8 h-8" aria-hidden="true" />
      </span>
      <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-2">
        No studios match your filters
      </h2>
      <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-md mb-6">
        Try adjusting your search terms, category, or price range to discover
        more creative spaces.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center justify-center px-6 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
      >
        Clear All Filters
      </button>
    </div>
  );
}
