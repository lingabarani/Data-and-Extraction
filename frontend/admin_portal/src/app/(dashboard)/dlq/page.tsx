import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Dead Letter Queue and Recovery | DataExtraction Admin",
  description: "Review failed jobs, replay eligibility, and recovery actions.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Dead Letter Queue and Recovery"
      description="Review failed jobs, replay eligibility, and recovery actions."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/dlq", purpose: "List dead-letter entries" },
        { method: "POST", path: "/api/dlq/replay", purpose: "Replay eligible entries" }
      ]}
      permissions={[
        "dlq:read",
          "dlq:replay"
      ]}
      notes={[
        "Replay is an auditable backend job; duplicate submissions must be prevented."
      ]}
    />
  );
}
