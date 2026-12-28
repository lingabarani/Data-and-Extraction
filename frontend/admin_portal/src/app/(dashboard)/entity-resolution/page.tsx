import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Entity Resolution | DataExtraction Admin",
  description: "Review identity clusters, match candidates, and adjudication decisions.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Entity Resolution"
      description="Review identity clusters, match candidates, and adjudication decisions."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/admin/entity-resolution/stats", purpose: "Read entity-resolution statistics" },
        { method: "POST", path: "/api/admin/entity-resolution/adjudicate", purpose: "Submit an adjudication decision" }
      ]}
      permissions={[
        "entity-resolution:read",
          "entity-resolution:write"
      ]}
      notes={[
        "Adjudication must be auditable and idempotent; duplicate decisions must be prevented."
      ]}
    />
  );
}
