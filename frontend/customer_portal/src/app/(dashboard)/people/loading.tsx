import { TableSkeleton } from "@/components/ui/loading-skeleton";

export default function PeopleLoading() {
  return (
    <div className="space-y-4">
      <div className="h-6 w-32 animate-pulse rounded bg-[#DCE4EB]" />
      <TableSkeleton rows={8} cols={7} />
    </div>
  );
}
