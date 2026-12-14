"use client";

import { useState, useMemo, useCallback } from "react";
import {
  ALL_STUDIOS,
  PRICE_OPTIONS,
} from "@/lib/mock-studios";
import { StudiosHeader } from "@/components/studios/studios-header";
import { StudiosFilterBar } from "@/components/studios/studios-filter-bar";
import { StudiosCategoryPills } from "@/components/studios/studios-category-pills";
import { StudiosGrid } from "@/components/studios/studios-grid";
import { StudiosPagination } from "@/components/studios/studios-pagination";
import { StudiosEmptyState } from "@/components/studios/studios-empty-state";

const TOTAL_PAGES = 12;

export default function StudiosPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All Studios");
  const [priceIndex, setPriceIndex] = useState(0);
  const [sortIndex, setSortIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [previewEmpty, setPreviewEmpty] = useState(false);

  // Filter + sort logic
  const filteredStudios = useMemo(() => {
    if (previewEmpty) return [];

    let results = [...ALL_STUDIOS];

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
      case 3: // Newest (by _id descending as mock)
        results.sort((a, b) => Number(b._id) - Number(a._id));
        break;
      default: // Top Rated
        results.sort((a, b) => b.rating - a.rating);
    }

    return results;
  }, [search, activeCategory, priceIndex, sortIndex, previewEmpty]);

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

  const isEmpty = filteredStudios.length === 0;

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

      {isEmpty ? (
        <StudiosEmptyState onReset={handleReset} />
      ) : (
        <>
          <StudiosGrid studios={filteredStudios} />
          <StudiosPagination
            currentPage={currentPage}
            totalPages={TOTAL_PAGES}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
}
