import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Audit Logs | DataExtraction Admin",
  description: "Search audit events, filters, and export metadata with redaction.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Audit Logs"
      description="Search audit events, filters, and export metadata with redaction."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/compliance/audit-logs", purpose: "Page audit events" }
      ]}
      permissions={[
        "audit:read",
          "compliance:read"
      ]}
      notes={[
        "Audit payloads must be redacted; exports restricted to authorized event metadata."
      ]}
    />
  );
}
