"use client";

import { useEffect, useState } from "react";
import { MOCK_FEATURED_STUDIOS } from "@/lib/mock-data";
import { StudioCard } from "./studio-card";
import { StudioCardSkeletonGrid } from "@/components/skeletons/studio-card-skeleton";

/**
 * Featured Studios grid with a branded skeleton shimmer during the
 * initial (simulated) data load. Swap the timeout for the real
 * API/Suspense data source when the backend lands.
 */
export function FeaturedStudiosGrid() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div aria-busy="true" aria-label="Loading featured studios">
        <StudioCardSkeletonGrid count={MOCK_FEATURED_STUDIOS.length} />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
      {MOCK_FEATURED_STUDIOS.map((studio) => (
        <StudioCard key={studio._id} studio={studio} />
      ))}
    </div>
  );
}
