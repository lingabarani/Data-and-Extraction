import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Temporal Workflows | DataExtraction Admin",
  description: "Inspect workflow definitions, runs, and lifecycle state.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Temporal Workflows"
      description="Inspect workflow definitions, runs, and lifecycle state."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/orchestration/telemetry", purpose: "Read workflow/run telemetry" },
        { method: "GET", path: "/api/orchestration/status", purpose: "Read orchestration status" }
      ]}
      permissions={[
        "workflows:read",
          "workflows:start"
      ]}
      notes={[
        "Temporal access is mediated by the backend; the browser must not hold a Temporal client or token."
      ]}
    />
  );
}
