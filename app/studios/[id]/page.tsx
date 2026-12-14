import { Suspense } from "react";
import { StudioDetailClient } from "./studio-detail-client";
import { ALL_STUDIOS } from "@/lib/mock-studios";

export function generateStaticParams() {
  return ALL_STUDIOS.map((studio) => ({ id: studio._id }));
}

function StudioDetailLoader() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="animate-pulse flex flex-col gap-8">
        <div className="h-10 w-64 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        <div className="h-96 rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated" />
      </div>
    </div>
  );
}

async function StudioDetailRoute({
  idPromise,
}: {
  idPromise: Promise<string>;
}) {
  const id = await idPromise;
  return <StudioDetailClient id={id} />;
}

export default function StudioDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const idPromise = params.then((p) => p.id);

  return (
    <Suspense fallback={<StudioDetailLoader />}>
      <StudioDetailRoute idPromise={idPromise} />
    </Suspense>
  );
}
