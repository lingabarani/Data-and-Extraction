"use client";

import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * StatusPill — matches the dot + label pattern used consistently across all 48 screens.
 * Variants map to the exact colours observed in the PNGs.
 */

export type StatusVariant =
  | "healthy"       // #087F78 teal  — Healthy, Verified, Available, Active, Enabled, Published, Success
  | "degraded"      // #D97706 amber — Degraded, Warning, Pending, Restricted, Paused, Partial, Waiting, Queued
  | "error"         // #DC2626 red   — Error, Failed, Blocked, Denied, Quarantined, Conflict
  | "running"       // #2563EB blue  — Running, In progress, Collecting, Collecting, Retrying
  | "inactive"      // #94A3B8 grey  — Unknown, Unavailable, Inactive, Disabled, Not configured
  | "info"          // #526579 slate — Informational, Draft, Versioned, Read-only, Preview
  | "conditional";  // #D97706 amber — Conditional (feature capability status)

const DOT_COLORS: Record<StatusVariant, string> = {
  healthy:     "bg-[#087F78]",
  degraded:    "bg-[#D97706]",
  error:       "bg-[#DC2626]",
  running:     "bg-[#2563EB]",
  inactive:    "bg-[#94A3B8]",
  info:        "bg-[#526579]",
  conditional: "bg-[#D97706]",
};

const TEXT_COLORS: Record<StatusVariant, string> = {
  healthy:     "text-[#087F78]",
  degraded:    "text-[#D97706]",
  error:       "text-[#DC2626]",
  running:     "text-[#2563EB]",
  inactive:    "text-[#94A3B8]",
  info:        "text-[#526579]",
  conditional: "text-[#D97706]",
};

/** Map common status strings to a variant automatically */
export function inferVariant(status: string): StatusVariant {
  const s = status.toLowerCase();
  if (/healthy|verified|available|active|enabled|published|success|completed|mapped|configured|matched|fresh/.test(s)) return "healthy";
  if (/running|in.progress|collecting|retrying|processing/.test(s)) return "running";
  if (/degraded|warning|pending|restricted|paused|partial|waiting|queued|due|scheduled|near.limit|review|unknown.quality/.test(s)) return "degraded";
  if (/failed|error|blocked|denied|quarantined|conflict|invalid|rejected/.test(s)) return "error";
  if (/unknown|unavailable|inactive|disabled|not.configured|not.started/.test(s)) return "inactive";
  if (/conditional/.test(s)) return "conditional";
  return "info";
}

interface StatusPillProps {
  status: string;
  variant?: StatusVariant;
  size?: "sm" | "md";
  className?: string;
  showDot?: boolean;
}

export function StatusPill({
  status,
  variant,
  size = "md",
  className,
  showDot = true,
}: StatusPillProps) {
  const resolved = variant ?? inferVariant(status);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-medium",
        size === "sm" ? "text-[11px]" : "text-[12px]",
        TEXT_COLORS[resolved],
        className
      )}
      role="status"
      aria-label={status}
    >
      {showDot && (
        <span
          className={cn(
            "rounded-full flex-shrink-0",
            size === "sm" ? "size-[6px]" : "size-[7px]",
            DOT_COLORS[resolved]
          )}
          aria-hidden="true"
        />
      )}
      {status}
    </span>
  );
}

export default StatusPill;
