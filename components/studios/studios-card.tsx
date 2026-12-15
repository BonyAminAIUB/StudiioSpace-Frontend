"use client";

import Link from "next/link";
import { Heart, MapPin, Star } from "lucide-react";
import type { Studio } from "@/types/studio";
import { useWishlist } from "@/lib/wishlist";

interface StudiosCardProps {
  studio: Studio;
}

export function StudiosCard({ studio }: StudiosCardProps) {
  const { isSaved, toggle } = useWishlist();
  const saved = isSaved(studio._id);

  return (
    <article className="h-full rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline overflow-hidden flex flex-col">
      {/* Image */}
      <div className="relative aspect-[16/10] bg-light-surface-elevated dark:bg-dark-surface-elevated overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={studio.imageUrl}
          alt={studio.title}
          className="w-full h-full object-cover"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-dark-surface/85 backdrop-blur-md border border-dark-outline font-label text-label-md text-dark-on-surface">
          {studio.category}
        </span>
        <button
          type="button"
          aria-label={`Save ${studio.title} to wishlist`}
          aria-pressed={saved}
          onClick={() => toggle(studio._id)}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-dark-surface/85 backdrop-blur-md border border-dark-outline inline-flex items-center justify-center transition-colors duration-state-change ${
            saved
              ? "text-electric-amber"
              : "text-dark-on-surface hover:text-electric-amber"
          }`}
        >
          <Heart
            className="w-[18px] h-[18px]"
            fill={saved ? "currentColor" : "none"}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface truncate">
              {studio.title}
            </h3>
            <span className="inline-flex items-center gap-1 shrink-0">
              <Star
                className="w-3.5 h-3.5 text-electric-amber"
                fill="currentColor"
                aria-hidden="true"
              />
              <span className="font-label text-label-md tabular-nums text-light-on-surface dark:text-dark-on-surface">
                {studio.rating.toFixed(1)}
              </span>
            </span>
          </div>
          <p className="inline-flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {studio.location}
          </p>
        </div>

        <footer className="pt-3 border-t border-light-outline dark:border-dark-outline flex flex-col gap-2.5">
          <div className="flex items-baseline justify-between">
            <span className="font-headline text-title-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">
              ${studio.hourlyRate}
              <span className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                /hr
              </span>
            </span>
            <span className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
              {studio.spec ??
                (studio.maxCapacity ? `${studio.maxCapacity} guests` : "—")}
            </span>
          </div>
          <Link
            href={`/studios/${studio._id}`}
            className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
          >
            View Details
          </Link>
        </footer>
      </div>
    </article>
  );
}
