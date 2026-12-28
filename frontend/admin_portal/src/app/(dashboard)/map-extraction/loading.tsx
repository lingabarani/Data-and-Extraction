import { KpiRowSkeleton, TableSkeleton } from "@/components/ui/loading-skeleton";

export default function MapExtractionLoading() {
  return (
    <div className="space-y-5">
      <KpiRowSkeleton />
      <TableSkeleton rows={5} cols={5} />
    </div>
  );
}
