"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import { apiGet, normalizeStudios } from "@/lib/api";
import type { Studio } from "@/types/studio";
import { StudioCard } from "./studio-card";
import { StudioCardSkeletonGrid } from "@/components/skeletons/studio-card-skeleton";

/**
 * Featured Studios grid — pulls the top 6 studios from
 * `GET /api/studios/featured`, showing the branded skeleton while loading.
 */
export function FeaturedStudiosGrid() {
  const [studios, setStudios] = useState<Studio[] | null>(null);

  useEffect(() => {
    let cancelled = false;

    apiGet<unknown[]>("/api/studios/featured")
      .then((rows) => {
        if (!cancelled) setStudios(normalizeStudios(rows));
      })
      .catch((error: Error) => {
        if (cancelled) return;
        setStudios([]);
        toast.error("Couldn't load featured studios", {
          description: error.message,
        });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (studios === null) {
    return (
      <div aria-busy="true" aria-label="Loading featured studios">
        <StudioCardSkeletonGrid count={6} />
      </div>
    );
  }

  if (studios.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card px-6 py-12 text-center">
        <p className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
          No studios published yet
        </p>
        <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2">
          Featured spaces will appear here as soon as hosts list their studios.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
      {studios.map((studio) => (
        <StudioCard key={studio._id} studio={studio} />
      ))}
    </div>
  );
}
