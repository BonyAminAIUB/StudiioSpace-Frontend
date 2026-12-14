import Link from "next/link";
import { ArrowRight, Camera, Mic, Palette, Video, AudioLines } from "lucide-react";
import { MOCK_CATEGORIES } from "@/lib/mock-data";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  camera: Camera,
  video: Video,
  mic: Mic,
  "audio-lines": AudioLines,
  palette: Palette,
};

export function CategoryGrid() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Browse by Studio Category
          </h2>
          <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1">
            Select a discipline to filter spaces tuned for your crew and gear.
          </p>
        </div>
        <Link
          href="/studios"
          className="inline-flex items-center gap-1 font-label text-label-lg text-light-secondary dark:text-dark-secondary hover:underline"
        >
          View all 1,240+ studios
          <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
        {MOCK_CATEGORIES.map((category) => {
          const Icon = ICON_MAP[category.icon] ?? Camera;
          return (
            <Link
              key={category.slug}
              href={`/studios?category=${encodeURIComponent(category.slug)}`}
              className="h-full rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline p-5 flex flex-col justify-between gap-4 hover:border-electric-amber transition-colors duration-state-change"
            >
              <span className="inline-flex items-center justify-center w-11 h-11 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated text-electric-amber">
                <Icon className="w-[22px] h-[22px]" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {category.name}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mt-0.5 tabular-nums">
                  {category.count}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
