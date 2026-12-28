import { TableSkeleton } from "@/components/ui/loading-skeleton";

export default function CompaniesLoading() {
  return (
    <div className="space-y-4">
      <div className="h-6 w-36 animate-pulse rounded bg-[#DCE4EB]" />
      <TableSkeleton rows={8} cols={6} />
    </div>
  );
}
