"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { X, Calendar, Clock, Users, Zap, FileText, Loader2 } from "lucide-react";
import { ApiError, apiPost } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

interface BookingModalStudio {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  location: string;
  hourlyRate: number;
  securityDeposit: number;
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  studio: BookingModalStudio;
  booking: {
    date: string;
    startTime: string;
    duration: number;
    crewSize: string;
    subtotal: number;
    total: number;
  };
}

/**
 * Adds `hours` to a `"10:00 AM"`-style clock time, wrapping past midnight
 * and returning the same 12-hour format the backend stores as `endTime`.
 */
function addHoursToTime(time: string, hours: number): string {
  const match = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return time;

  const minutes = match[2];
  let hour24 = Number(match[1]) % 12;
  if (match[3].toUpperCase() === "PM") hour24 += 12;

  const end24 = (hour24 + hours) % 24;
  const endHour = end24 % 12 === 0 ? 12 : end24 % 12;
  const suffix = end24 < 12 ? "AM" : "PM";
  return `${endHour}:${minutes} ${suffix}`;
}

export function BookingModal({ isOpen, onClose, studio, booking }: BookingModalProps) {
  const router = useRouter();
  const { data: session } = useSession();

  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleClose = () => {
    if (submitting) return;
    setNotes("");
    onClose();
  };

  const handleConfirm = async () => {
    if (submitting) return;

    // Booking is only available to signed-in users (defensive — the widget
    // already gates the modal, but a expired session could still land here).
    if (!session?.user) {
      toast.error("Please log in to book a studio slot", {
        description: "Sign in to reserve this studio and manage your bookings.",
      });
      router.push(`/login?callbackUrl=${encodeURIComponent(`/studios/${studio.id}`)}`);
      return;
    }

    setSubmitting(true);
    try {
      await apiPost("/api/bookings", {
        studioId: studio.id,
        studioTitle: studio.title,
        studioImage: studio.imageUrl,
        studioLocation: studio.location,
        userEmail: session.user.email,
        userName: session.user.name,
        date: booking.date,
        startTime: booking.startTime,
        endTime: addHoursToTime(booking.startTime, booking.duration),
        hours: booking.duration,
        crewSize: booking.crewSize,
        hourlyRate: studio.hourlyRate,
        securityDeposit: studio.securityDeposit,
        totalAmount: booking.total,
        notes: notes.trim(),
      });

      toast.success("Booking requested!", {
        description: `${studio.title} — ${booking.date} at ${booking.startTime}. Track it under My Bookings.`,
      });
      setNotes("");
      setSubmitting(false);
      onClose();
      router.push("/my-bookings");
    } catch (error) {
      setSubmitting(false);
      if (error instanceof ApiError && error.status === 409) {
        // Server-side double-booking collision — show its exact message.
        toast.error("That time slot is already taken", {
          description: error.message,
        });
        return;
      }
      toast.error("Couldn't request the slot", {
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        className="relative w-full max-w-lg rounded-xl bg-light-surface-card/95 dark:bg-dark-surface-card/95 backdrop-blur-xl border border-light-outline dark:border-dark-outline shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <h2
            id="booking-modal-title"
            className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface"
          >
            Confirm Your Booking
          </h2>
          <button
            type="button"
            aria-label="Close modal"
            onClick={handleClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline dark:border-dark-outline text-light-on-surface-muted dark:text-dark-on-surface-muted hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-state-change"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Confirmation Form */}
        <div className="px-6 pb-6 flex flex-col gap-5">
          {/* Studio Name */}
          <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {studio.title} — {studio.subtitle}
          </p>

          {/* Reservation Summary */}
          <div className="rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline p-4 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-electric-amber shrink-0" aria-hidden="true" />
              <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                {booking.date}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-electric-amber shrink-0" aria-hidden="true" />
              <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                {booking.startTime} • {booking.duration} hours
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-4 h-4 text-electric-amber shrink-0" aria-hidden="true" />
              <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                {booking.crewSize}
              </span>
            </div>
            <div className="flex items-center justify-between pt-3 mt-1 border-t border-light-outline dark:border-dark-outline">
              <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                Total Due
              </span>
              <span className="font-headline text-title-lg text-electric-amber tabular-nums">
                ${booking.total}
              </span>
            </div>
          </div>

          {/* Production Notes */}
          <div>
            <label
              htmlFor="production-notes"
              className="block font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase tracking-wide mb-1.5"
            >
              Production Notes (optional)
            </label>
            <div className="relative">
              <FileText className="absolute left-3 top-3 w-4 h-4 text-light-on-surface-muted dark:text-dark-on-surface-muted pointer-events-none" aria-hidden="true" />
              <textarea
                id="production-notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="Any special requirements, load-in times, or equipment needs..."
                className="w-full pl-10 pr-4 py-2.5 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-electric-amber resize-none"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleClose}
              disabled={submitting}
              className="flex-1 inline-flex items-center justify-center px-4 py-3 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-state-change disabled:opacity-60 disabled:pointer-events-none"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={submitting}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change disabled:opacity-60 disabled:pointer-events-none"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  Requesting Slot…
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" aria-hidden="true" />
                  Confirm & Request Slot
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
