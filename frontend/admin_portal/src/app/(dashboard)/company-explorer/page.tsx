import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Company Explorer | DataExtraction Admin",
  description: "Search and inspect master company records with stewardship and freshness context.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Company Explorer"
      description="Search and inspect master company records with stewardship and freshness context."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/leads?table=master_organizations", purpose: "Page company records" }
      ]}
      permissions={[
        "companies:read",
          "master-data:read"
      ]}
      notes={[
        "Operational filter parameters must be mapped to the verified leads query contract before live mode."
      ]}
    />
  );
}
