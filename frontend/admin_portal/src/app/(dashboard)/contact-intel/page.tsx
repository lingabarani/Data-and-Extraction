import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Contact Intelligence | DataExtraction Admin",
  description: "Review email/phone enrichment results, verification status, and delivery confidence.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Contact Intelligence"
      description="Review email/phone enrichment results, verification status, and delivery confidence."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/enrichment/email/results", purpose: "Page enrichment results" }
      ]}
      permissions={[
        "contact-intel:read",
          "enrichment:read"
      ]}
      notes={[
        "Masked contact data by default; reveal only through an authorized, audited endpoint."
      ]}
    />
  );
}
