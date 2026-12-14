import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { StudioForm } from "@/components/dashboard/studio-form";

export const metadata = {
  title: "Add New Studio",
};

export default function AddStudioPage() {
  return (
    <>
      <DashboardNav />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <StudioForm mode="create" />
      </div>
    </>
  );
}
