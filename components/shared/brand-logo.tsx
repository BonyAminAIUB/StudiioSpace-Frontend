import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
}

function ApertureIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" />
      <line x1="12" y1="3" x2="14.5" y2="9.5" />
      <line x1="21" y1="12" x2="14.5" y2="14.5" />
      <line x1="12" y1="21" x2="9.5" y2="14.5" />
      <line x1="3" y1="12" x2="9.5" y2="9.5" />
    </svg>
  );
}

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-amber rounded-sm",
        className
      )}
    >
      <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary">
        <ApertureIcon />
      </span>
      <span className="font-headline text-title-lg tracking-tight text-light-on-surface dark:text-dark-on-surface">
        StudioSpace
      </span>
    </Link>
  );
}
