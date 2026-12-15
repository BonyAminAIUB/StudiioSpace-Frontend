"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Calendar, Clock, Users, Zap, ChevronDown } from "lucide-react";
import { useSession } from "@/lib/auth-client";

interface BookingWidgetProps {
  studioId: string;
  hourlyRate: number;
  securityDeposit: number;
  instantBook: boolean;
  onBook: (booking: {
    date: string;
    startTime: string;
    duration: number;
    crewSize: string;
    subtotal: number;
    total: number;
  }) => void;
}

const TIME_OPTIONS = [
  "6:00 AM", "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM",
  "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM",
  "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM",
];

const DURATION_OPTIONS = [2, 3, 4, 5, 6, 8, 10, 12];

const CREW_OPTIONS = [
  "1-10 Crew", "11-20 Crew", "21-30 Crew", "31-40 Crew", "40+ Crew",
];

export function BookingWidget({
  studioId,
  hourlyRate,
  securityDeposit,
  instantBook,
  onBook,
}: BookingWidgetProps) {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [date, setDate] = useState("2026-12-18");
  const [startTime, setStartTime] = useState("10:00 AM");
  const [duration, setDuration] = useState(4);
  const [crewSize, setCrewSize] = useState("1-10 Crew");

  const subtotal = hourlyRate * duration;
  const total = subtotal + securityDeposit;

  const formattedDate = useMemo(() => {
    try {
      const d = new Date(date + "T00:00:00");
      return d.toLocaleDateString("en-US", {
        month: "2-digit",
        day: "2-digit",
        year: "numeric",
      });
    } catch {
      return date;
    }
  }, [date]);

  const handleBook = () => {
    // Session still resolving — don't judge the visitor yet.
    if (isPending) return;

    // Booking is only available to signed-in users: no session → no modal.
    if (!session?.user) {
      toast.error("Please log in to book a studio slot", {
        description: "Sign in to reserve this studio and manage your bookings.",
      });
      router.push(`/login?callbackUrl=${encodeURIComponent(`/studios/${studioId}`)}`);
      return;
    }

    onBook({ date: formattedDate, startTime, duration, crewSize, subtotal, total });
  };

  return (
    <div className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline overflow-hidden">
      {/* Price Header */}
      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <div className="flex items-baseline gap-1">
          <span className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
            ${hourlyRate}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
            /hr
          </span>
        </div>
        {instantBook && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-vibrant-indigo/15 text-vibrant-indigo dark:bg-dark-secondary/15 dark:text-dark-secondary font-label text-label-sm">
            <Zap className="w-3 h-3" aria-hidden="true" />
            Instant Book
          </span>
        )}
      </div>

      <div className="px-5 pb-5 flex flex-col gap-4">
        {/* Shoot Date */}
        <div>
          <label htmlFor="shoot-date" className="block font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase tracking-wide mb-1.5">
            Shoot Date
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-light-on-surface-muted dark:text-dark-on-surface-muted pointer-events-none" aria-hidden="true" />
            <input
              id="shoot-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-electric-amber"
            />
          </div>
        </div>

        {/* Start Time + Duration */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="start-time" className="block font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase tracking-wide mb-1.5">
              Start Time
            </label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-light-on-surface-muted dark:text-dark-on-surface-muted pointer-events-none" aria-hidden="true" />
              <select
                id="start-time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full appearance-none pl-10 pr-8 py-2.5 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-electric-amber cursor-pointer"
              >
                {TIME_OPTIONS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-light-on-surface-muted dark:text-dark-on-surface-muted pointer-events-none" aria-hidden="true" />
            </div>
          </div>
          <div>
            <label htmlFor="duration" className="block font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase tracking-wide mb-1.5">
              Duration
            </label>
            <div className="relative">
              <select
                id="duration"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full appearance-none pl-4 pr-8 py-2.5 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-electric-amber cursor-pointer"
              >
                {DURATION_OPTIONS.map((h) => (
                  <option key={h} value={h}>{h} Hours</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-light-on-surface-muted dark:text-dark-on-surface-muted pointer-events-none" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Crew Size */}
        <div>
          <label htmlFor="crew-size" className="block font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase tracking-wide mb-1.5">
            Crew Size
          </label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-light-on-surface-muted dark:text-dark-on-surface-muted pointer-events-none" aria-hidden="true" />
            <select
              id="crew-size"
              value={crewSize}
              onChange={(e) => setCrewSize(e.target.value)}
              className="w-full appearance-none pl-10 pr-8 py-2.5 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-electric-amber cursor-pointer"
            >
              {CREW_OPTIONS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-light-on-surface-muted dark:text-dark-on-surface-muted pointer-events-none" aria-hidden="true" />
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="flex flex-col gap-2.5 pt-4 border-t border-light-outline dark:border-dark-outline">
          <div className="flex items-center justify-between">
            <span className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
              ${hourlyRate} × {duration} hours
            </span>
            <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
              ${subtotal}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Refundable Security Deposit
            </span>
            <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
              ${securityDeposit}
            </span>
          </div>
          <div className="flex items-center justify-between pt-2.5 border-t border-light-outline dark:border-dark-outline">
            <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
              Total Due
            </span>
            <span className="font-headline text-title-lg text-electric-amber tabular-nums">
              ${total}
            </span>
          </div>
        </div>

        {/* Book Button */}
        <button
          type="button"
          onClick={handleBook}
          disabled={isPending}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change disabled:opacity-60 disabled:pointer-events-none"
        >
          <Zap className="w-4 h-4" aria-hidden="true" />
          Book Workspace Now
        </button>

        {/* Fine Print */}
        <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted text-center leading-relaxed">
          You won&apos;t be charged until the host confirms
          <br />
          • Free cancellation 48hr prior
        </p>
      </div>
    </div>
  );
}
