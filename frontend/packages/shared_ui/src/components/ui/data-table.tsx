"use client";

/**
 * DataExtraction — Enterprise DataTable
 * Server-side pagination, sort, column visibility, row selection, bulk actions.
 * Matches the table design pattern used across C02–C07, C10–C11, A06–A07 and all admin modules.
 */

import * as React from "react";
import { ChevronDown, ChevronUp, ChevronsUpDown, Columns3, Settings2 } from "lucide-react";
import { cn } from "../../lib/utils";
import { Skeleton } from "./skeleton";
import { EmptyState } from "./error-state";

// ── Column definition ─────────────────────────────────────────────────────────

export interface DataTableColumn<T> {
  id: string;
  header: string;
  /** Renders the cell content for a row */
  cell: (row: T) => React.ReactNode;
  sortable?: boolean;
  /** Width hint e.g. "w-[180px]" */
  className?: string;
  /** Whether this column is visible by default */
  defaultVisible?: boolean;
}

// ── Sort state ────────────────────────────────────────────────────────────────

export interface SortState {
  field: string;
  direction: "asc" | "desc";
}

// ── Pagination state ──────────────────────────────────────────────────────────

export interface PaginationState {
  page: number;
  limit: number;
  total: number;
}

// ── Bulk action ───────────────────────────────────────────────────────────────

export interface BulkAction {
  label: string;
  variant?: "default" | "destructive";
  onClick: (selectedIds: string[]) => void;
}

// ── Props ─────────────────────────────────────────────────────────────────────

interface DataTableProps<T> {
  /** Unique key to identify each row (must exist on T) */
  rowKey: keyof T;
  columns: DataTableColumn<T>[];
  data: T[];
  /** True total from the server — never len(data) */
  total: number;
  page: number;
  pageSize?: number;
  loading?: boolean;
  sort?: SortState;
  onSort?: (sort: SortState) => void;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  bulkActions?: BulkAction[];
  emptyTitle?: string;
  emptyMessage?: string;
  className?: string;
  /** Show checkboxes for row selection */
  selectable?: boolean;
  /** Additional content rendered in the toolbar row */
  toolbarRight?: React.ReactNode;
}

const PAGE_SIZES = [25, 50, 100] as const;

