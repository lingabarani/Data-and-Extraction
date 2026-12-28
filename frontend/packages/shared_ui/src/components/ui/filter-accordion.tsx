"use client";

/**
 * FilterAccordion — Renders a metadata-driven filter catalog as collapsible groups.
 * Used in C02–C07 filter panel and admin A06–A07 explorers.
 * Matches the PNG spec: white panel, section labels in grey caps, ▼ toggle, active count badge.
 */

import * as React from "react";
import { ChevronDown, Lock } from "lucide-react";
import { cn } from "../../lib/utils";
import type {
  FilterDefinition,
  FilterValue,
  ActiveFilters,
} from "../../lib/filter-types";
import { countActiveInGroup } from "../../lib/filter-types";
import { FilterCombobox } from "./filter-combobox";

interface FilterAccordionProps {
  /** All filter definitions for this catalog */
  catalog: FilterDefinition[];
  /** All currently active filter values */
  filters: ActiveFilters;
  /** Called when any filter value changes */
  onChange: (id: string, value: FilterValue) => void;
  /** Called when a group's filters are cleared */
  onClearGroup?: (group: string) => void;
  /** Override which groups are open by default */
  defaultOpenGroups?: string[];
  className?: string;
}

export function FilterAccordion({
  catalog,
  filters,
  onChange,
  onClearGroup,
  defaultOpenGroups = [],
  className,
}: FilterAccordionProps) {
  // Collect unique groups in definition order
  const groups = React.useMemo(() => {
    const seen = new Set<string>();
    return catalog
      .map((d) => d.group)
      .filter((g) => {
        if (seen.has(g)) return false;
        seen.add(g);
        return true;
      });
  }, [catalog]);

  const [openGroups, setOpenGroups] = React.useState<Set<string>>(
    () => new Set(defaultOpenGroups)
  );

  const toggleGroup = (group: string) => {
    setOpenGroups((prev) => {
      const next = new Set(prev);
      next.has(group) ? next.delete(group) : next.add(group);
      return next;
    });
  };

  return (
    <div className={cn("divide-y divide-[#DCE4EB]", className)}>
      {groups.map((group) => {
        const groupDefs = catalog.filter((d) => d.group === group);
        const isOpen = openGroups.has(group);
        const activeCount = countActiveInGroup(filters, group, catalog);

        return (
          <div key={group}>
            {/* Group header */}
            <button
              type="button"
              onClick={() => toggleGroup(group)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between px-4 py-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#087F78]"
            >
              <span className="flex items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-[#526579]">
                  {group}
                </span>
                {activeCount > 0 && (
                  <span className="inline-flex size-4 items-center justify-center rounded-full bg-[#087F78] text-[10px] font-bold text-white">
                    {activeCount}
                  </span>
                )}
              </span>
              <ChevronDown
                className={cn(
                  "size-3.5 text-[#94A3B8] transition-transform",
                  isOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            {/* Group body */}
            {isOpen && (
              <div className="space-y-3 px-4 pb-3">
                {groupDefs.map((def) => (
                  <FilterField
                    key={def.id}
                    definition={def}
                    value={filters[def.id]}
                    onChange={(v) => onChange(def.id, v)}
                  />
                ))}
                {activeCount > 0 && onClearGroup && (
                  <button
                    type="button"
                    onClick={() => onClearGroup(group)}
                    className="text-[11px] font-medium text-[#526579] hover:text-[#087F78] focus-visible:outline-none"
                  >
                    Clear group
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Individual filter field renderer ─────────────────────────────────────────

interface FilterFieldProps {
  definition: FilterDefinition;
  value: FilterValue;
  onChange: (value: FilterValue) => void;
}

function FilterField({ definition, value, onChange }: FilterFieldProps) {
  const { input, label, availability, hint } = definition;
  const isBlocked = availability === "blocked_api" || availability === "blocked_policy";

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <label
          htmlFor={definition.id}
          className={cn(
            "text-[12px] font-medium",
            isBlocked ? "text-[#94A3B8]" : "text-[#526579]"
          )}
        >
          {label}
        </label>
        {isBlocked && (
          <span
            title={hint ?? "Not yet available"}
            className="flex items-center gap-1 text-[10px] text-[#94A3B8]"
          >
            <Lock className="size-2.5" aria-hidden="true" />
            {availability === "blocked_api" ? "API pending" : "Policy"}
          </span>
        )}
      </div>

      {input.type === "text" && (
        <input
          id={definition.id}
          type="text"
          value={typeof value === "string" ? value : ""}
          onChange={(e) => onChange(e.target.value || null)}
          placeholder={input.placeholder}
          disabled={isBlocked}
          className={cn(
            "w-full rounded-lg border px-3 py-2 text-[13px] transition-colors focus:outline-none focus:ring-2 focus:ring-[#087F78]",
            isBlocked
              ? "cursor-not-allowed border-[#DCE4EB] bg-[#F5F7FA] text-[#94A3B8]"
              : "border-[#DCE4EB] bg-white text-[#183144] placeholder-[#94A3B8]"
          )}
        />
      )}

      {input.type === "multi-select" && (
        <FilterCombobox
          id={definition.id}
          options={input.options}
          selected={Array.isArray(value) ? (value as string[]) : []}
          onChange={(v) => onChange(v.length > 0 ? v : null)}
          placeholder={input.placeholder ?? `Select ${label.toLowerCase()}...`}
          disabled={isBlocked}
        />
      )}

      {input.type === "include-exclude" && (
        <FilterCombobox
          id={definition.id}
          options={input.options}
          selected={
            value && typeof value === "object" && "include" in value
              ? ((value as { include?: string[] }).include ?? [])
              : []
          }
          onChange={(v) => onChange(v.length > 0 ? { include: v } : null)}
          placeholder={`Select ${label.toLowerCase()}...`}
          disabled={isBlocked}
        />
      )}

      {input.type === "range" && (
        <div className="space-y-1">
          <input
            id={definition.id}
            type="range"
            min={input.min}
            max={input.max}
            step={input.step ?? 1}
            value={
              value && typeof value === "object" && "min" in value
                ? ((value as { min?: number }).min ?? input.min)
                : typeof value === "number"
                ? value
                : input.min
            }
            onChange={(e) =>
              onChange(input.formatLabel ? { min: Number(e.target.value) } : Number(e.target.value))
            }
            disabled={isBlocked}
            className="w-full accent-[#087F78] disabled:opacity-40"
            aria-label={label}
          />
          <div className="flex justify-between text-[11px] text-[#94A3B8]">
            <span>{input.formatLabel ? input.formatLabel(input.min) : `${input.min}${input.unit ? ` ${input.unit}` : ""}`}</span>
            <span>{input.formatLabel ? input.formatLabel(input.max) : `${input.max}${input.unit ? ` ${input.unit}` : ""}`}</span>
          </div>
        </div>
      )}

      {input.type === "boolean" && (
        <label className="flex cursor-pointer items-center gap-2 text-[13px] text-[#183144]">
          <input
            id={definition.id}
            type="checkbox"
            checked={value === true}
            onChange={(e) => onChange(e.target.checked ? true : null)}
            disabled={isBlocked}
            className="size-4 rounded accent-[#087F78] disabled:opacity-40"
          />
          {input.label}
        </label>
      )}

      {input.type === "date-range" && (
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="mb-0.5 block text-[11px] text-[#94A3B8]">From</label>
            <input
              type="date"
              value={
                value && typeof value === "object" && "from" in value
                  ? ((value as { from?: string }).from ?? "")
                  : ""
              }
              onChange={(e) =>
                onChange({
                  ...(value && typeof value === "object" ? value : {}),
                  from: e.target.value || undefined,
                } as FilterValue)
              }
              disabled={isBlocked}
              className="w-full rounded-lg border border-[#DCE4EB] px-2 py-1.5 text-[12px] text-[#183144] focus:outline-none focus:ring-2 focus:ring-[#087F78] disabled:opacity-40"
            />
          </div>
          <div>
            <label className="mb-0.5 block text-[11px] text-[#94A3B8]">To</label>
            <input
              type="date"
              value={
                value && typeof value === "object" && "to" in value
                  ? ((value as { to?: string }).to ?? "")
                  : ""
              }
              onChange={(e) =>
                onChange({
                  ...(value && typeof value === "object" ? value : {}),
                  to: e.target.value || undefined,
                } as FilterValue)
              }
              disabled={isBlocked}
              className="w-full rounded-lg border border-[#DCE4EB] px-2 py-1.5 text-[12px] text-[#183144] focus:outline-none focus:ring-2 focus:ring-[#087F78] disabled:opacity-40"
            />
          </div>
        </div>
      )}

      {input.type === "identifier" && (
        <input
          id={definition.id}
          type="text"
          value={typeof value === "string" ? value : ""}
          onChange={(e) => onChange(e.target.value || null)}
          placeholder={input.placeholder}
          disabled={isBlocked}
          pattern={input.pattern?.source}
          className={cn(
            "w-full rounded-lg border px-3 py-2 text-[13px] transition-colors focus:outline-none focus:ring-2 focus:ring-[#087F78]",
            isBlocked
              ? "cursor-not-allowed border-[#DCE4EB] bg-[#F5F7FA] text-[#94A3B8]"
              : "border-[#DCE4EB] bg-white text-[#183144] placeholder-[#94A3B8]"
          )}
          aria-describedby={input.hint ? `${definition.id}-hint` : undefined}
        />
      )}

      {hint && !isBlocked && (
        <p id={`${definition.id}-hint`} className="text-[11px] text-[#94A3B8]">
          {hint}
        </p>
      )}
    </div>
  );
}
