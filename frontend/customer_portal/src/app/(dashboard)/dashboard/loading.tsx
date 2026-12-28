import { KpiRowSkeleton, ChartSidebarSkeleton, TableSkeleton } from "@/components/ui/loading-skeleton";

export default function DashboardLoading() {
  return (
    <div className="space-y-5">
      <div className="h-7 w-48 animate-pulse rounded-lg bg-[#DCE4EB]" />
      <KpiRowSkeleton />
      <ChartSidebarSkeleton />
      <TableSkeleton rows={5} cols={5} />
    </div>
  );
}
