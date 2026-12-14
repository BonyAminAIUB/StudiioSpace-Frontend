interface DashboardListSkeletonProps {
  variant?: "listings" | "bookings";
}

export function DashboardListSkeleton({
  variant = "listings",
}: DashboardListSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-pulse"
    >
      {/* Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div className="flex flex-col gap-3">
          <div className="h-9 w-64 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
          <div className="h-4 w-80 max-w-full rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        </div>
        <div className="h-10 w-40 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated shrink-0" />
      </div>

      {/* Filter tabs (bookings only) */}
      {variant === "bookings" && (
        <div className="flex flex-wrap gap-2 mb-7">
          {Array.from({ length: 5 }, (_, i) => (
            <div
              key={i}
              className={`h-9 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated ${
                i === 0 ? "w-28" : "w-24"
              }`}
            />
          ))}
        </div>
      )}

      {variant === "listings" ? (
        /* ── Table rows ── */
        <div className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline overflow-hidden">
          {/* Header row */}
          <div className="hidden md:grid grid-cols-[2.2fr_1fr_0.7fr_0.7fr_0.7fr_1fr] gap-4 px-5 py-3.5 border-b border-light-outline dark:border-dark-outline bg-light-surface-elevated dark:bg-dark-surface-elevated">
            {Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                className="h-3 rounded bg-light-outline/70 dark:bg-dark-outline/70"
                style={{ width: i === 0 ? "60%" : "70%" }}
              />
            ))}
          </div>

          {/* Body rows */}
          {Array.from({ length: 3 }, (_, i) => (
            <div
              key={i}
              className={`px-5 py-4 flex flex-col md:grid md:grid-cols-[2.2fr_1fr_0.7fr_0.7fr_0.7fr_1fr] gap-3 md:gap-4 md:items-center ${
                i !== 2 ? "border-b border-light-outline dark:border-dark-outline" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-14 h-11 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated shrink-0" />
                <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                  <div className="h-4 w-2/3 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
                  <div className="h-3 w-1/2 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
                </div>
              </div>
              <div className="h-6 w-24 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated" />
              <div className="h-4 w-16 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
              <div className="h-4 w-12 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
              <div className="h-4 w-10 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
              <div className="flex items-center gap-2 md:justify-end">
                <div className="h-8 w-20 rounded border border-light-outline dark:border-dark-outline bg-light-surface-elevated dark:bg-dark-surface-elevated" />
                <div className="h-8 w-16 rounded border border-light-outline dark:border-dark-outline bg-light-surface-elevated dark:bg-dark-surface-elevated" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* ── Booking cards ── */
        <div className="flex flex-col gap-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div
              key={i}
              className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6"
            >
              <div className="w-full sm:w-40 lg:h-24 aspect-[16/10] lg:aspect-auto rounded bg-light-surface-elevated dark:bg-dark-surface-elevated shrink-0" />
              <div className="flex-1 flex flex-col gap-2.5">
                <div className="flex items-center gap-3">
                  <div className="h-5 w-44 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
                  <div className="h-5 w-24 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated" />
                </div>
                <div className="h-3.5 w-40 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
                <div className="flex items-center gap-4">
                  <div className="h-3.5 w-28 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
                  <div className="h-3.5 w-44 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
                </div>
              </div>
              <div className="flex flex-row lg:flex-col items-start lg:items-end justify-between gap-3 lg:min-w-[190px] shrink-0">
                <div className="flex flex-col items-start lg:items-end gap-1.5">
                  <div className="h-5 w-20 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
                  <div className="h-3.5 w-32 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
                </div>
                <div className="h-9 w-40 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
