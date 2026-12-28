import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Compliance and Governance | DataExtraction Admin",
  description: "Review compliance status, policies, and governance outcomes.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Compliance and Governance"
      description="Review compliance status, policies, and governance outcomes."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/compliance/status", purpose: "Read compliance status" }
      ]}
      permissions={[
        "compliance:read",
          "governance:read"
      ]}
      notes={[
        "Compliance evidence must be access-controlled and retained per policy."
      ]}
    />
  );
}
