"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const TABS = [
  { label: "Add New Studio", href: "/add-studio" },
  { label: "My Studio Listings", href: "/my-listings" },
  { label: "My Bookings", href: "/my-bookings" },
] as const;

export function DashboardNav() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/add-studio"
      ? pathname === "/add-studio" || pathname.startsWith("/studios/edit")
      : pathname === href;

  return (
    <div className="border-b border-light-outline dark:border-dark-outline bg-light-surface/90 dark:bg-dark-surface/90 backdrop-blur-md sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Dashboard"
          className="flex items-center gap-6 overflow-x-auto h-12"
        >
          <span className="hidden sm:inline shrink-0 font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
            Overview / Dashboard
          </span>
          {TABS.map((tab) => {
            const active = isActive(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={cn(
                  "relative h-12 inline-flex items-center shrink-0 font-label text-label-sm transition-colors duration-state-change",
                  active
                    ? "text-light-on-surface dark:text-dark-on-surface"
                    : "text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface"
                )}
              >
                {tab.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-electric-amber rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
