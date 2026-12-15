import { Suspense } from "react";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { EditStudioClient } from "./edit-studio-client";
import { EditStudioSkeleton } from "@/components/skeletons/edit-studio-skeleton";

export const metadata = {
  title: "Edit Studio",
};

/**
 * Runtime ObjectIds can't be prerendered, so this route renders on demand
 * (blocking) instead of building a static shell — documented opt-out under
 * Cache Components (`dist/docs/01-app/02-guides/instant-navigation.md`).
 */
export const instant = false;

/**
 * Studio ids are MongoDB ObjectIds created at runtime, so there is nothing to
 * prerender at build time: the route resolves on demand and the client fetches
 * the document from `GET /api/studios/:id` (hence no `generateStaticParams`).
 */
async function EditStudioRoute({ idPromise }: { idPromise: Promise<string> }) {
  const id = await idPromise;
  return <EditStudioClient id={id} />;
}

export default function EditStudioPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const idPromise = params.then((p) => p.id);

  return (
    <>
      <DashboardNav />
      <ProtectedRoute>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Suspense fallback={<EditStudioSkeleton />}>
            <EditStudioRoute idPromise={idPromise} />
          </Suspense>
        </div>
      </ProtectedRoute>
    </>
  );
}
