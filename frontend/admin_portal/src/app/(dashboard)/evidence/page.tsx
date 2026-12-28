import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Raw Evidence Explorer | DataExtraction Admin",
  description: "Search raw observations and evidence with policy-controlled access.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Raw Evidence Explorer"
      description="Search raw observations and evidence with policy-controlled access."
      status="BLOCKED_API"
      endpoints={[
        { method: "GET", path: "/api/admin/evidence", purpose: "Page raw evidence records" },
        { method: "GET", path: "/api/admin/evidence/{id}", purpose: "Inspect evidence metadata and access policy" }
      ]}
      permissions={[
        "evidence:read",
          "evidence:export"
      ]}
      notes={[
        "Raw evidence is policy-controlled. Never expose credentials, direct database queries, or unredacted payloads."
      ]}
    />
  );
}
