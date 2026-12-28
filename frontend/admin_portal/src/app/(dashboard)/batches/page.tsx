import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Concurrent Batch Monitoring | DataExtraction Admin",
  description: "Monitor concurrent batches, throughput, backlog, and batch-level progress.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Concurrent Batch Monitoring"
      description="Monitor concurrent batches, throughput, backlog, and batch-level progress."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/orchestration/telemetry", purpose: "Read batch/worker telemetry" }
      ]}
      permissions={[
        "batches:read",
          "orchestration:read"
      ]}
      notes={[
        "Display concurrency only from verified timestamps; do not imply sequential stage execution."
      ]}
    />
  );
}
