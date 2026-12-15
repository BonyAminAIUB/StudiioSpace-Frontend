"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Calendar,
  Clock,
  MapPin,
  FileDown,
  XCircle,
  RotateCcw,
  TriangleAlert,
} from "lucide-react";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { DashboardListSkeleton } from "@/components/skeletons/dashboard-list-skeleton";
import { ApiError, apiGetAuth, apiPatch, normalizeBookings } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import {
  generateBookingInvoicePdf,
  invoiceIdFor,
} from "@/lib/generate-invoice-pdf";
import type { BookingRecord, BookingStatus } from "@/types/booking";
import { cn } from "@/lib/utils";

const STATUS_TABS = [
  "All Bookings",
  "Pending",
  "Confirmed",
  "Completed",
  "Cancelled",
] as const;

const STATUS_STYLES: Record<BookingStatus, string> = {
  Confirmed: "bg-success/15 text-success",
  Pending: "bg-electric-amber/15 text-electric-amber",
  Completed: "bg-vibrant-indigo/15 text-vibrant-indigo dark:bg-dark-secondary/15 dark:text-dark-secondary",
  Cancelled: "bg-error/15 text-error",
};

type LoadState = "loading" | "ready" | "error";

/** Renders the price line under the booking total, per status. */
function depositNoteFor(booking: BookingRecord): string {
  if (booking.status === "Cancelled") return "Deposit not charged";
  if (booking.status === "Completed") return "Deposit refunded";
  return `Incl. $${booking.securityDeposit} deposit`;
}

