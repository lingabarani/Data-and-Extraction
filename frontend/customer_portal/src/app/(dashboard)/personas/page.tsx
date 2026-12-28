import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Personas | DataExtraction Customer Portal",
  description: "Define and apply buyer or research personas.",
};

export default function PersonasPage() {
  return (
    <ModuleStatusPage
      title="Personas"
      description="Create reusable personas that map roles, seniority, and intent signals to search and enrichment."
      status="BLOCKED_API"
      endpoints={[
        { method: "GET", path: "/api/personas", purpose: "List personas" },
        { method: "POST", path: "/api/personas", purpose: "Create a persona" },
        { method: "PUT", path: "/api/personas/{id}", purpose: "Update a persona" },
        { method: "DELETE", path: "/api/personas/{id}", purpose: "Delete a persona" },
        { method: "POST", path: "/api/personas/{id}/apply", purpose: "Apply a persona to a search" },
      ]}
      permissions={["personas:read", "personas:write"]}
      notes={["Persona definitions must be workspace-scoped and audited when applied to production searches."]}
    />
  );
}