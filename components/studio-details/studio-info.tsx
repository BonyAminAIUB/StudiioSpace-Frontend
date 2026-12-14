"use client";

import {
  Star,
  MapPin,
  BadgeCheck,
  Users,
  Ruler,
  MoveVertical,
  Zap,
  Lightbulb,
  Blinds,
  ArrowUpDown,
  DoorOpen,
  Wifi,
  Wind,
  Car,
} from "lucide-react";
import type { StudioDetail } from "@/lib/mock-studio-detail";

const AMENITY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  lightbulb: Lightbulb,
  zap: Zap,
  blinds: Blinds,
  "arrow-up-down": ArrowUpDown,
  "door-open": DoorOpen,
  wifi: Wifi,
  wind: Wind,
  car: Car,
};

interface StudioInfoProps {
  detail: StudioDetail;
}

export function StudioInfo({ detail }: StudioInfoProps) {
  return (
    <div className="flex flex-col gap-8">
      {/* Badges Row */}
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-vibrant-indigo/15 text-vibrant-indigo dark:bg-dark-secondary/15 dark:text-dark-secondary font-label text-label-md">
          {detail.category}
        </span>
        <span className="inline-flex items-center gap-1 font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
          <Star className="w-3.5 h-3.5 text-electric-amber" fill="currentColor" aria-hidden="true" />
          {detail.rating.toFixed(1)} • {detail.reviewCount} reviews
        </span>
        {detail.verified && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success/10 text-success font-label text-label-md">
            <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
            Verified Studio
          </span>
        )}
      </div>

      {/* Title */}
      <div>
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface leading-tight">
          {detail.title} — {detail.subtitle}
        </h1>
        <p className="inline-flex items-center gap-1.5 mt-3 font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
          <MapPin className="w-4 h-4 text-electric-amber" aria-hidden="true" />
          {detail.location}, {detail.state}
        </p>
      </div>

      {/* Quick Specs Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Max Capacity", value: detail.specs.maxCapacity, icon: Users },
          { label: "Area", value: detail.specs.area, icon: Ruler },
          { label: "Ceiling", value: detail.specs.ceiling, icon: MoveVertical },
          { label: "Power", value: detail.specs.power, icon: Zap },
        ].map((spec) => (
          <div
            key={spec.label}
            className="rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline p-3.5"
          >
            <div className="flex items-center gap-1.5 mb-1">
              <spec.icon className="w-3.5 h-3.5 text-electric-amber" aria-hidden="true" />
              <span className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase tracking-wide">
                {spec.label}
              </span>
            </div>
            <p className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {spec.value}
            </p>
          </div>
        ))}
      </div>

      {/* Host Profile Card */}
      <div className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-5">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div className="flex items-center gap-3 flex-1">
            <span className="w-11 h-11 rounded-full bg-vibrant-indigo dark:bg-dark-secondary text-white dark:text-dark-on-secondary font-label text-label-lg inline-flex items-center justify-center shrink-0">
              {detail.host.initials}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {detail.host.name}
                </span>
                {detail.host.verified && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-vibrant-indigo/15 text-vibrant-indigo dark:bg-dark-secondary/15 dark:text-dark-secondary font-label text-label-sm">
                    <BadgeCheck className="w-3 h-3" aria-hidden="true" />
                    Verified Studio Host
                  </span>
                )}
              </div>
              <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mt-0.5">
                {detail.host.bio}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-success/10 text-success font-label text-label-sm shrink-0 self-start">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" aria-hidden="true" />
            {detail.host.responseTime}
          </span>
        </div>
      </div>

      {/* Studio Overview */}
      <div>
        <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-3">
          Studio Overview
        </h2>
        <div className="flex flex-col gap-4">
          {detail.overview.map((paragraph, i) => (
            <p key={i} className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {/* Included Amenities & Gear */}
      <div>
        <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-4">
          Included Amenities & Gear
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {detail.amenities.map((amenity) => {
            const Icon = AMENITY_ICONS[amenity.icon] ?? Lightbulb;
            return (
              <span
                key={amenity.label}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
              >
                <Icon className="w-4 h-4 text-electric-amber shrink-0" aria-hidden="true" />
                {amenity.label}
              </span>
            );
          })}
        </div>
      </div>

      {/* Creator Reviews */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Creator Reviews
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1">
              Verified feedback from recent film, editorial, and commercial productions.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline shrink-0">
            <Star className="w-4 h-4 text-electric-amber" fill="currentColor" aria-hidden="true" />
            <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {detail.reviewSummary.average.toFixed(1)}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
              ({detail.reviewSummary.total} reviews)
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {detail.reviews.map((review) => (
            <div
              key={review.author}
              className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-5"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-on-surface dark:text-dark-on-surface font-label text-label-md inline-flex items-center justify-center shrink-0">
                    {review.initials}
                  </span>
                  <div>
                    <p className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {review.author}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {review.role} • {review.date}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 shrink-0">
                  <Star className="w-3.5 h-3.5 text-electric-amber" fill="currentColor" aria-hidden="true" />
                  <span className="font-label text-label-md tabular-nums text-light-on-surface dark:text-dark-on-surface">
                    {review.rating.toFixed(1)}
                  </span>
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted leading-relaxed">
                {review.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
