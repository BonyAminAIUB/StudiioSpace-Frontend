"use client";

import { Search, ChevronDown } from "lucide-react";
import { PRICE_OPTIONS, SORT_OPTIONS } from "@/lib/mock-studios";

interface StudiosFilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  priceIndex: number;
  onPriceChange: (index: number) => void;
  sortIndex: number;
  onSortChange: (index: number) => void;
}

export function StudiosFilterBar({
  search,
  onSearchChange,
  priceIndex,
  onPriceChange,
  sortIndex,
  onSortChange,
}: StudiosFilterBarProps) {
  return (
    <div className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-4 mb-6">
      <div className="flex flex-col lg:flex-row gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-light-on-surface-muted dark:text-dark-on-surface-muted pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by studio name, city, or gear..."
            aria-label="Search studios"
            className="w-full pl-10 pr-4 py-2.5 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-electric-amber"
          />
        </div>

        {/* Price Dropdown */}
        <div className="relative lg:w-52">
          <select
            value={priceIndex}
            onChange={(e) => onPriceChange(Number(e.target.value))}
            aria-label="Filter by price"
            className="w-full appearance-none pl-4 pr-10 py-2.5 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-electric-amber cursor-pointer"
          >
            {PRICE_OPTIONS.map((opt, i) => (
              <option key={opt.label} value={i}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-light-on-surface-muted dark:text-dark-on-surface-muted pointer-events-none"
            aria-hidden="true"
          />
        </div>

        {/* Sort Dropdown */}
        <div className="relative lg:w-56">
          <select
            value={sortIndex}
            onChange={(e) => onSortChange(Number(e.target.value))}
            aria-label="Sort studios"
            className="w-full appearance-none pl-4 pr-10 py-2.5 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-electric-amber cursor-pointer"
          >
            {SORT_OPTIONS.map((opt, i) => (
              <option key={opt} value={i}>
                Sort by: {opt}
              </option>
            ))}
          </select>
          <ChevronDown
            className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-light-on-surface-muted dark:text-dark-on-surface-muted pointer-events-none"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}
