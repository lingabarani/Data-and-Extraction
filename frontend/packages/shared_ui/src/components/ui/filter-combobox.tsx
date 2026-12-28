"use client";

/**
 * FilterCombobox — Searchable multi-select filter input.
 * Used inside FilterAccordion for multi-select filter definitions.
 * Matches the "Find a filter..." search box + option list in C02–C07 PNGs.
 */

import * as React from "react";
import { Check, ChevronDown, X, Search } from "lucide-react";
import { cn } from "../../lib/utils";
import type { FilterOption } from "../../lib/filter-types";

interface FilterComboboxProps {
  options: FilterOption[];
  selected: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  disabled?: boolean;
  maxVisible?: number;
  id?: string;
}

export function FilterCombobox({
  options,
  selected,
  onChange,
  placeholder = "Select...",
  searchPlaceholder = "Search...",
  disabled = false,
  maxVisible = 8,
  id,
}: FilterComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const containerRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Close on outside click
  React.useEffect(() => {
    function onOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    }
    if (open) {
      document.addEventListener("mousedown", onOutside);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
    return () => document.removeEventListener("mousedown", onOutside);
  }, [open]);

  // Keyboard: Escape closes
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setOpen(false);
      setQuery("");
    }
  };

  const filtered = options.filter((opt) =>
    query === "" || opt.label.toLowerCase().includes(query.toLowerCase())
  ).slice(0, maxVisible);

  const toggle = (value: string) => {
    if (selected.includes(value)) {
      onChange(selected.filter((v) => v !== value));
    } else {
      onChange([...selected, value]);
    }
  };

  const selectedLabels = selected
    .map((v) => options.find((o) => o.value === v)?.label ?? v)
    .slice(0, 2);

  return (
    <div ref={containerRef} className="relative" onKeyDown={onKeyDown}>
      {/* Trigger */}
      <button
        type="button"
        id={id}
        onClick={() => !disabled && setOpen((v) => !v)}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(
          "flex w-full items-center justify-between gap-2 rounded-lg border bg-white px-3 py-2 text-left text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F78]",
          disabled
            ? "cursor-not-allowed border-[#DCE4EB] text-[#94A3B8] opacity-60"
            : "cursor-pointer border-[#DCE4EB] text-[#183144] hover:border-[#087F78]/50"
        )}
      >
        <span className={cn("flex-1 truncate", selected.length === 0 && "text-[#94A3B8]")}>
          {selected.length === 0
            ? placeholder
            : selected.length === 1
            ? selectedLabels[0]
            : `${selectedLabels.join(", ")}${selected.length > 2 ? ` +${selected.length - 2}` : ""}`}
        </span>
        <ChevronDown
          className={cn("size-3.5 flex-shrink-0 text-[#94A3B8] transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {/* Selected chips (shown below trigger when multiple selected) */}
      {selected.length > 0 && (
        <div className="mt-1.5 flex flex-wrap gap-1">
          {selected.map((v) => {
            const label = options.find((o) => o.value === v)?.label ?? v;
            return (
              <span
                key={v}
                className="inline-flex items-center gap-1 rounded-full bg-[#087F78]/10 px-2 py-0.5 text-[11px] font-medium text-[#087F78]"
              >
                {label}
                <button
                  type="button"
                  onClick={() => toggle(v)}
                  className="rounded-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#087F78]"
                  aria-label={`Remove ${label}`}
                >
                  <X className="size-2.5" aria-hidden="true" />
                </button>
              </span>
            );
          })}
        </div>
      )}

      {/* Dropdown */}
      {open && (
        <div
          role="listbox"
          aria-multiselectable="true"
          aria-label="Options"
          className="absolute left-0 right-0 top-full z-50 mt-1 max-h-56 overflow-auto rounded-xl border border-[#DCE4EB] bg-white shadow-lg"
        >
          {/* Search input */}
          <div className="sticky top-0 border-b border-[#DCE4EB] bg-white px-3 py-2">
            <div className="flex items-center gap-2">
              <Search className="size-3.5 flex-shrink-0 text-[#94A3B8]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="flex-1 bg-transparent text-[13px] text-[#183144] placeholder-[#94A3B8] outline-none"
                aria-label={searchPlaceholder}
              />
            </div>
          </div>
          {/* Options */}
          {filtered.length === 0 ? (
            <div className="px-3 py-4 text-center text-[12px] text-[#94A3B8]">No matches</div>
          ) : (
            filtered.map((opt) => {
              const isSelected = selected.includes(opt.value);
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => toggle(opt.value)}
                  className={cn(
                    "flex w-full items-center gap-2.5 px-3 py-2 text-left text-[13px] transition-colors",
                    isSelected
                      ? "bg-[#087F78]/5 text-[#087F78]"
                      : "text-[#183144] hover:bg-[#F5F7FA]"
                  )}
                >
                  <span
                    className={cn(
                      "flex size-4 items-center justify-center rounded border flex-shrink-0",
                      isSelected ? "border-[#087F78] bg-[#087F78]" : "border-[#DCE4EB]"
                    )}
                    aria-hidden="true"
                  >
                    {isSelected && <Check className="size-2.5 text-white" />}
                  </span>
                  <span className="flex-1 truncate">{opt.label}</span>
                  {opt.count !== undefined && (
                    <span className="text-[11px] text-[#94A3B8]">{opt.count.toLocaleString()}</span>
                  )}
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
