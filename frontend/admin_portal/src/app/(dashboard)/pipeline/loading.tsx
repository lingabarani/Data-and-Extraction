import { KpiRowSkeleton, TableSkeleton } from "@/components/ui/loading-skeleton";

export default function PipelineLoading() {
  return (
    <div className="space-y-5">
      <KpiRowSkeleton />
      <TableSkeleton rows={6} cols={7} />
    </div>
  );
}
