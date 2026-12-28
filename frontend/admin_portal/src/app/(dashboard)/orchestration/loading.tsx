import { KpiRowSkeleton, ChartSidebarSkeleton, TableSkeleton } from "@/components/ui/loading-skeleton";

export default function OrchestrationLoading() {
  return (
    <div className="space-y-5">
      <KpiRowSkeleton />
      <ChartSidebarSkeleton />
      <TableSkeleton rows={5} cols={7} />
    </div>
  );
}
