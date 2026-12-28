import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Taxonomy Management | DataExtraction Admin",
  description: "Manage NAICS/SICAN and custom taxonomy nodes, mappings, and deprecations.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Taxonomy Management"
      description="Manage NAICS/SICAN and custom taxonomy nodes, mappings, and deprecations."
      status="BLOCKED_API"
      endpoints={[
        { method: "GET", path: "/api/admin/taxonomy/nodes", purpose: "List taxonomy nodes" },
        { method: "POST", path: "/api/admin/taxonomy/nodes", purpose: "Create a taxonomy node" },
        { method: "PATCH", path: "/api/admin/taxonomy/nodes/{id}", purpose: "Update or deprecate a node" }
      ]}
      permissions={[
        "taxonomy:read",
          "taxonomy:write"
      ]}
      notes={[
        "Taxonomy changes are versioned and audited; mappings require review before promotion."
      ]}
    />
  );
}
