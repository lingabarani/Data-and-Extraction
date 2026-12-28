import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Reports | DataExtraction Admin",
  description: "Generate and schedule operational and compliance reports.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Reports"
      description="Generate and schedule operational and compliance reports."
      status="BLOCKED_API"
      endpoints={[
        { method: "GET", path: "/api/admin/reports", purpose: "List reports" },
        { method: "POST", path: "/api/admin/reports", purpose: "Create a report job" }
      ]}
      permissions={[
        "reports:read",
          "reports:write"
      ]}
      notes={[
        "Report generation must be queued and authorized; exports must re-check eligibility."
      ]}
    />
  );
}
