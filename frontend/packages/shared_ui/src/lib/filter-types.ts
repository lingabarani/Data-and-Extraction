/**
 * DataExtraction — Metadata-Driven Filter Type System
 * Defines every possible filter input variant used across C02–C07 and A06–A07.
 * Components render based on this type — no hardcoded per-screen filter implementations.
 */

export type FilterAvailability =
  | "live"           // wired to backend, returns real data
  | "preview"        // frontend renders but no backend contract yet
  | "blocked_api"    // backend contract missing
  | "blocked_policy" // policy or permission prevents use

export type FilterPermission = "admin" | "user"

export interface FilterOption {
  label: string
  value: string
  count?: number
}

export type FilterInput =
  | { type: "text"; placeholder: string }
  | { type: "multi-select"; options: FilterOption[]; searchable?: boolean; placeholder?: string }
  | { type: "range"; min: number; max: number; step?: number; unit?: string; formatLabel?: (v: number) => string }
  | { type: "date-range"; presets?: Array<{ label: string; days: number }> }
  | { type: "boolean"; label: string }
  | { type: "identifier"; pattern?: RegExp; placeholder: string; hint?: string }
  | { type: "include-exclude"; options: FilterOption[]; searchable?: boolean }

export interface FilterDefinition {
  id: string
  label: string
  group: string
  /** URL/query param key to use when sending to the API */
  apiParam: string
  input: FilterInput
  defaultValue?: unknown
  availability: FilterAvailability
  permissionRequired?: FilterPermission
  hint?: string
}

export type FilterValue = string | string[] | number | boolean | { min?: number; max?: number } | { from?: string; to?: string } | { include?: string[]; exclude?: string[] } | null | undefined

export interface ActiveFilters {
  [filterId: string]: FilterValue
}

/** Serialises the active filter map into URLSearchParams entries. */
export function filtersToParams(filters: ActiveFilters): Record<string, string> {
  const out: Record<string, string> = {}
  for (const [id, value] of Object.entries(filters)) {
    if (value === null || value === undefined || value === "") continue
    if (typeof value === "boolean") {
      out[id] = value ? "true" : "false"
    } else if (Array.isArray(value)) {
      if (value.length > 0) out[id] = value.join(",")
    } else if (typeof value === "object" && "include" in value) {
      const v = value as { include?: string[]; exclude?: string[] }
      if (v.include?.length) out[`${id}_include`] = v.include.join(",")
      if (v.exclude?.length) out[`${id}_exclude`] = v.exclude.join(",")
    } else if (typeof value === "object" && ("min" in value || "max" in value)) {
      const v = value as { min?: number; max?: number }
      if (v.min !== undefined) out[`${id}_min`] = String(v.min)
      if (v.max !== undefined) out[`${id}_max`] = String(v.max)
    } else if (typeof value === "object" && ("from" in value || "to" in value)) {
      const v = value as { from?: string; to?: string }
      if (v.from) out[`${id}_from`] = v.from
      if (v.to) out[`${id}_to`] = v.to
    } else {
      out[id] = String(value)
    }
  }
  return out
}

/** Counts how many filters in a group are actively set. */
export function countActiveInGroup(filters: ActiveFilters, group: string, catalog: FilterDefinition[]): number {
  const groupDefs = catalog.filter((d) => d.group === group)
  return groupDefs.filter((d) => {
    const v = filters[d.id]
    if (v === null || v === undefined || v === "") return false
    if (Array.isArray(v)) return v.length > 0
    if (typeof v === "object") return Object.values(v).some((x) => x !== undefined && x !== null && x !== "")
    return true
  }).length
}
