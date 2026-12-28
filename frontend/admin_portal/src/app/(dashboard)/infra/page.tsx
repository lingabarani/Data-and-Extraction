import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "On-Premises Infrastructure Monitoring | DataExtraction Admin",
  description: "Inspect hosts, services, compute utilization, and infrastructure health.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="On-Premises Infrastructure Monitoring"
      description="Inspect hosts, services, compute utilization, and infrastructure health."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/orchestration/temporal-health", purpose: "Read infrastructure/worker health" }
      ]}
      permissions={[
        "infra:read",
          "workers:read"
      ]}
      notes={[
        "Infrastructure details must be filtered by the caller's authorization scope."
      ]}
    />
  );
}
