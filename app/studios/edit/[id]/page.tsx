import { Suspense } from "react";
import { notFound } from "next/navigation";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { StudioForm, type StudioFormValues } from "@/components/dashboard/studio-form";
import { ALL_STUDIOS } from "@/lib/mock-studios";
import { MY_LISTINGS } from "@/lib/mock-dashboard";

export const metadata = {
  title: "Edit Studio",
};

// Only the user's own listings are editable — mirrors the My Listings table.
export function generateStaticParams() {
  return MY_LISTINGS.map((listing) => ({ id: listing.id }));
}

function buildInitialValues(id: string): StudioFormValues | null {
  const studio = ALL_STUDIOS.find((s) => s._id === id);
  const listing = MY_LISTINGS.find((l) => l.id === id);

  if (!studio && !listing) return null;

  const title = studio?.title ?? listing?.title ?? "";
  const location = studio?.location ?? listing?.location ?? "";

  return {
    title,
    category: studio?.category ?? listing?.category ?? "Photo Studios",
    hourlyRate: String(studio?.hourlyRate ?? listing?.hourlyRate ?? ""),
    securityDeposit: String(listing?.deposit ?? 200),
    maxCapacity: String(studio?.maxCapacity ?? 25),
    location:
      location === "Arts District, Los Angeles"
        ? "742 Mateo St, Arts District, Los Angeles, CA"
        : location,
    imageUrl: studio?.imageUrl ?? listing?.imageUrl ?? "",
    amenities: ["Cyclorama Wall", "Lighting Rig", "High-Speed Wi-Fi", "Makeup Vanity"],
    overview:
      "Describe ceiling height, power tie-ins, load-in access, blackout curtains, and included grip equipment…",
  };
}

function EditStudioForm({ id }: { id: string }) {
  const initialValues = buildInitialValues(id);

  if (!initialValues) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <StudioForm mode="edit" initialValues={initialValues} />
    </div>
  );
}

function EditStudioLoader() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="animate-pulse flex flex-col gap-6 max-w-4xl mx-auto">
        <div className="h-9 w-72 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        <div className="h-6 w-96 max-w-full rounded bg-light-surface-elevated dark:bg-dark-surface-elevated" />
        <div className="h-80 rounded-lg bg-light-surface-card dark:bg-dark-surface-card" />
      </div>
    </div>
  );
}

async function EditStudioRoute({ idPromise }: { idPromise: Promise<string> }) {
  const id = await idPromise;
  return <EditStudioForm id={id} />;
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
        <Suspense fallback={<EditStudioLoader />}>
          <EditStudioRoute idPromise={idPromise} />
        </Suspense>
      </ProtectedRoute>
    </>
  );
}
