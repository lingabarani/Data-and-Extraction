import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Security Management | DataExtraction Admin",
  description: "Review security policies, events, and secret configuration references.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Security Management"
      description="Review security policies, events, and secret configuration references."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/security/events", purpose: "Read security events" },
        { method: "GET", path: "/api/security/policies", purpose: "Read security policies" }
      ]}
      permissions={[
        "security:read",
          "security:admin"
      ]}
      notes={[
        "Never render secrets, tokens, or private keys; show configuration references and expiry only."
      ]}
    />
  );
}
