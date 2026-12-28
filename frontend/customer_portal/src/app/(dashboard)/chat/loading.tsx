import { Skeleton } from "@/components/ui/skeleton";

export default function ChatLoading() {
  return (
    <div className="flex h-[calc(100vh-120px)] gap-4">
      <div className="w-64 rounded-xl border border-[#DCE4EB] bg-white p-4 space-y-3">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-12 w-full rounded-lg" />
        ))}
      </div>
      <div className="flex-1 rounded-xl border border-[#DCE4EB] bg-white p-4 space-y-4">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-16 w-3/4 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
