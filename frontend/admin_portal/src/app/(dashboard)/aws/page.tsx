import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "AWS Integration | DataExtraction Admin",
  description: "Inspect AWS integration status, credentials references, and sync health.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="AWS Integration"
      description="Inspect AWS integration status, credentials references, and sync health."
      status="BLOCKED_API"
      endpoints={[
        { method: "GET", path: "/api/admin/aws/status", purpose: "Read AWS integration status" }
      ]}
      permissions={[
        "aws:read",
          "aws:write"
      ]}
      notes={[
        "Never display AWS secrets, keys, or account credentials; reference secret ARNs only."
      ]}
    />
  );
}
