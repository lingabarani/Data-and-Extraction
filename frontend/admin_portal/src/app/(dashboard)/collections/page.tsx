import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Collection Management | DataExtraction Admin",
  description: "Define collection scopes, schedules, and validation rules for extraction runs.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Collection Management"
      description="Define collection scopes, schedules, and validation rules for extraction runs."
      status="BLOCKED_API"
      endpoints={[
        { method: "GET", path: "/api/admin/collections", purpose: "List collections" },
        { method: "POST", path: "/api/admin/collections", purpose: "Create a collection" },
        { method: "POST", path: "/api/admin/collections/validate-scope", purpose: "Validate collection scope" }
      ]}
      permissions={[
        "collections:read",
          "collections:write"
      ]}
      notes={[
        "Collection scope must be validated before any run is created."
      ]}
    />
  );
}
