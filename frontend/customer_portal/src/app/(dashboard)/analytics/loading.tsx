import { KpiRowSkeleton, ChartSidebarSkeleton } from "@/components/ui/loading-skeleton";

export default function AnalyticsLoading() {
  return (
    <div className="space-y-5">
      <KpiRowSkeleton />
      <ChartSidebarSkeleton />
    </div>
  );
}
