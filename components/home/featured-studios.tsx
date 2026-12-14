import { Bolt } from "lucide-react";
import { FeaturedStudiosGrid } from "./featured-studios-grid";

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

      <FeaturedStudiosGrid />
    </section>
  );
}
