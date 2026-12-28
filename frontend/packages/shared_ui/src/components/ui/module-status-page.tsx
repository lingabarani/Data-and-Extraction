"use client";

/**
 * ModuleStatusPage — honest unavailable-state shell for frontend capabilities
 * whose backend contract is not yet runtime-verified.
 *
 * It never fabricates records or metrics. It states the required contract,
 * the permission model, and the exact integration dependency so the backend
 * owner can implement and the UI can flip to a live workspace.
 */

import * as React from "react";
import { Ban, FileCheck, LockKeyhole, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusPill } from "@/components/ui/status-pill";
import { PreviewDataBanner } from "@/components/ui/preview-data-banner";
import { cn } from "@/lib/utils";

export type ModuleStatus = "BLOCKED_API" | "CONTRACT_ONLY" | "PREVIEW";

export interface ContractEndpoint {
  method: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  path: string;
  purpose: string;
}

export interface ModuleStatusPageProps {
  title: string;
  description: string;
  status: ModuleStatus;
  endpoints: ContractEndpoint[];
  permissions?: string[];
  notes?: string[];
  children?: React.ReactNode;
  className?: string;
}

const STATUS_COPY: Record<ModuleStatus, { label: string; message: string }> = {
  BLOCKED_API: {
    label: "Blocked — backend API required",
    message:
      "No backend endpoint for this capability was found. The interface is intentionally disabled rather than showing simulated data.",
  },
  CONTRACT_ONLY: {
    label: "Contract only — not runtime-verified",
    message:
      "A backend route was identified in source but not verified at runtime. Live data is withheld until the contract is exercised and validated.",
  },
  PREVIEW: {
    label: "Frontend preview",
    message:
      "This view is a frontend preview. It must not be treated as production data or a completed workflow.",
  },
};

export function ModuleStatusPage({
  title,
  description,
  status,
  endpoints,
  permissions = [],
  notes = [],
  children,
  className,
}: ModuleStatusPageProps) {
  const copy = STATUS_COPY[status];

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            {status === "BLOCKED_API" ? (
              <LockKeyhole className="size-4 text-destructive" aria-hidden="true" />
            ) : (
              <FileCheck className="size-4 text-primary" aria-hidden="true" />
            )}
            <h1 className="text-2xl font-bold tracking-tight text-[#183144]">{title}</h1>
          </div>
          <p className="max-w-3xl text-sm text-[#526579]">{description}</p>
        </div>
        <StatusPill status={copy.label} variant={status === "BLOCKED_API" ? "error" : status === "CONTRACT_ONLY" ? "degraded" : "info"} />
      </div>

      <PreviewDataBanner variant="custom" message={copy.message} />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Card className="border-border/70">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold">Required backend contract</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border text-left text-[11px] uppercase tracking-wider text-muted-foreground">
                    <th scope="col" className="py-2 pr-3">Method</th>
                    <th scope="col" className="py-2 pr-3">Path</th>
                    <th scope="col" className="py-2">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  {endpoints.map((endpoint) => (
                    <tr key={`${endpoint.method} ${endpoint.path}`} className="border-b border-border/60 align-top">
                      <td className="py-2 pr-3 font-mono text-[11px]">{endpoint.method}</td>
                      <td className="py-2 pr-3 font-mono text-[11px]">{endpoint.path}</td>
                      <td className="py-2 text-muted-foreground">{endpoint.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-start gap-2 text-[11px] text-muted-foreground">
              <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
              <p>
                Frontend permission checks are supplementary. The backend remains authoritative for
                authorization, tenant isolation, source rights and data eligibility.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="border-border/70">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold">Access and policy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs text-muted-foreground">
              {permissions.map((permission) => (
                <div key={permission} className="flex items-start gap-2">
                  <LockKeyhole className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  <span>{permission}</span>
                </div>
              ))}
              {permissions.length === 0 && <p>Authenticated admin or workspace member access required.</p>}
            </CardContent>
          </Card>

          {notes.length > 0 && (
            <Card className="border-border/70">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold">Integration notes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs text-muted-foreground">
                {notes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {children}
    </div>
  );
}

export function BlockedAction({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border border-dashed border-border bg-muted/30 px-4 py-6">
      <Ban className="size-4 text-muted-foreground" aria-hidden="true" />
      <span className="text-xs text-muted-foreground">{children}</span>
    </div>
  );
}