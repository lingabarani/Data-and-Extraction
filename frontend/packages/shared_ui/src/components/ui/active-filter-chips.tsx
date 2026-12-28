"use client";

/**
 * ActiveFilterChips — Renders applied filters as dismissible chips above search results.
 * Matches the chip pattern in C02–C07 PNGs (e.g. "Operations ×", "Director / VP ×", "US ×").
 */

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "../../lib/utils";
import type { FilterDefinition, ActiveFilters, FilterValue } from "../../lib/filter-types";

interface ActiveFilterChipsProps {
  catalog: FilterDefinition[];
  filters: ActiveFilters;
  onRemove: (id: string) => void;
  onClearAll: () => void;
  className?: string;
}

function labelFor(def: FilterDefinition, value: FilterValue): string {
  if (value === null || value === undefined) return "";

  if (typeof value === "boolean") return value ? def.label : "";

  if (typeof value === "string") {
    // Try to find a matching option label
    if (def.input.type === "multi-select" || def.input.type === "include-exclude") {
      const opts = "options" in def.input ? def.input.options : [];
      const match = opts.find((o) => o.value === value);
      return match ? `${def.label}: ${match.label}` : `${def.label}: ${value}`;
    }
    return `${def.label}: ${value}`;
  }

  if (Array.isArray(value)) {
    if (value.length === 0) return "";
    const opts = def.input.type === "multi-select" ? def.input.options : [];
    const labels = value.map((v) => opts.find((o) => o.value === v)?.label ?? v);
    return labels.length === 1
      ? `${def.label}: ${labels[0]}`
      : `${def.label}: ${labels.slice(0, 2).join(", ")}${labels.length > 2 ? ` +${labels.length - 2}` : ""}`;
  }

  if (typeof value === "number") {
    if (def.input.type === "range" && def.input.formatLabel) {
      return `${def.label}: ${def.input.formatLabel(value)}`;
    }
    return `${def.label}: ${value}`;
  }

  if (typeof value === "object" && "min" in value) {
    const v = value as { min?: number; max?: number };
    if (def.input.type === "range" && def.input.formatLabel) {
      const parts = [];
      if (v.min !== undefined) parts.push(`≥ ${def.input.formatLabel(v.min)}`);
      if (v.max !== undefined) parts.push(`≤ ${def.input.formatLabel(v.max)}`);
      return parts.length > 0 ? `${def.label}: ${parts.join(", ")}` : "";
    }
    return `${def.label}: ${JSON.stringify(value)}`;
  }

  if (typeof value === "object" && "include" in value) {
    const v = value as { include?: string[] };
    if (!v.include?.length) return "";
    const opts = def.input.type === "include-exclude" ? def.input.options : [];
    const labels = (v.include ?? []).map((x) => opts.find((o) => o.value === x)?.label ?? x);
    return `${def.label}: ${labels.join(", ")}`;
  }

  return def.label;
}

export function ActiveFilterChips({
  catalog,
  filters,
  onRemove,
  onClearAll,
  className,
}: ActiveFilterChipsProps) {
  const activeFilters = catalog.filter((def) => {
    const v = filters[def.id];
    if (v === null || v === undefined || v === "") return false;
    if (Array.isArray(v)) return v.length > 0;
    if (typeof v === "object") {
      return Object.values(v).some((x) => x !== undefined && x !== null && x !== "");
    }
    return true;
  });

  if (activeFilters.length === 0) return null;

  return (
    <div
      role="group"
      aria-label="Active filters"
      className={cn("flex flex-wrap items-center gap-1.5", className)}
    >
      {activeFilters.map((def) => {
        const chipLabel = labelFor(def, filters[def.id]);
        if (!chipLabel) return null;
        return (
          <span
            key={def.id}
            className="inline-flex items-center gap-1 rounded-full border border-[#087F78]/20 bg-[#087F78]/8 px-2.5 py-1 text-[12px] font-medium text-[#087F78]"
          >
            {chipLabel}
            <button
              type="button"
              onClick={() => onRemove(def.id)}
              className="ml-0.5 rounded-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#087F78]"
              aria-label={`Remove filter: ${def.label}`}
            >
              <X className="size-3" aria-hidden="true" />
            </button>
          </span>
        );
      })}
      <button
        type="button"
        onClick={onClearAll}
        className="ml-1 text-[12px] text-[#526579] hover:text-[#087F78] focus-visible:outline-none"
        aria-label="Clear all filters"
      >
        Clear all
      </button>
    </div>
  );
}
