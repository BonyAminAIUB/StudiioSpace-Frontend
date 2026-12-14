"use client";

import { Zap, Eye } from "lucide-react";

interface StudiosHeaderProps {
  totalCount: number;
  onPreviewEmpty: () => void;
}

export function StudiosHeader({ totalCount, onPreviewEmpty }: StudiosHeaderProps) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
      <div>
        <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
          Explore Creative Studios
        </h1>
        <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2">
          Filter through verified sound stages, cyclorama lofts, podcast rooms,
          and workshops.
        </p>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline font-label text-label-md text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
          <Zap className="w-3.5 h-3.5 text-electric-amber" aria-hidden="true" />
          Showing {totalCount} of 1,240 studios
        </span>
        <button
          type="button"
          onClick={onPreviewEmpty}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-state-change"
        >
          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
          Preview Empty State
        </button>
      </div>
    </div>
  );
}
