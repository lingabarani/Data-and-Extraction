import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Workspace Settings | DataExtraction Customer Portal",
  description: "Manage workspace profile, preferences, and session security.",
};

export default function WorkspaceSettingsPage() {
  return (
    <ModuleStatusPage
      title="Workspace Settings"
      description="Review workspace identity, notification preferences, and session controls."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/stats/workspace", purpose: "Load workspace summary" },
        { method: "PATCH", path: "/api/workspace", purpose: "Update workspace preferences (body contract required)" },
      ]}
      permissions={["workspace:read", "workspace:write", "session:manage"]}
      notes={[
        "Profile and preference updates must be authorization-checked and audited.",
        "Secrets, API keys, and credential material must never be returned to or edited by the client.",
      ]}
    />
  );
}