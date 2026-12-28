import * as React from "react";
import { cn } from "../../lib/utils";
import { Skeleton } from "./skeleton";

/**
 * Pre-built skeleton layouts matching the main page patterns.
 * Used in route-level loading.tsx files.
 */

/** Four KPI cards in a row — used on 25+ screens */
export function KpiRowSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 gap-4 lg:grid-cols-4", className)}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="rounded-xl border border-[#DCE4EB] bg-white p-5">
          <Skeleton className="mb-2 h-3 w-24" />
          <Skeleton className="mb-1 h-8 w-32" />
          <Skeleton className="h-3 w-20" />
        </div>
      ))}
    </div>
  );
}

/** Chart + sidebar sidebar panel skeleton */
export function ChartSidebarSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-4 lg:grid-cols-[1fr_320px]", className)}>
      <div className="rounded-xl border border-[#DCE4EB] bg-white p-5">
        <Skeleton className="mb-4 h-4 w-40" />
        <Skeleton className="h-48 w-full" />
      </div>
      <div className="rounded-xl border border-[#DCE4EB] bg-white p-5 space-y-3">
        <Skeleton className="h-4 w-32" />
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="space-y-1">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-2.5 w-20" />
            </div>
            <Skeleton className="h-5 w-16 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Data table skeleton */
export function TableSkeleton({ rows = 6, cols = 5, className }: { rows?: number; cols?: number; className?: string }) {
  return (
    <div className={cn("rounded-xl border border-[#DCE4EB] bg-white overflow-hidden", className)}>
      {/* Header */}
      <div className="flex gap-4 border-b border-[#DCE4EB] px-4 py-3">
        {Array.from({ length: cols }).map((_, i) => (
          <Skeleton key={i} className="h-3 flex-1" />
        ))}
      </div>
      {/* Rows */}
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 border-b border-[#DCE4EB] px-4 py-3 last:border-b-0">
          {Array.from({ length: cols }).map((_, j) => (
            <Skeleton key={j} className="h-4 flex-1" />
          ))}
        </div>
      ))}
    </div>
  );
}

/** Three-panel discover layout (AI sidebar + filter panel + results) */
export function DiscoverSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("flex h-[calc(100vh-120px)] gap-0 overflow-hidden rounded-xl border border-[#DCE4EB]", className)}>
      <div className="w-[220px] flex-shrink-0 border-r border-[#DCE4EB] bg-white p-4 space-y-3">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-20 w-full rounded-lg" />
        <Skeleton className="h-3 w-24" />
        {[0,1,2,3].map(i => <Skeleton key={i} className="h-3 w-full" />)}
      </div>
      <div className="w-[220px] flex-shrink-0 border-r border-[#DCE4EB] bg-white p-4 space-y-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-8 w-full rounded-lg" />
        {[0,1,2,3,4].map(i => <Skeleton key={i} className="h-8 w-full rounded-lg" />)}
      </div>
      <div className="flex-1 bg-[#F5F7FA] p-4">
        <div className="mb-4 flex gap-2">
          <Skeleton className="h-8 w-32 rounded-full" />
          <Skeleton className="h-8 w-24 rounded-full" />
          <Skeleton className="h-8 w-28 rounded-full" />
        </div>
        <TableSkeleton rows={8} cols={6} />
      </div>
    </div>
  );
}

/** Profile page skeleton (main content + right sidebar) */
export function ProfileSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-4 lg:grid-cols-[1fr_320px]", className)}>
      <div className="space-y-4">
        <div className="rounded-xl border border-[#DCE4EB] bg-white p-6">
          <div className="flex items-center gap-4 mb-4">
            <Skeleton className="size-12 rounded-xl" />
            <div className="space-y-1.5">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-3 w-28" />
            </div>
          </div>
          <div className="flex gap-2 mb-6">
            {[0,1,2,3].map(i => <Skeleton key={i} className="h-8 w-24 rounded-lg" />)}
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[0,1,2,3,4,5].map(i => (
              <div key={i} className="space-y-1">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-4 w-32" />
              </div>
            ))}
          </div>
        </div>
        <TableSkeleton rows={4} cols={5} />
      </div>
      <div className="space-y-4">
        <div className="rounded-xl border border-[#DCE4EB] bg-white p-5 space-y-3">
          <Skeleton className="h-4 w-28" />
          {[0,1,2,3].map(i => (
            <div key={i} className="flex items-center justify-between">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Generic page skeleton for simple list pages (C10–C15 pattern) */
export function ListPageSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("space-y-5", className)}>
      <div className="flex items-center justify-between">
        <div className="space-y-1.5">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-3 w-56" />
        </div>
        <Skeleton className="h-9 w-28 rounded-lg" />
      </div>
      <KpiRowSkeleton />
      <TableSkeleton rows={6} cols={6} />
    </div>
  );
}