export default function MyBookingsPage() {
  const { data: session } = useSession();
  const email = session?.user?.email ?? "";

  const [activeTab, setActiveTab] = useState<(typeof STATUS_TABS)[number]>(
    "All Bookings"
  );
  const [bookings, setBookings] = useState<BookingRecord[] | null>(null);
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!email) return;
    let cancelled = false;

    apiGetAuth<unknown[]>(`/api/my-bookings/${encodeURIComponent(email)}`)
      .then((rows) => {
        if (cancelled) return;
        setBookings(normalizeBookings(rows));
        setLoadState("ready");
      })
      .catch((error: ApiError) => {
        if (cancelled) return;
        setBookings([]);
        setLoadState("error");
        toast.error("Couldn't load your bookings", {
          description: error.message,
        });
      });

    return () => {
      cancelled = true;
    };
  }, [email, attempt]);

  const visibleBookings = useMemo(() => {
    if (!bookings) return [];
    if (activeTab === "All Bookings") return bookings;
    return bookings.filter((b) => b.status === activeTab);
  }, [activeTab, bookings]);

  const handleCancelBooking = (booking: BookingRecord) => {
    const previous = bookings ?? [];

    // Optimistic — the badge flips to Cancelled immediately.
    setBookings(
      previous.map((b) =>
        b._id === booking._id ? { ...b, status: "Cancelled" as const } : b
      )
    );

    apiPatch(`/api/bookings/${booking._id}/cancel`, {})
      .then(() => {
        toast.success("Booking cancelled", {
          description: `${booking.studioTitle} on ${booking.date} was cancelled. Your deposit will be refunded.`,
        });
      })
      .catch((error: ApiError) => {
        setBookings(previous); // roll back — e.g. 400 "only pending"
        toast.error("Couldn't cancel booking", {
          description: error.message,
        });
      });
  };

  const handleDownloadInvoice = (booking: BookingRecord) => {
    try {
      generateBookingInvoicePdf({
        invoiceId: invoiceIdFor(booking._id),
        studioName: booking.studioTitle,
        location: booking.studioLocation,
        date: booking.date,
        timeSlot: booking.endTime
          ? `${booking.startTime} – ${booking.endTime}`
          : booking.startTime,
        durationHours: booking.hours,
        hourlyRate: booking.hourlyRate,
        securityDeposit: booking.securityDeposit,
        totalPaid: booking.totalAmount,
        status: booking.status,
        clientEmail: booking.userEmail,
      });
      toast.success("Invoice downloaded", {
        description: `${invoiceIdFor(booking._id)} for ${booking.studioTitle} was saved as PDF.`,
      });
    } catch {
      toast.error("Couldn't generate the invoice", {
        description: "Please try again.",
      });
    }
  };

  const hasBookings = (bookings?.length ?? 0) > 0;
  // Tab with zero matches vs. no bookings at all → friendlier wording.
  const filteredEmpty = hasBookings && activeTab !== "All Bookings";
  const emptyTitle = filteredEmpty
    ? `No ${activeTab.toLowerCase()} bookings`
    : "No bookings yet";
  const emptyBody = filteredEmpty
    ? "When you reserve a studio, it will show up here."
    : "Reserve a studio slot and your reservations will show up here.";

  return (
    <>
      <DashboardNav />

      <ProtectedRoute>
        {/* Fetching — branded bookings skeleton (heading + tabs + cards) */}
        {loadState === "loading" && (
          <div aria-busy="true" aria-label="Loading your bookings">
            <DashboardListSkeleton variant="bookings" />
          </div>
        )}

        {/* Fetch failed */}
        {loadState === "error" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline px-5 py-16 text-center">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-error/10 text-error mb-4">
                <TriangleAlert className="w-6 h-6" aria-hidden="true" />
              </span>
              <p className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-2">
                We couldn&apos;t load your bookings
              </p>
              <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mb-5">
                The StudioSpace API didn&apos;t respond. Check that the backend
                is running, then try again.
              </p>
              <button
                type="button"
                onClick={() => {
                  setLoadState("loading");
                  setAttempt((n) => n + 1);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Loaded */}
        {loadState === "ready" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {/* Header */}
            <div className="mb-7">
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                My Studio Reservations
              </h1>
              <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1.5">
                Track upcoming shoot slots, download production invoices, or manage
                pending requests.
              </p>
            </div>

            {/* Status Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter bookings by status"
              className="flex flex-wrap gap-2 mb-7"
            >
              {STATUS_TABS.map((tab) => {
                const active = tab === activeTab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "px-4 py-2 rounded-full font-label text-label-sm transition-colors duration-state-change",
                      active
                        ? "bg-electric-amber text-dark-on-primary"
                        : "bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated"
                    )}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Booking Cards */}
            {!hasBookings || visibleBookings.length === 0 ? (
              <div className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline px-5 py-16 text-center">
                <p className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-2">
                  {emptyTitle}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mb-5">
                  {emptyBody}
                </p>
                <Link
                  href="/studios"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
                >
                  Explore Studios
                </Link>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {visibleBookings.map((booking) => (
                  <article
                    key={booking._id}
                    className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6"
                  >
                    {/* Thumb */}
                    <span className="w-full sm:w-40 aspect-[16/10] lg:w-40 lg:h-24 rounded overflow-hidden shrink-0 bg-light-surface-elevated dark:bg-dark-surface-elevated">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={booking.studioImage}
                        alt={booking.studioTitle}
                        className="w-full h-full object-cover"
                      />
                    </span>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                          {booking.studioTitle}
                        </h2>
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-label text-label-sm",
                            STATUS_STYLES[booking.status]
                          )}
                        >
                          {booking.status}
                        </span>
                      </div>
                      <p className="inline-flex items-center gap-1.5 mt-1.5 font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                        <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {booking.studioLocation}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2.5 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-electric-amber shrink-0" aria-hidden="true" />
                          {booking.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-electric-amber shrink-0" aria-hidden="true" />
                          {booking.endTime
                            ? `${booking.startTime} – ${booking.endTime}`
                            : booking.startTime}{" "}
                          • {booking.hours} hrs
                        </span>
                      </div>
                    </div>

                    {/* Price + Actions */}
                    <div className="flex flex-row lg:flex-col items-start lg:items-end justify-between gap-3 lg:min-w-[190px] shrink-0">
                      <div className="text-left lg:text-right">
                        <p className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                          ${booking.totalAmount.toLocaleString("en-US")}
                        </p>
                        <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                          {depositNoteFor(booking)}
                        </p>
                      </div>

                      {booking.status === "Confirmed" && (
                        <button
                          type="button"
                          onClick={() => handleDownloadInvoice(booking)}
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm hover:opacity-90 transition-opacity duration-state-change"
                        >
                          <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                          Download PDF Invoice
                        </button>
                      )}

                      {booking.status === "Pending" && (
                        <button
                          type="button"
                          onClick={() => handleCancelBooking(booking)}
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded border border-error text-error bg-transparent font-label text-label-sm hover:bg-error/10 transition-colors duration-state-change"
                        >
                          <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          Cancel Booking
                        </button>
                      )}

                      {booking.status === "Completed" && (
                        <button
                          type="button"
                          onClick={() =>
                            toast.info("Rebooking", {
                              description: `Pick a new slot for ${booking.studioTitle}.`,
                            })
                          }
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-on-surface dark:text-dark-on-surface font-label text-label-sm hover:bg-light-outline dark:hover:bg-dark-outline transition-colors duration-state-change"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          Book Again
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </ProtectedRoute>
    </>
  );
}
