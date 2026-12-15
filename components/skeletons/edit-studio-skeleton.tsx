/** Shimmer shown while the existing listing is fetched for editing. */
export function EditStudioSkeleton() {
  return (
    <div className="animate-pulse flex flex-col gap-6 max-w-4xl mx-auto">
      <div className="flex flex-col gap-3">
        <div className="h-9 w-72 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        <div className="h-5 w-96 max-w-full rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
      </div>
      <div className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-5 sm:p-7 flex flex-col gap-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="h-16 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
          <div className="h-16 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="h-16 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
          <div className="h-16 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        </div>
        <div className="h-40 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        <div className="h-28 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        <div className="h-10 w-44 rounded bg-electric-amber/30 self-end" />
      </div>
    </div>
  );
}
