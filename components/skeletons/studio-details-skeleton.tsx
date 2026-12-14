export function StudioDetailsSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse"
    >
      {/* Breadcrumb + actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div className="h-4 w-72 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        <div className="flex items-center gap-2">
          <div className="h-9 w-24 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
          <div className="h-9 w-36 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        </div>
      </div>

      {/* Bento gallery: 2 cols main + 2x2 side */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 rounded-lg overflow-hidden mb-8">
        <div className="lg:col-span-2 aspect-[16/10] lg:aspect-auto lg:min-h-[420px] bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        <div className="grid grid-cols-2 gap-2">
          {Array.from({ length: 4 }, (_, i) => (
            <div
              key={i}
              className={`aspect-[4/3] lg:aspect-auto lg:h-full bg-light-surface-elevated dark:bg-dark-surface-elevated ${
                i === 3 ? "col-span-2 lg:col-span-1" : ""
              }`}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Badges + title */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="h-7 w-28 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated" />
              <div className="h-7 w-36 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated" />
              <div className="h-7 w-32 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated" />
            </div>
            <div className="h-9 w-3/4 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
            <div className="h-5 w-56 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
          </div>

          {/* Specs bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {Array.from({ length: 4 }, (_, i) => (
              <div
                key={i}
                className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-3.5 flex flex-col gap-2"
              >
                <div className="h-3 w-20 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
                <div className="h-5 w-24 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
              </div>
            ))}
          </div>

          {/* Host card */}
          <div className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-5 flex items-start gap-4">
            <div className="w-11 h-11 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated shrink-0" />
            <div className="flex-1 flex flex-col gap-2.5">
              <div className="h-5 w-44 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
              <div className="h-3.5 w-full rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
              <div className="h-3.5 w-4/5 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
            </div>
            <div className="hidden sm:block h-7 w-40 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated shrink-0" />
          </div>

          {/* Overview */}
          <div className="flex flex-col gap-3">
            <div className="h-6 w-44 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
            <div className="h-3.5 w-full rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
            <div className="h-3.5 w-full rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
            <div className="h-3.5 w-3/4 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
          </div>

          {/* Amenities */}
          <div className="flex flex-col gap-3">
            <div className="h-6 w-56 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
            <div className="flex flex-wrap gap-2.5">
              {Array.from({ length: 8 }, (_, i) => (
                <div
                  key={i}
                  className="h-9 w-36 rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated"
                />
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="flex flex-col gap-4">
            <div className="h-6 w-40 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
            {Array.from({ length: 2 }, (_, i) => (
              <div
                key={i}
                className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-5 flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated shrink-0" />
                  <div className="flex flex-col gap-1.5">
                    <div className="h-4 w-32 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
                    <div className="h-3 w-44 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
                  </div>
                </div>
                <div className="h-3.5 w-full rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
                <div className="h-3.5 w-2/3 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
              </div>
            ))}
          </div>
        </div>

        {/* Right column: sticky booking card */}
        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-24 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="h-7 w-24 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
              <div className="h-6 w-24 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated" />
            </div>
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="flex flex-col gap-1.5">
                <div className="h-3 w-24 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
                <div className="h-10 w-full rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
              </div>
            ))}
            <div className="flex flex-col gap-2.5 pt-4 border-t border-light-outline dark:border-dark-outline">
              <div className="h-3.5 w-full rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
              <div className="h-3.5 w-full rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
              <div className="h-6 w-28 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated self-end" />
            </div>
            <div className="h-12 w-full rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
            <div className="h-3.5 w-52 mx-auto rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
          </div>
        </div>
      </div>
    </div>
  );
}
