import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Quality and Quarantine | DataExtraction Admin",
  description: "Monitor quality scores, quarantine queues, and promotion gates.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Quality and Quarantine"
      description="Monitor quality scores, quarantine queues, and promotion gates."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/governance/stats", purpose: "Read governance/quality statistics" }
      ]}
      permissions={[
        "quality:read",
          "governance:read"
      ]}
      notes={[
        "Quarantine actions require authorization and an audit event; never auto-delete evidence."
      ]}
    />
  );
}