export function DataTable<T>({
  rowKey,
  columns,
  data,
  total,
  page,
  pageSize = 25,
  loading = false,
  sort,
  onSort,
  onPageChange,
  onPageSizeChange,
  bulkActions = [],
  emptyTitle = "No results",
  emptyMessage = "Try adjusting your filters or search query.",
  className,
  selectable = false,
  toolbarRight,
}: DataTableProps<T>) {
  // ── Column visibility ──────────────────────────────────────────────────
  const [visibleCols, setVisibleCols] = React.useState<Set<string>>(
    () => new Set(columns.filter((c) => c.defaultVisible !== false).map((c) => c.id))
  );
  const [colMenuOpen, setColMenuOpen] = React.useState(false);
  const colMenuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (colMenuRef.current && !colMenuRef.current.contains(e.target as Node)) {
        setColMenuOpen(false);
      }
    }
    if (colMenuOpen) document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [colMenuOpen]);

  // ── Row selection ──────────────────────────────────────────────────────
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(new Set());

  const toggleRow = React.useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const toggleAll = React.useCallback(() => {
    if (selectedIds.size === data.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(data.map((row) => String(row[rowKey]))));
    }
  }, [data, rowKey, selectedIds.size]);

  // Clear selection when data changes
  React.useEffect(() => {
    setSelectedIds(new Set());
  }, [data]);

  // ── Sort handler ───────────────────────────────────────────────────────
  const handleSort = React.useCallback(
    (colId: string) => {
      if (!onSort) return;
      if (sort?.field === colId) {
        onSort({ field: colId, direction: sort.direction === "asc" ? "desc" : "asc" });
      } else {
        onSort({ field: colId, direction: "asc" });
      }
    },
    [sort, onSort]
  );

  const visibleColumns = columns.filter((c) => visibleCols.has(c.id));
  const totalPages = Math.ceil(total / pageSize);
  const startRow = (page - 1) * pageSize + 1;
  const endRow = Math.min(page * pageSize, total);

  // ── Loading skeleton ───────────────────────────────────────────────────
  if (loading && data.length === 0) {
    return (
      <div className={cn("rounded-xl border border-[#DCE4EB] bg-white overflow-hidden", className)}>
        <div className="flex gap-4 border-b border-[#DCE4EB] px-4 py-3">
          {visibleColumns.map((c) => (
            <Skeleton key={c.id} className="h-3 flex-1" />
          ))}
        </div>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 border-b border-[#DCE4EB] px-4 py-3 last:border-b-0">
            {visibleColumns.map((c) => (
              <Skeleton key={c.id} className="h-4 flex-1" />
            ))}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col rounded-xl border border-[#DCE4EB] bg-white overflow-hidden", className)}>

      {/* ── Toolbar ─────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-3 border-b border-[#DCE4EB] px-4 py-2.5">
        <div className="flex items-center gap-2 text-[13px] text-[#526579]">
          {loading ? (
            <Skeleton className="h-4 w-40" />
          ) : (
            <span>
              Showing {total === 0 ? 0 : startRow}–{endRow} of{" "}
              <strong className="text-[#183144]">{total.toLocaleString()}</strong>
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {toolbarRight}
          {/* Column visibility */}
          <div className="relative" ref={colMenuRef}>
            <button
              onClick={() => setColMenuOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-lg border border-[#DCE4EB] bg-white px-3 py-1.5 text-[12px] font-medium text-[#526579] transition-colors hover:bg-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F78]"
              aria-label="Column visibility"
            >
              <Columns3 className="size-3.5" aria-hidden="true" />
              Columns
              <ChevronDown className="size-3 opacity-60" aria-hidden="true" />
            </button>
            {colMenuOpen && (
              <div className="absolute right-0 top-full z-50 mt-1.5 w-48 rounded-xl border border-[#DCE4EB] bg-white p-2 shadow-lg">
                {columns.map((col) => (
                  <label
                    key={col.id}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px] text-[#183144] transition-colors hover:bg-[#F5F7FA]"
                  >
                    <input
                      type="checkbox"
                      checked={visibleCols.has(col.id)}
                      onChange={() =>
                        setVisibleCols((prev) => {
                          const next = new Set(prev);
                          next.has(col.id) ? next.delete(col.id) : next.add(col.id);
                          return next;
                        })
                      }
                      className="size-3.5 rounded accent-[#087F78]"
                    />
                    {col.header}
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Bulk action bar ──────────────────────────────────────────────── */}
      {selectable && selectedIds.size > 0 && bulkActions.length > 0 && (
        <div
          role="toolbar"
          aria-label="Bulk actions"
          className="flex items-center gap-3 border-b border-[#DCE4EB] bg-[#087F78]/5 px-4 py-2.5"
        >
          <span className="text-[13px] font-medium text-[#087F78]">
            {selectedIds.size} selected
          </span>
          <div className="flex gap-2">
            {bulkActions.map((action) => (
              <button
                key={action.label}
                onClick={() => action.onClick(Array.from(selectedIds))}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F78]",
                  action.variant === "destructive"
                    ? "bg-red-50 text-red-600 hover:bg-red-100"
                    : "bg-[#087F78] text-white hover:bg-[#065F5A]"
                )}
              >
                {action.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => setSelectedIds(new Set())}
            className="ml-auto text-[12px] text-[#526579] hover:text-[#183144]"
          >
            Clear selection
          </button>
        </div>
      )}

      {/* ── Table ────────────────────────────────────────────────────────── */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse" role="grid" aria-rowcount={total}>
          <thead>
            <tr className="border-b border-[#DCE4EB]">
              {selectable && (
                <th className="w-10 px-4 py-2.5" scope="col">
                  <input
                    type="checkbox"
                    checked={data.length > 0 && selectedIds.size === data.length}
                    ref={(el) => {
                      if (el) el.indeterminate = selectedIds.size > 0 && selectedIds.size < data.length;
                    }}
                    onChange={toggleAll}
                    className="size-4 rounded accent-[#087F78]"
                    aria-label="Select all rows"
                  />
                </th>
              )}
              {visibleColumns.map((col) => (
                <th
                  key={col.id}
                  scope="col"
                  className={cn(
                    "px-3 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wide text-[#526579]",
                    col.className,
                    col.sortable && "cursor-pointer select-none hover:text-[#183144]"
                  )}
                  onClick={() => col.sortable && handleSort(col.id)}
                  aria-sort={
                    sort?.field === col.id
                      ? sort.direction === "asc"
                        ? "ascending"
                        : "descending"
                      : col.sortable
                      ? "none"
                      : undefined
                  }
                >
                  <span className="inline-flex items-center gap-1">
                    {col.header}
                    {col.sortable && (
                      <span className="inline-flex opacity-50" aria-hidden="true">
                        {sort?.field === col.id ? (
                          sort.direction === "asc" ? (
                            <ChevronUp className="size-3" />
                          ) : (
                            <ChevronDown className="size-3" />
                          )
                        ) : (
                          <ChevronsUpDown className="size-3" />
                        )}
                      </span>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 && !loading ? (
              <tr>
                <td colSpan={visibleColumns.length + (selectable ? 1 : 0)}>
                  <EmptyState title={emptyTitle} message={emptyMessage} />
                </td>
              </tr>
            ) : (
              data.map((row) => {
                const id = String(row[rowKey]);
                const isSelected = selectedIds.has(id);
                return (
                  <tr
                    key={id}
                    className={cn(
                      "border-b border-[#DCE4EB] transition-colors last:border-b-0",
                      isSelected ? "bg-[#087F78]/5" : "hover:bg-[#F5F7FA]"
                    )}
                    aria-selected={selectable ? isSelected : undefined}
                  >
                    {selectable && (
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleRow(id)}
                          className="size-4 rounded accent-[#087F78]"
                          aria-label={`Select row ${id}`}
                        />
                      </td>
                    )}
                    {visibleColumns.map((col) => (
                      <td key={col.id} className={cn("px-3 py-3 text-[13px] text-[#183144]", col.className)}>
                        {col.cell(row)}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* ── Pagination ───────────────────────────────────────────────────── */}
      {total > 0 && (
        <div className="flex items-center justify-between gap-3 border-t border-[#DCE4EB] px-4 py-3">
          {/* Page size */}
          <div className="flex items-center gap-2 text-[12px] text-[#526579]">
            <span>Rows per page</span>
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange?.(Number(e.target.value))}
              className="rounded-lg border border-[#DCE4EB] bg-white px-2 py-1 text-[12px] text-[#183144] focus:outline-none focus:ring-2 focus:ring-[#087F78]"
              aria-label="Rows per page"
            >
              {PAGE_SIZES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Page controls */}
          <nav aria-label="Pagination" className="flex items-center gap-1">
            <PaginationButton
              label="Previous"
              onClick={() => onPageChange?.(page - 1)}
              disabled={page <= 1}
              aria-label="Previous page"
            >
              ‹
            </PaginationButton>
            {buildPageRange(page, totalPages).map((p, i) =>
              p === "…" ? (
                <span key={`ellipsis-${i}`} className="px-1.5 text-[13px] text-[#94A3B8]">…</span>
              ) : (
                <PaginationButton
                  key={p}
                  label={String(p)}
                  onClick={() => onPageChange?.(Number(p))}
                  active={p === page}
                  aria-label={`Page ${p}`}
                  aria-current={p === page ? "page" : undefined}
                >
                  {p}
                </PaginationButton>
              )
            )}
            <PaginationButton
              label="Next"
              onClick={() => onPageChange?.(page + 1)}
              disabled={page >= totalPages}
              aria-label="Next page"
            >
              ›
            </PaginationButton>
          </nav>
        </div>
      )}
    </div>
  );
}

// ── Pagination helpers ────────────────────────────────────────────────────────

function buildPageRange(current: number, total: number): Array<number | "…"> {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: Array<number | "…"> = [1];
  if (current > 3) pages.push("…");
  for (let p = Math.max(2, current - 1); p <= Math.min(total - 1, current + 1); p++) {
    pages.push(p);
  }
  if (current < total - 2) pages.push("…");
  pages.push(total);
  return pages;
}

interface PaginationButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  active?: boolean;
  "aria-label"?: string;
  "aria-current"?: "page" | undefined;
  children: React.ReactNode;
}

function PaginationButton({
  onClick,
  disabled,
  active,
  "aria-label": ariaLabel,
  "aria-current": ariaCurrent,
  children,
}: PaginationButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-current={ariaCurrent}
      className={cn(
        "flex size-8 items-center justify-center rounded-lg text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F78] focus-visible:ring-offset-1",
        active
          ? "bg-[#087F78] text-white"
          : "border border-[#DCE4EB] bg-white text-[#183144] hover:bg-[#F5F7FA]",
        disabled && "cursor-not-allowed opacity-40"
      )}
    >
      {children}
    </button>
  );
}
