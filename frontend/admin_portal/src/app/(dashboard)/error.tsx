"use client";

import { useEffect } from "react";
import { ErrorStatePage } from "@/components/ui/error-state";
import { logger } from "@/lib/logger";

export default function AdminDashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    logger.error("Admin dashboard route error", {
      name: error.name,
      message: error.message,
      digest: error.digest,
    });
  }, [error]);

  return (
    <ErrorStatePage
      title="Something went wrong"
      message={error.message || "An unexpected error occurred in the admin portal."}
      retry={reset}
      escape={{ label: "Go to operations dashboard", href: "/" }}
    />
  );
}
