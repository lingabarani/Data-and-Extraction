import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Saved Searches | DataExtraction Customer Portal",
  description: "Save and rerun searches with their filter state.",
};

export default function SavedSearchesPage() {
  return (
    <ModuleStatusPage
      title="Saved Searches"
      description="Persist search definitions and rerun them without reconfiguring filters."
      status="BLOCKED_API"
      endpoints={[
        { method: "GET", path: "/api/saved-searches", purpose: "List saved searches for the workspace" },
        { method: "POST", path: "/api/saved-searches", purpose: "Create a saved search" },
        { method: "POST", path: "/api/saved-searches/{id}/run", purpose: "Execute a saved search" },
        { method: "DELETE", path: "/api/saved-searches/{id}", purpose: "Delete a saved search" },
      ]}
      permissions={["saved-searches:read", "saved-searches:write"]}
      notes={[
        "Saved search definitions must serialize only authorized filters and valid operators.",
        "Rerun results must be invalidated when source data or eligibility policies change.",
      ]}
    />
  );
}