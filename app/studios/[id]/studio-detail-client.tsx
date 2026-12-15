"use client";

import { useEffect, useState } from "react";
import { notFound } from "next/navigation";
import { toast } from "sonner";
import { RotateCcw, TriangleAlert } from "lucide-react";

import { ApiError, apiGet, normalizeStudio } from "@/lib/api";
import { buildStudioDetail } from "@/lib/build-studio-detail";
import type { StudioDetail } from "@/lib/mock-studio-detail";
import { StudioGallery } from "@/components/studio-details/studio-gallery";
import { StudioInfo } from "@/components/studio-details/studio-info";
import { BookingWidget } from "@/components/studio-details/booking-widget";
import { BookingModal } from "@/components/studio-details/booking-modal";
import { StudioDetailsSkeleton } from "@/components/skeletons/studio-details-skeleton";

interface BookingData {
  date: string;
  startTime: string;
  duration: number;
  crewSize: string;
  subtotal: number;
  total: number;
}

type LoadState = "loading" | "ready" | "missing" | "error";

interface StudioDetailClientProps {
  id: string;
}

export function StudioDetailClient({ id }: StudioDetailClientProps) {
  const [detail, setDetail] = useState<StudioDetail | null>(null);
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [attempt, setAttempt] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [booking, setBooking] = useState<BookingData | null>(null);

  // Reset to the loading state when the id or a retry changes (render-time
  // adjustment instead of a synchronous setState inside the effect).
  const [prevRequest, setPrevRequest] = useState({ id, attempt });
  if (prevRequest.id !== id || prevRequest.attempt !== attempt) {
    setPrevRequest({ id, attempt });
    setLoadState("loading");
  }

  useEffect(() => {
    let cancelled = false;

    apiGet<unknown>(`/api/studios/${id}`)
      .then((doc) => {
        if (cancelled) return;
        setDetail(buildStudioDetail(normalizeStudio(doc)));
        setLoadState("ready");
      })
      .catch((error: ApiError) => {
        if (cancelled) return;
        // Invalid or unknown ObjectId → real404 page.
        if (error.status === 404 || error.status === 400) {
          setLoadState("missing");
          return;
        }
        setLoadState("error");
        toast.error("Couldn't load this studio", { description: error.message });
      });

    return () => {
      cancelled = true;
    };
  }, [id, attempt]);

  // Unknown studio → Next.js 404 (thrown during render, never in the effect).
  if (loadState === "missing") {
    notFound();
  }

  if (loadState === "loading" || !detail) {
    return (
      <div aria-busy="true" aria-label="Loading studio details">
        <StudioDetailsSkeleton />
      </div>
    );
  }

  if (loadState === "error") {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-lg mx-auto rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-8 text-center">
          <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-error/10 text-error mb-4">
            <TriangleAlert className="w-6 h-6" aria-hidden="true" />
          </span>
          <h1 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            We couldn&apos;t load this studio
          </h1>
          <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2">
            The StudioSpace API didn&apos;t respond. Check that the backend is
            running, then try again.
          </p>
          <button
            type="button"
            onClick={() => setAttempt((n) => n + 1)}
            className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const handleBook = (bookingData: BookingData) => {
    setBooking(bookingData);
    setIsModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <StudioGallery
        studioId={detail._id}
        category={detail.category}
        title={detail.title}
        gallery={detail.gallery}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Studio Info */}
        <div className="lg:col-span-2">
          <StudioInfo detail={detail} />
        </div>

        {/* Right: Booking Widget (sticky) */}
        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-24">
            <BookingWidget
              studioId={detail._id}
              hourlyRate={detail.hourlyRate}
              securityDeposit={detail.securityDeposit}
              instantBook={detail.instantBook}
              onBook={handleBook}
            />
          </div>
        </div>
      </div>

      {/* Booking Confirmation Modal */}
      {booking && (
        <BookingModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          studio={{
            id: detail._id,
            title: detail.title,
            subtitle: detail.subtitle,
            imageUrl: detail.imageUrl,
            location: detail.location,
            hourlyRate: detail.hourlyRate,
            securityDeposit: detail.securityDeposit,
          }}
          booking={booking}
        />
      )}
    </div>
  );
}
