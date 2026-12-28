"use client";

/**
 * URL-synced filter state hook.
 * Reads and writes filter values to URL search params so filter state
 * is bookmarkable, shareable, and survives page refresh.
 */

import { useCallback, useMemo } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import {
  type ActiveFilters,
  type FilterValue,
  filtersToParams,
} from "../lib/filter-types";

interface UseFilterStateReturn {
  filters: ActiveFilters;
  setFilter: (id: string, value: FilterValue) => void;
  clearFilter: (id: string) => void;
  clearAll: () => void;
  activeCount: number;
}

export function useFilterState(): UseFilterStateReturn {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Deserialise current URL params into an ActiveFilters map
  const filters = useMemo<ActiveFilters>(() => {
    const out: ActiveFilters = {};
    searchParams.forEach((value, key) => {
      // Skip pagination and sort params — those are owned by usePaginationState
      if (["page", "limit", "sort", "dir", "mode"].includes(key)) return;
      // Multi-value: comma-separated → string[]
      if (value.includes(",")) {
        out[key] = value.split(",").filter(Boolean);
      } else if (value === "true") {
        out[key] = true;
      } else if (value === "false") {
        out[key] = false;
      } else {
        out[key] = value;
      }
    });
    return out;
  }, [searchParams]);

  const updateUrl = useCallback(
    (newFilters: ActiveFilters) => {
      const params = new URLSearchParams(searchParams.toString());
      // Remove all existing filter params (keep pagination/sort/mode)
      Array.from(params.keys()).forEach((k) => {
        if (!["page", "limit", "sort", "dir", "mode"].includes(k)) {
          params.delete(k);
        }
      });
      // Apply new filters
      const serialised = filtersToParams(newFilters);
      Object.entries(serialised).forEach(([k, v]) => params.set(k, v));
      // Always reset to page 1 when filters change
      params.set("page", "1");
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  const setFilter = useCallback(
    (id: string, value: FilterValue) => {
      updateUrl({ ...filters, [id]: value });
    },
    [filters, updateUrl]
  );

  const clearFilter = useCallback(
    (id: string) => {
      const next = { ...filters };
      delete next[id];
      // Also clear compound keys (_min, _max, _from, _to, _include, _exclude)
      Object.keys(next).forEach((k) => {
        if (k.startsWith(`${id}_`)) delete next[k];
      });
      updateUrl(next);
    },
    [filters, updateUrl]
  );

  const clearAll = useCallback(() => {
    updateUrl({});
  }, [updateUrl]);

  const activeCount = useMemo(() => {
    return Object.entries(filters).filter(([, v]) => {
      if (v === null || v === undefined || v === "") return false;
      if (Array.isArray(v)) return v.length > 0;
      if (typeof v === "object") {
        return Object.values(v).some((x) => x !== undefined && x !== null && x !== "");
      }
      return true;
    }).length;
  }, [filters]);

  return { filters, setFilter, clearFilter, clearAll, activeCount };
}
