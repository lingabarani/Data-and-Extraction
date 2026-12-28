import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Source Management | DataExtraction Admin",
  description: "Register, configure, and audit data sources used by the extraction pipeline.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Source Management"
      description="Register, configure, and audit data sources used by the extraction pipeline."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/admin/sources", purpose: "List source registry entries" },
        { method: "POST", path: "/api/admin/sources", purpose: "Create or update a source" },
        { method: "POST", path: "/api/admin/sources/{id}/test", purpose: "Run a connectivity/scope test" }
      ]}
      permissions={[
        "sources:read",
          "sources:write",
          "sources:test"
      ]}
      notes={[
        "The existing source registry panel reads the operational source endpoint; this route standardizes admin CRUD and audit."
      ]}
    />
  );
}
