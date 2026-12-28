import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Usage Management | DataExtraction Admin",
  description: "Monitor workspace quotas, usage trends, and entitlement consumption.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Usage Management"
      description="Monitor workspace quotas, usage trends, and entitlement consumption."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/stats/workspace", purpose: "Read workspace usage summary" }
      ]}
      permissions={[
        "usage:read",
          "workspace:read"
      ]}
      notes={[
        "Usage figures must come from the backend; do not derive quotas from client state."
      ]}
    />
  );
}
