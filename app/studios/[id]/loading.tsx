import { StudioDetailsSkeleton } from "@/components/skeletons/studio-details-skeleton";

export default function StudioDetailLoading() {
  return (
    <div aria-busy="true">
      <StudioDetailsSkeleton />
    </div>
  );
}
