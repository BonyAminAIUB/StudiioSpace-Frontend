import { StudioCardSkeletonGrid } from "@/components/skeletons/studio-card-skeleton";

export default function StudiosLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" aria-busy="true">
      {/* Header skeleton */}
      <div
        aria-hidden="true"
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 animate-pulse"
      >
        <div className="flex flex-col gap-3">
          <div className="h-11 w-80 max-w-full rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
          <div className="h-4 w-96 max-w-full rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        </div>
        <div className="flex items-center gap-3">
          <div className="h-9 w-52 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated" />
          <div className="h-9 w-44 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        </div>
      </div>

      {/* Filter bar skeleton */}
      <div
        aria-hidden="true"
        className="rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-4 mb-6 animate-pulse"
      >
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="flex-1 h-10 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
          <div className="lg:w-52 h-10 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
          <div className="lg:w-56 h-10 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        </div>
      </div>

      {/* Category pills skeleton */}
      <div
        aria-hidden="true"
        className="flex flex-wrap gap-2 mb-8 animate-pulse"
      >
        {["w-28", "w-32", "w-32", "w-32", "w-32", "w-32"].map((width, i) => (
          <div
            key={i}
            className={`h-9 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated ${width}`}
          />
        ))}
      </div>

      {/* Cards */}
      <div aria-hidden="true">
        <StudioCardSkeletonGrid count={6} />
      </div>
    </div>
  );
}
