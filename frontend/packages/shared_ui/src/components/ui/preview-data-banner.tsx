"use client";

/**
 * PreviewDataBanner — the teal info banner shown on every screen that displays
 * illustrative/preview data, matching all 12 unique banners from the design PNG spec.
 */

import * as React from "react";
import { cn } from "../../lib/utils";

export type PreviewBannerVariant =
  | "default"
  | "schedule"
  | "eligibility"
  | "export"
  | "stage-names"
  | "preview-only"
  | "policy-ctrl"
  | "workflow-hist"
  | "replay"
  | "role-changes"
  | "audit-redact"
  | "config-safe"
  | "custom";

const MESSAGES: Record<Exclude<PreviewBannerVariant, "custom">, string> = {
  "default":
    "Illustrative records. Only backend-supported filters may be enabled in live mode.",
  "schedule":
    "Scheduling is conditional on an approved backend monitor contract.",
  "eligibility":
    "Requests are limited by source rights and authorized data eligibility. Results are not guaranteed.",
  "export":
    "Rows and fields are rechecked for eligibility by the backend.",
  "stage-names":
    "Stage names and dependencies must be bound to verified backend stage IDs, not assumed by this design.",
  "preview-only":
    "Preview only. The backend must validate source rights, scope, quotas and duplicates.",
  "policy-ctrl":
    "Evidence access is policy-controlled. Do not expose raw credentials or direct database queries.",
  "workflow-hist":
    "Workflow history is accessed through approved backend summaries, not direct public Temporal access.",
  "replay":
    "Replay creates an auditable backend job. Duplicate submissions must be prevented.",
  "role-changes":
    "Role changes and invitations require server-side authorization, tenant validation and an audit event.",
  "audit-redact":
    "Audit payloads must be redacted. Exports are restricted to authorized event metadata.",
  "config-safe":
    "Configuration changes are applied by authorized service owners. Secrets are never displayed.",
};

interface PreviewDataBannerProps {
  variant?: PreviewBannerVariant;
  message?: string;
  className?: string;
}

export function PreviewDataBanner({
  variant = "default",
  message,
  className,
}: PreviewDataBannerProps) {
  const text =
    variant === "custom"
      ? (message ?? MESSAGES["default"])
      : MESSAGES[variant];

  return (
    <div
      role="note"
      aria-label="Preview data notice"
      className={cn(
        "flex items-start gap-2.5 rounded-lg border border-[#087F78]/20 bg-[#087F78]/5 px-4 py-3",
        className
      )}
    >
      <svg
        className="mt-0.5 size-4 flex-shrink-0 text-[#087F78]"
        fill="none"
        viewBox="0 0 16 16"
        aria-hidden="true"
      >
        <rect x="1" y="1" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 7v4M8 5.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <p className="text-[13px] leading-relaxed text-[#087F78]">{text}</p>
    </div>
  );
}

export default PreviewDataBanner;
