"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { api } from "@/lib/api";
import { logger } from "@/lib/logger";

export interface HeaderTelemetry {
  platform_status: string;
  temporal_status: string;
  database_status: string;
  search_projection_status?: string;
  onereach_status: string;
  onereach_delivered?: number;
  active_workflows: number;
  pending_workflows: number;
  last_successful_run?: {
    timestamp: string;
    duration_sec: number;
    certified_records: number;
  };
  engine?: string;
}

export interface QueueTelemetryItem {
  id: string;
  name: string;
  agent: string;
  workers: number;
  pending: number;
  running: number;
  completed: number;
  failed: number;
  retrying: number;
  avg_wait_ms: number;
  status: "NOMINAL" | "ACTIVE" | "IDLE" | "PRESSURE" | "OVERLOADED";
}

export interface PlatformKPIMetrics {
  orgs_scraped: number;
  employees_discovered: number;
  domains_verified: number;
  identity_clusters: number;
  emails_found: number;
  emails_verified: number;
  execs_found: number;
  employment_edges: number;
  governance_approved: number;
  promoted_records: number;
  master_records: number;
  search_projection_docs: number;
  onereach_deliveries: number;
}

// Per-session initial values. Never mutate these objects; create new state instead.
const INITIAL_CACHE = {
  header: {
    platform_status: "UNKNOWN",
    temporal_status: "UNKNOWN",
    database_status: "UNKNOWN",
    search_projection_status: "UNKNOWN",
    onereach_status: "UNKNOWN",
    active_workflows: 0,
    pending_workflows: 0,
  } as HeaderTelemetry,
  kpis: {
    orgs_scraped: 0,
    employees_discovered: 0,
    domains_verified: 0,
    identity_clusters: 0,
    emails_found: 0,
    emails_verified: 0,
    execs_found: 0,
    employment_edges: 0,
    governance_approved: 0,
    promoted_records: 0,
    master_records: 0,
    search_projection_docs: 0,
    onereach_deliveries: 0,
  } as PlatformKPIMetrics,
  queues: [] as QueueTelemetryItem[],
};

/**
 * Stale-While-Revalidate telemetry hook.
 * State is per component instance/session: no module-level cache is shared
 * between users or workspaces, so a sign-out cannot leak the previous tenant's
 * telemetry into a new session.
 */
export function useTelemetryCache(refreshIntervalMs = 10000) {
  const [header, setHeader] = useState<HeaderTelemetry>(INITIAL_CACHE.header);
  const [kpis, setKpis] = useState<PlatformKPIMetrics>(INITIAL_CACHE.kpis);
  const [queues, setQueues] = useState<QueueTelemetryItem[]>(INITIAL_CACHE.queues);
  const [isRevalidating, setIsRevalidating] = useState(false);
  const isMountedRef = useRef(true);
  const lastFetchedRef = useRef(0);

  const revalidate = useCallback(async () => {
    setIsRevalidating(true);
    try {
      const [headerRes, queuesRes] = await Promise.allSettled([
        api.get<HeaderTelemetry>("/orchestration/header/status"),
        api.get<{ queues: QueueTelemetryItem[] }>("/orchestration/queues/status"),
      ]);

      if (!isMountedRef.current) return;

      if (headerRes.status === "fulfilled" && headerRes.value) {
        setHeader(headerRes.value);
        setKpis((previous) => ({
          ...previous,
          master_records: headerRes.value.last_successful_run?.certified_records ?? previous.master_records,
          search_projection_docs:
            headerRes.value.last_successful_run?.certified_records ?? previous.search_projection_docs,
          onereach_deliveries: headerRes.value.onereach_delivered ?? previous.onereach_deliveries,
        }));
      } else {
        setHeader((previous) => ({
          ...previous,
          platform_status: "UNKNOWN",
          temporal_status: "UNKNOWN",
          database_status: "UNKNOWN",
          search_projection_status: "UNKNOWN",
          onereach_status: "UNKNOWN",
        }));
      }

      if (queuesRes.status === "fulfilled" && queuesRes.value?.queues) {
        setQueues(queuesRes.value.queues);
      } else {
        setQueues([]);
      }

      lastFetchedRef.current = Date.now();
    } catch (err) {
      logger.error("Telemetry refresh failed", { error: logger.fromError(err) });
    } finally {
      if (isMountedRef.current) setIsRevalidating(false);
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    if (Date.now() - lastFetchedRef.current > 5000) void revalidate();

    const interval = setInterval(revalidate, refreshIntervalMs);
    return () => {
      isMountedRef.current = false;
      clearInterval(interval);
    };
  }, [revalidate, refreshIntervalMs]);

  return {
    header,
    kpis,
    queues,
    isRevalidating,
    refresh: revalidate,
  };
}
