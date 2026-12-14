import { Search, CalendarClock, Zap, Clapperboard } from "lucide-react";

const STEPS = [
  {
    icon: Search,
    title: "1. Discover Spaces",
    description:
      "Filter verified studios by square footage, ceiling height, acoustic rating, and included grip or lighting gear.",
  },
  {
    icon: CalendarClock,
    title: "2. Select Shoot Hours",
    description:
      "Pick your production date and exact call-time blocks with transparent hourly rates and refundable deposit terms.",
  },
  {
    icon: Zap,
    title: "3. Book Instantly",
    description:
      "Lock in your slot, receive load-in instructions, and download a PDF invoice for production accounting.",
  },
  {
    icon: Clapperboard,
    title: "4. Create & Produce",
    description:
      "Arrive to a calibrated room with keycard access, freight elevator support, and 24/7 host assistance.",
  },
] as const;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-light-outline dark:border-dark-outline"
    >
      <div className="max-w-2xl mb-10">
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          How Booking Works
        </h2>
        <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2">
          Go from location scouting to call sheet in four straightforward steps.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {STEPS.map((step) => (
          <article
            key={step.title}
            className="h-full rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-6 flex flex-col gap-4"
          >
            <span className="inline-flex items-center justify-center w-11 h-11 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated text-electric-amber">
              <step.icon className="w-[22px] h-[22px]" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                {step.title}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted text-balance">
                {step.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
