"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface StudiosPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function getPageNumbers(current: number, total: number): (number | "…")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | "…")[] = [1];
  if (current > 3) pages.push("…");
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (current < total - 2) pages.push("…");
  pages.push(total);
  return pages;
}

export function StudiosPagination({
  currentPage,
  totalPages,
  onPageChange,
}: StudiosPaginationProps) {
  const pages = getPageNumbers(currentPage, totalPages);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-10 pt-6 border-t border-light-outline dark:border-dark-outline">
      <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
        Page {currentPage} of {totalPages}
      </p>

      <nav aria-label="Pagination" className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="inline-flex items-center gap-1 px-3 py-2 rounded font-label text-label-lg text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated disabled:opacity-40 disabled:pointer-events-none transition-colors duration-state-change"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          Previous
        </button>

        {pages.map((page, i) =>
          page === "…" ? (
            <span
              key={`gap-${i}`}
              className="px-2 font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted"
            >
              …
            </span>
          ) : (
            <button
              key={page}
              type="button"
              aria-current={page === currentPage ? "page" : undefined}
              onClick={() => onPageChange(page)}
              className={cn(
                "min-w-[36px] h-9 inline-flex items-center justify-center rounded font-label text-label-lg transition-colors duration-state-change",
                page === currentPage
                  ? "bg-electric-amber text-dark-on-primary"
                  : "text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated"
              )}
            >
              {page}
            </button>
          )
        )}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="inline-flex items-center gap-1 px-3 py-2 rounded font-label text-label-lg text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated disabled:opacity-40 disabled:pointer-events-none transition-colors duration-state-change"
        >
          Next
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </nav>
    </div>
  );
}
