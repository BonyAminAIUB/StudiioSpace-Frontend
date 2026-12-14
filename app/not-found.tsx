import Link from "next/link";
import { Clapperboard, Home, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex items-center justify-center min-h-[calc(100vh-4rem)]">
      <div className="w-full max-w-xl rounded-xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline px-6 sm:px-10 py-12 flex flex-col items-center text-center">
        {/* Icon */}
        <span className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline text-electric-amber mb-7">
          <Clapperboard className="w-9 h-9" aria-hidden="true" />
        </span>

        <p className="font-headline text-display-md-mobile md:text-display-md text-electric-amber tabular-nums leading-none">
          404
        </p>
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface mt-3">
          Scene Not Found
        </h1>
        <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-3 max-w-sm">
          The studio page or production link you&apos;re looking for has wrapped
          or moved.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mt-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            Return to Home
          </Link>
          <Link
            href="/studios"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-light-outline dark:hover:bg-dark-outline transition-colors duration-state-change"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            Explore Studios
          </Link>
        </div>
      </div>
    </div>
  );
}
