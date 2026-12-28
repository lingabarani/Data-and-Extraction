import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Worker Pools | DataExtraction Admin",
  description: "Inspect worker pools, utilization, queue pressure, and capacity.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Worker Pools"
      description="Inspect worker pools, utilization, queue pressure, and capacity."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/orchestration/queues/status", purpose: "Read queue/worker status" }
      ]}
      permissions={[
        "workers:read",
          "orchestration:read"
      ]}
      notes={[
        "Worker metrics must reflect backend telemetry; synthetic utilization is forbidden."
      ]}
    />
  );
}
