"use client";

import { Suspense, useState, useMemo, useCallback, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";

import { apiGet, normalizeStudios } from "@/lib/api";
import type { Studio } from "@/types/studio";
import { CATEGORY_OPTIONS, PRICE_OPTIONS } from "@/lib/mock-studios";
import { StudiosHeader } from "@/components/studios/studios-header";
import { StudiosFilterBar } from "@/components/studios/studios-filter-bar";
import { StudiosCategoryPills } from "@/components/studios/studios-category-pills";
import { StudiosGrid } from "@/components/studios/studios-grid";
import { StudiosPagination } from "@/components/studios/studios-pagination";
import { StudiosEmptyState } from "@/components/studios/studios-empty-state";
import { StudioCardSkeletonGrid } from "@/components/skeletons/studio-card-skeleton";
import StudiosLoading from "./loading";

const PAGE_SIZE = 6;

function StudiosExplorer() {
  const searchParams = useSearchParams();

  // Studios come from the Express API; price + sort are applied client-side.
  const [studios, setStudios] = useState<Studio[] | null>(null);
  const [search, setSearch] = useState("");

  // `?category=…` pre-selection. On a hard load `useSearchParams` can be empty
  // for the first (hydration) render and populate right after, so the value is
  // resolved during render and synced into state instead of captured once.
  const categoryParam = searchParams.get("category");
  const urlCategory =
    categoryParam && (CATEGORY_OPTIONS as readonly string[]).includes(categoryParam)
      ? categoryParam
      : "All Studios";

  const [activeCategory, setActiveCategory] = useState<string>(urlCategory);
  const [prevUrlCategory, setPrevUrlCategory] = useState<string>(urlCategory);
  if (prevUrlCategory !== urlCategory) {
    setPrevUrlCategory(urlCategory);
    setActiveCategory(urlCategory);
  }

  const [priceIndex, setPriceIndex] = useState(0);
  const [sortIndex, setSortIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [previewEmpty, setPreviewEmpty] = useState(false);

  useEffect(() => {
    let cancelled = false;

    apiGet<unknown[]>("/api/studios")
      .then((rows) => {
        if (!cancelled) setStudios(normalizeStudios(rows));
      })
      .catch((error: Error) => {
        if (cancelled) return;
        setStudios([]);
        toast.error("Couldn't load studios", { description: error.message });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Filter + sort logic
  const filteredStudios = useMemo(() => {
    if (previewEmpty) return [];

    let results = [...(studios ?? [])];

    // Category filter
    if (activeCategory !== "All Studios") {
      results = results.filter((s) => s.category === activeCategory);
    }

    // Price filter
    const priceRange = PRICE_OPTIONS[priceIndex];
    if (priceRange) {
      results = results.filter(
        (s) => s.hourlyRate >= priceRange.min && s.hourlyRate < priceRange.max
      );
    }

    // Search filter
    const query = search.trim().toLowerCase();
    if (query) {
      results = results.filter(
        (s) =>
          s.title.toLowerCase().includes(query) ||
          s.location.toLowerCase().includes(query) ||
          s.category.toLowerCase().includes(query) ||
          s.spec?.toLowerCase().includes(query)
      );
    }

    // Sort
    switch (sortIndex) {
      case 1: // Price: Low to High
        results.sort((a, b) => a.hourlyRate - b.hourlyRate);
        break;
      case 2: // Price: High to Low
        results.sort((a, b) => b.hourlyRate - a.hourlyRate);
        break;
      case 3: // Newest (by createdAt, falling back to the ObjectId)
        results.sort((a, b) => {
          const aTime = a.createdAt ? Date.parse(a.createdAt) : NaN;
          const bTime = b.createdAt ? Date.parse(b.createdAt) : NaN;
          if (Number.isFinite(aTime) && Number.isFinite(bTime)) {
            return bTime - aTime;
          }
          return String(b._id).localeCompare(String(a._id));
        });
        break;
      default: // Top Rated
        results.sort((a, b) => b.rating - a.rating);
    }

    return results;
  }, [studios, search, activeCategory, priceIndex, sortIndex, previewEmpty]);

  const totalPages = Math.max(1, Math.ceil(filteredStudios.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pageStudios = filteredStudios.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleReset = useCallback(() => {
    setSearch("");
    setActiveCategory("All Studios");
    setPriceIndex(0);
    setSortIndex(0);
    setCurrentPage(1);
    setPreviewEmpty(false);
  }, []);

  const handlePreviewEmpty = useCallback(() => {
    setPreviewEmpty((prev) => !prev);
    setCurrentPage(1);
  }, []);

  const isLoading = studios === null;
  const isEmpty = !isLoading && filteredStudios.length === 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <StudiosHeader
        totalCount={filteredStudios.length}
        onPreviewEmpty={handlePreviewEmpty}
      />

      <StudiosFilterBar
        search={search}
        onSearchChange={(v) => {
          setSearch(v);
          setCurrentPage(1);
        }}
        priceIndex={priceIndex}
        onPriceChange={(i) => {
          setPriceIndex(i);
          setCurrentPage(1);
        }}
        sortIndex={sortIndex}
        onSortChange={(i) => {
          setSortIndex(i);
          setCurrentPage(1);
        }}
      />

      <StudiosCategoryPills
        activeCategory={activeCategory}
        onCategoryChange={(cat) => {
          setActiveCategory(cat);
          setCurrentPage(1);
        }}
      />

      {isLoading ? (
        <div aria-busy="true" aria-label="Loading studios">
          <StudioCardSkeletonGrid count={6} />
        </div>
      ) : isEmpty ? (
        <StudiosEmptyState onReset={handleReset} />
      ) : (
        <>
          <StudiosGrid studios={pageStudios} />
          {totalPages > 1 && (
            <StudiosPagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </>
      )}
    </div>
  );
}

export default function StudiosPage() {
  // useSearchParams requires a Suspense boundary under cacheComponents.
  return (
    <Suspense fallback={<StudiosLoading />}>
      <StudiosExplorer />
    </Suspense>
  );
}
