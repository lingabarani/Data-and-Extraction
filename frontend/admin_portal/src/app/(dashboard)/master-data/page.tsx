import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Master Data | DataExtraction Admin",
  description: "Govern master records, promotion gates, and publication lifecycle.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Master Data"
      description="Govern master records, promotion gates, and publication lifecycle."
      status="BLOCKED_API"
      endpoints={[
        { method: "GET", path: "/api/admin/master/records/{id}", purpose: "Inspect a master record" },
        { method: "POST", path: "/api/admin/master/promote", purpose: "Promote a governed record" }
      ]}
      permissions={[
        "master-data:read",
          "master-data:promote"
      ]}
      notes={[
        "Promotion must satisfy all governance gates and produce an auditable publication event."
      ]}
    />
  );
}
