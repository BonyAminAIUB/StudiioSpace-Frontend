"use client";

import { useState } from "react";
import { X, Calendar, Clock, Users, Zap, FileText, CheckCircle2 } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  studioTitle: string;
  booking: {
    date: string;
    startTime: string;
    duration: number;
    crewSize: string;
    subtotal: number;
    total: number;
  };
}

export function BookingModal({ isOpen, onClose, studioTitle, booking }: BookingModalProps) {
  const [notes, setNotes] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = () => {
    setConfirmed(true);
    setTimeout(() => {
      setConfirmed(false);
      setNotes("");
      onClose();
    }, 2500);
  };

  const handleClose = () => {
    setConfirmed(false);
    setNotes("");
    onClose();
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
      <div className="relative w-full max-w-lg rounded-xl bg-light-surface-card/95 dark:bg-dark-surface-card/95 backdrop-blur-xl border border-light-outline dark:border-dark-outline shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            {confirmed ? "Booking Requested!" : "Confirm Your Booking"}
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

        {confirmed ? (
          /* Success State */
          <div className="px-6 pb-8 flex flex-col items-center text-center gap-4">
            <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success/15 text-success">
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            </span>
            <div>
              <p className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface mb-1">
                Reservation request sent!
              </p>
              <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {studioTitle} — {booking.date} at {booking.startTime}
                <br />
                You&apos;ll receive a confirmation once the host approves.
              </p>
            </div>
          </div>
        ) : (
          /* Confirmation Form */
          <div className="px-6 pb-6 flex flex-col gap-5">
            {/* Studio Name */}
            <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {studioTitle}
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
                className="flex-1 inline-flex items-center justify-center px-4 py-3 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-state-change"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
              >
                <Zap className="w-4 h-4" aria-hidden="true" />
                Confirm & Request Slot
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
