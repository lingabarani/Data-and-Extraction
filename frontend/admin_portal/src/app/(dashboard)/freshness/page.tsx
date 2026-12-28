import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Freshness Intelligence | DataExtraction Admin",
  description: "Track data freshness, SLA breaches, and source-level staleness.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Freshness Intelligence"
      description="Track data freshness, SLA breaches, and source-level staleness."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/admin/freshness/stats", purpose: "Read freshness statistics" }
      ]}
      permissions={[
        "freshness:read",
          "governance:read"
      ]}
      notes={[
        "Freshness thresholds must come from policy, not hardcoded UI assumptions."
      ]}
    />
  );
}
