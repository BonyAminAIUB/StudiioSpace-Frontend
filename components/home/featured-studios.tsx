import { Bolt } from "lucide-react";
import { MOCK_FEATURED_STUDIOS } from "@/lib/mock-data";
import { StudioCard } from "./studio-card";

export function FeaturedStudios() {
  return (
    <section
      id="featured-studios"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-light-outline dark:border-dark-outline"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Featured Studios
          </h2>
          <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1">
            Top-rated workspaces vetted for acoustics, rigging, and natural or
            controlled light.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline font-label text-label-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
          <Bolt className="w-4 h-4 text-electric-amber" aria-hidden="true" />
          Instant Booking Enabled
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {MOCK_FEATURED_STUDIOS.map((studio) => (
          <StudioCard key={studio._id} studio={studio} />
        ))}
      </div>
    </section>
  );
}
