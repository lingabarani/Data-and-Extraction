"use client";

import { useEffect } from "react";
import { ErrorStatePage } from "@/components/ui/error-state";
import { logger } from "@/lib/logger";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    logger.error("Dashboard route error", {
      name: error.name,
      message: error.message,
      digest: error.digest,
    });
  }, [error]);

  return (
    <ErrorStatePage
      title="Something went wrong"
      message={error.message || "An unexpected error occurred. Please try again."}
      retry={reset}
      escape={{ label: "Go to dashboard", href: "/dashboard" }}
    />
  );
}
