import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Enrichment Jobs | DataExtraction Customer Portal",
  description: "Track enrichment jobs, verification results, and delivery status.",
};

export default function EnrichmentJobsPage() {
  return (
    <ModuleStatusPage
      title="Enrichment Jobs"
      description="Run and monitor email/phone enrichment jobs, review verification results, and manage retryable failures."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/enrichment/email/jobs", purpose: "List enrichment jobs" },
        { method: "POST", path: "/api/enrichment/email/jobs", purpose: "Create an enrichment job" },
        { method: "GET", path: "/api/enrichment/email/jobs/{id}", purpose: "Inspect job status and results" },
        { method: "POST", path: "/api/enrichment/email/jobs/{id}/retry", purpose: "Retry failed records" },
      ]}
      permissions={["enrichment:read", "enrichment:write"]}
      notes={[
        "Job results must be re-checked for eligibility before contact fields are revealed.",
        "Retry operations must be idempotent and audited; duplicate submissions must be prevented.",
      ]}
    />
  );
}