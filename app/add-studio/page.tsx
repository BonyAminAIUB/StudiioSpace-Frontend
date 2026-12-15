import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { StudioForm } from "@/components/dashboard/studio-form";
import { ProtectedRoute } from "@/components/auth/protected-route";

export const metadata = {
  title: "Add New Studio",
};

export default function AddStudioPage() {
  return (
    <>
      <DashboardNav />
      <ProtectedRoute>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <StudioForm mode="create" />
        </div>
      </ProtectedRoute>
    </>
  );
}
