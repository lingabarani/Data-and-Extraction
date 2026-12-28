"use client";

import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * ErrorState — consistent error UI used at three levels:
 *   - Page: fills the main content area (used in error.tsx boundaries)
 *   - Section: fills a card or panel (used inside components)
 *   - Network: specific message for offline / 503
 *   - Empty: no data yet (not an error, but same visual treatment)
 */

interface ErrorStateBaseProps {
  title?: string;
  message: string;
  retry?: () => void;
  escape?: { label: string; href: string };
  className?: string;
}

function Icon({ type }: { type: "error" | "network" | "empty" }) {
  if (type === "empty") {
    return (
      <svg className="size-10 text-[#94A3B8]" fill="none" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
        <path d="M14 20h12M20 14v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      </svg>
    );
  }
  if (type === "network") {
    return (
      <svg className="size-10 text-[#D97706]" fill="none" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.5" />
        <path d="M20 13v9M20 27v.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg className="size-10 text-[#DC2626]" fill="none" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.5" />
      <path d="M20 13v10M20 27v.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ErrorStatePage({
  title = "Something went wrong",
  message,
  retry,
  escape,
  className,
}: ErrorStateBaseProps) {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className={cn(
        "flex min-h-[400px] flex-col items-center justify-center gap-5 px-6 py-16 text-center",
        className
      )}
    >
      <Icon type="error" />
      <div className="max-w-sm space-y-2">
        <h2 className="text-[17px] font-semibold text-[#183144]">{title}</h2>
        <p className="text-[13px] text-[#526579]">{message}</p>
      </div>
      <div className="flex gap-3">
        {retry && (
          <button
            onClick={retry}
            className="rounded-lg border border-[#DCE4EB] bg-white px-4 py-2 text-[13px] font-medium text-[#183144] transition-colors hover:bg-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F78] focus-visible:ring-offset-2"
          >
            Try again
          </button>
        )}
        {escape && (
          <a
            href={escape.href}
            className="rounded-lg bg-[#087F78] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#065F5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F78] focus-visible:ring-offset-2"
          >
            {escape.label}
          </a>
        )}
      </div>
    </div>
  );
}

export function ErrorStateSection({
  title = "Failed to load",
  message,
  retry,
  className,
}: ErrorStateBaseProps) {
  return (
    <div
      role="alert"
      aria-live="polite"
      className={cn(
        "flex flex-col items-center gap-3 rounded-lg border border-[#DCE4EB] bg-white px-6 py-10 text-center",
        className
      )}
    >
      <Icon type="error" />
      <div className="space-y-1">
        <p className="text-[14px] font-semibold text-[#183144]">{title}</p>
        <p className="text-[13px] text-[#526579]">{message}</p>
      </div>
      {retry && (
        <button
          onClick={retry}
          className="mt-1 rounded-lg border border-[#DCE4EB] bg-white px-4 py-2 text-[13px] font-medium text-[#183144] transition-colors hover:bg-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F78] focus-visible:ring-offset-2"
        >
          Retry
        </button>
      )}
    </div>
  );
}

export function ErrorStateNetwork({
  message = "Cannot reach the server. Check your connection.",
  retry,
  countdown,
  className,
}: ErrorStateBaseProps & { countdown?: number }) {
  return (
    <div
      role="alert"
      aria-live="polite"
      className={cn(
        "flex flex-col items-center gap-3 rounded-lg border border-[#DCE4EB] bg-white px-6 py-10 text-center",
        className
      )}
    >
      <Icon type="network" />
      <p className="text-[13px] text-[#526579]">{message}</p>
      {countdown !== undefined && countdown > 0 && (
        <p className="text-[12px] text-[#94A3B8]">Reconnecting in {countdown}s…</p>
      )}
      {retry && (
        <button
          onClick={retry}
          className="rounded-lg border border-[#DCE4EB] bg-white px-4 py-2 text-[13px] font-medium text-[#183144] transition-colors hover:bg-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F78] focus-visible:ring-offset-2"
        >
          Retry now
        </button>
      )}
    </div>
  );
}

export function EmptyState({
  title = "No results",
  message,
  action,
  className,
}: {
  title?: string;
  message: string;
  action?: { label: string; onClick: () => void };
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 px-6 py-12 text-center",
        className
      )}
    >
      <Icon type="empty" />
      <div className="space-y-1">
        <p className="text-[14px] font-semibold text-[#183144]">{title}</p>
        <p className="text-[13px] text-[#526579]">{message}</p>
      </div>
      {action && (
        <button
          onClick={action.onClick}
          className="mt-1 rounded-lg border border-[#DCE4EB] bg-white px-4 py-2 text-[13px] font-medium text-[#183144] transition-colors hover:bg-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F78] focus-visible:ring-offset-2"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
