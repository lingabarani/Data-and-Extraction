import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Lists | DataExtraction Customer Portal",
  description: "Manage saved company and person lists.",
};

export default function ListsPage() {
  return (
    <ModuleStatusPage
      title="Lists"
      description="Create, curate, and export company and person lists. List membership is workspace-scoped and audited."
      status="BLOCKED_API"
      endpoints={[
        { method: "GET", path: "/api/lists", purpose: "List the signed-in workspace's lists" },
        { method: "POST", path: "/api/lists", purpose: "Create a list with its initial membership" },
        { method: "DELETE", path: "/api/lists/{id}", purpose: "Delete a list after confirmation" },
      ]}
      permissions={["lists:read", "lists:write", "lists:delete"]}
      notes={[
        "Membership mutations must enforce tenant/workspace isolation and duplicate detection.",
        "Exports of list members must re-check eligibility and field-level masking at download time.",
      ]}
    />
  );
}