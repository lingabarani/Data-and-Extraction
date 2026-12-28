/**
 * DataExtraction — Frontend Configuration
 *
 * Single source of truth for all NEXT_PUBLIC_* environment variables.
 * Validated at module load time so misconfiguration fails loudly at build,
 * not silently at runtime. Import `config` instead of reading process.env directly.
 */

export interface FrontendConfig {
  /** Base URL of the DataExtraction FastAPI backend, e.g. http://127.0.0.1:18000/api */
  apiBaseUrl: string;
  /** Default timeout for ordinary API requests. */
  requestTimeoutMs: number;
  /** Maximum size of a browser-buffered direct download. Larger exports need a server-side job. */
  downloadMaxBytes: number;
  /** Timeout for a direct download request and its stream read. */
  downloadTimeoutMs: number;
  /** Current environment */
  appEnv: "development" | "staging" | "production";
  /** Whether to show the DESIGN PREVIEW badge (always true until runtime-verified) */
  showDesignPreviewBadge: boolean;
  /** Feature flags — gates screens with no backend contract yet */
  featureFlags: {
    /** C10–C11 Lists */
    listsManagement: boolean;
    /** C12 Saved searches */
    savedSearches: boolean;
    /** C13 Personas */
    personas: boolean;
    /** C14 Monitored searches */
    monitoredSearches: boolean;
    /** A03 Source management */
    sourceManagement: boolean;
    /** A04 Collection management */
    collectionManagement: boolean;
    /** A05 Raw evidence explorer */
    rawEvidenceExplorer: boolean;
    /** A09 Taxonomy management */
    taxonomyManagement: boolean;
    /** A10 Entity resolution */
    entityResolution: boolean;
    /** A13 Master data */
    masterData: boolean;
    /** A14 Freshness */
    freshness: boolean;
    /** A23 AWS integration */
    awsIntegration: boolean;
    /** A29 Reports */
    reports: boolean;
  };
}

export function resolveApiBaseUrl(raw: string | undefined = process.env.NEXT_PUBLIC_API_URL): string {
  const value = (raw ?? "").trim().replace(/\/+$/, "") || "/api";
  if (value !== "/api" && !/^https?:\/\/[^/?#]+(?:\/[^?#]*)?$/i.test(value)) {
    throw new Error("[DataExtraction] NEXT_PUBLIC_API_URL must be an HTTP(S) URL or /api.");
  }
  const url = value === "/api" ? value : value.endsWith("/api") ? value : `${value}/api`;
  if (url !== "/api") {
    const parsed = new URL(url);
    if (parsed.username || parsed.password) {
      throw new Error("[DataExtraction] NEXT_PUBLIC_API_URL must not contain credentials.");
    }
  }
  return url;
}

function resolveAppEnv(): FrontendConfig["appEnv"] {
  const raw = (process.env.NEXT_PUBLIC_APP_ENV ?? process.env.NODE_ENV ?? "development").trim();
  if (raw === "production" || raw === "staging") return raw;
  return "development";
}

function resolveFeatureFlag(raw: string | undefined, defaultOn = false): boolean {
  if (raw === undefined) return defaultOn;
  return raw.toLowerCase() === "true" || raw === "1";
}

function positiveLimit(raw: string | undefined, fallback: number, name: string): number {
  if (!raw?.trim()) return fallback;
  const value = Number(raw);
  if (!Number.isSafeInteger(value) || value <= 0) {
    throw new Error(`[DataExtraction] ${name} must be a positive integer.`);
  }
  return value;
}

export const config: FrontendConfig = {
  apiBaseUrl: resolveApiBaseUrl(),
  requestTimeoutMs: positiveLimit(process.env.NEXT_PUBLIC_REQUEST_TIMEOUT_MS, 15_000, "NEXT_PUBLIC_REQUEST_TIMEOUT_MS"),
  downloadMaxBytes: positiveLimit(process.env.NEXT_PUBLIC_DOWNLOAD_MAX_BYTES, 50 * 1024 * 1024, "NEXT_PUBLIC_DOWNLOAD_MAX_BYTES"),
  downloadTimeoutMs: positiveLimit(process.env.NEXT_PUBLIC_DOWNLOAD_TIMEOUT_MS, 120_000, "NEXT_PUBLIC_DOWNLOAD_TIMEOUT_MS"),
  appEnv: resolveAppEnv(),
  showDesignPreviewBadge: resolveAppEnv() !== "production",
  featureFlags: {
    listsManagement:       resolveFeatureFlag(process.env.NEXT_PUBLIC_FF_LISTS),
    savedSearches:         resolveFeatureFlag(process.env.NEXT_PUBLIC_FF_SAVED_SEARCHES),
    personas:              resolveFeatureFlag(process.env.NEXT_PUBLIC_FF_PERSONAS),
    monitoredSearches:     resolveFeatureFlag(process.env.NEXT_PUBLIC_FF_MONITORED_SEARCHES),
    sourceManagement:      resolveFeatureFlag(process.env.NEXT_PUBLIC_FF_SOURCE_MANAGEMENT),
    collectionManagement:  resolveFeatureFlag(process.env.NEXT_PUBLIC_FF_COLLECTION_MANAGEMENT),
    rawEvidenceExplorer:   resolveFeatureFlag(process.env.NEXT_PUBLIC_FF_RAW_EVIDENCE),
    taxonomyManagement:    resolveFeatureFlag(process.env.NEXT_PUBLIC_FF_TAXONOMY),
    entityResolution:      resolveFeatureFlag(process.env.NEXT_PUBLIC_FF_ENTITY_RESOLUTION),
    masterData:            resolveFeatureFlag(process.env.NEXT_PUBLIC_FF_MASTER_DATA),
    freshness:             resolveFeatureFlag(process.env.NEXT_PUBLIC_FF_FRESHNESS),
    awsIntegration:        resolveFeatureFlag(process.env.NEXT_PUBLIC_FF_AWS),
    reports:               resolveFeatureFlag(process.env.NEXT_PUBLIC_FF_REPORTS),
  },
};

export default config;
