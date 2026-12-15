"use client";

import { useEffect, useState } from "react";
import { notFound } from "next/navigation";
import { toast } from "sonner";
import { RotateCcw, TriangleAlert } from "lucide-react";

import { ApiError, apiGet, normalizeStudio } from "@/lib/api";
import { StudioForm, type StudioFormValues } from "@/components/dashboard/studio-form";
import { EditStudioSkeleton } from "@/components/skeletons/edit-studio-skeleton";

type LoadState = "loading" | "ready" | "missing" | "error";

interface EditStudioClientProps {
  id: string;
}

/** Maps the fetched API document onto the form's initial values. */
function toFormValues(studio: ReturnType<typeof normalizeStudio>): StudioFormValues {
  return {
    title: studio.title,
    category: studio.category,
    hourlyRate: String(studio.hourlyRate ?? ""),
    securityDeposit: String(studio.securityDeposit ?? ""),
    maxCapacity: String(studio.maxCapacity ?? ""),
    location: studio.location,
    imageUrl: studio.imageUrl,
    amenities: studio.amenities ?? [],
    overview: studio.overview ?? "",
  };
}

export function EditStudioClient({ id }: EditStudioClientProps) {
  const [initialValues, setInitialValues] = useState<StudioFormValues | null>(null);
  const [owner, setOwner] = useState<{ name?: string; email?: string } | null>(null);
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [attempt, setAttempt] = useState(0);

  // Reset to loading when the id or a retry changes (render-time adjustment
  // instead of a synchronous setState inside the effect).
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
        const studio = normalizeStudio(doc);
        setInitialValues(toFormValues(studio));
        setOwner({ name: studio.ownerName, email: studio.ownerEmail });
        setLoadState("ready");
      })
      .catch((error: ApiError) => {
        if (cancelled) return;
        // Invalid or unknown ObjectId → real 404 page.
        if (error.status === 404 || error.status === 400) {
          setLoadState("missing");
          return;
        }
        setLoadState("error");
        toast.error("Couldn't load this listing", {
          description: error.message,
        });
      });

    return () => {
      cancelled = true;
    };
  }, [id, attempt]);

  // Unknown studio → Next.js 404 (thrown during render, never in the effect).
  if (loadState === "missing") {
    notFound();
  }

  if (loadState === "loading" || !initialValues) {
    return (
      <div aria-busy="true" aria-label="Loading studio listing">
        <EditStudioSkeleton />
      </div>
    );
  }

  if (loadState === "error") {
    return (
      <div className="max-w-4xl mx-auto rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-8 text-center">
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-error/10 text-error mb-4">
          <TriangleAlert className="w-6 h-6" aria-hidden="true" />
        </span>
        <h1 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
          We couldn&apos;t load this listing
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
    );
  }

  // `key` forces a fresh form (and re-seeded state) when a different studio id
  // is opened; same-id reveals keep any in-progress edits intact.
  return (
    <StudioForm
      key={id}
      mode="edit"
      studioId={id}
      initialValues={initialValues}
      initialOwner={owner ?? undefined}
    />
  );
}
