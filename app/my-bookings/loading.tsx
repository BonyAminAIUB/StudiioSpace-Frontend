import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { DashboardListSkeleton } from "@/components/skeletons/dashboard-list-skeleton";

export default function MyBookingsLoading() {
  return (
    <>
      <DashboardNav />
      <div aria-busy="true">
        <DashboardListSkeleton variant="bookings" />
      </div>
    </>
  );
}
