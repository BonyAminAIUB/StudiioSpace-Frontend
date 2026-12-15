import { Suspense } from "react";
import { StudioDetailClient } from "./studio-detail-client";
import { StudioDetailsSkeleton } from "@/components/skeletons/studio-details-skeleton";

/**
 * Studio ids are MongoDB ObjectIds created at runtime, so this route has
 * nothing to prerender: it renders on demand (blocking) and the client fetches
 * the document from `GET /api/studios/:id`. Hence no `generateStaticParams`.
 */
export const instant = false;

function StudioDetailLoader() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" aria-busy="true">
      <StudioDetailsSkeleton />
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
