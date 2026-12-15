"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSession } from "@/lib/auth-client";

/** Branded StudioSpace shimmer shown while the session resolves. */
function ProtectedRouteSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Checking your session"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-pulse"
    >
      <div className="flex flex-col gap-3 mb-8">
        <div className="h-9 w-64 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        <div className="h-4 w-96 max-w-full rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
      </div>
      <div className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-6 flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-electric-amber/20" />
          <div className="h-5 w-48 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="h-10 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated"
            />
          ))}
        </div>
        <div className="h-28 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        <div className="h-10 w-44 rounded bg-electric-amber/30 self-end" />
      </div>
      <span className="sr-only">Loading protected content…</span>
    </div>
  );
}

interface ProtectedRouteProps {
  children: ReactNode;
  /** Rendered while `isPending` is true — never redirects prematurely. */
  skeleton?: ReactNode;
}

/**
 * Guards private StudioSpace routes.
 *
 * While `useSession().isPending` is true we render the branded skeleton
 * instead of redirecting, so reloading a private route keeps a logged-in
 * user on that page (no bounce to /login).
 */
export function ProtectedRoute({ children, skeleton }: ProtectedRouteProps) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  const isAuthenticated = Boolean(session?.user);

  useEffect(() => {
    // Only redirect once the session has actually resolved.
    if (isPending || isAuthenticated) return;

    const callbackURL = encodeURIComponent(pathname);
    router.replace(`/login?callbackURL=${callbackURL}`);
  }, [isPending, isAuthenticated, pathname, router]);

  // Session still loading → branded skeleton, no redirect.
  if (isPending) {
    return <>{skeleton ?? <ProtectedRouteSkeleton />}</>;
  }

  // Authenticated → render the private page.
  if (isAuthenticated) {
    return <>{children}</>;
  }

  // Unauthenticated → keep the skeleton up for the split second the
  // redirect takes, so the page never flashes private content.
  return <>{skeleton ?? <ProtectedRouteSkeleton />}</>;
}
