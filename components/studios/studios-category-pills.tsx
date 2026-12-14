"use client";

import { cn } from "@/lib/utils";
import { CATEGORY_OPTIONS } from "@/lib/mock-studios";

interface StudiosCategoryPillsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function StudiosCategoryPills({
  activeCategory,
  onCategoryChange,
}: StudiosCategoryPillsProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Studio categories">
      {CATEGORY_OPTIONS.map((cat) => {
        const isActive = cat === activeCategory;
        return (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onCategoryChange(cat)}
            className={cn(
              "px-4 py-2 rounded-full font-label text-label-lg transition-colors duration-state-change",
              isActive
                ? "bg-electric-amber text-dark-on-primary"
                : "bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated"
            )}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
