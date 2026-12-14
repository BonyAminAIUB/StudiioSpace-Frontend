"use client";

import type { Studio } from "@/types/studio";
import { StudiosCard } from "./studios-card";

interface StudiosGridProps {
  studios: Studio[];
}

export function StudiosGrid({ studios }: StudiosGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
      {studios.map((studio) => (
        <StudiosCard key={studio._id} studio={studio} />
      ))}
    </div>
  );
}
