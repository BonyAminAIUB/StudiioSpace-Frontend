export function StudioCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="h-full rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline overflow-hidden flex flex-col animate-pulse"
    >
      {/* Image box — 16:10 */}
      <div className="aspect-[16/10] bg-light-surface-elevated dark:bg-dark-surface-elevated" />

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-3">
            <div className="h-5 w-2/3 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
            <div className="h-4 w-10 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated shrink-0" />
          </div>
          <div className="h-3.5 w-1/2 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        </div>

        <div className="pt-3 border-t border-light-outline dark:border-dark-outline flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="h-5 w-20 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
            <div className="h-3.5 w-24 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
          </div>
          {/* Button */}
          <div className="h-10 w-full rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        </div>
      </div>
    </div>
  );
}

export function StudioCardSkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
      {Array.from({ length: count }, (_, i) => (
        <StudioCardSkeleton key={i} />
      ))}
    </div>
  );
}
