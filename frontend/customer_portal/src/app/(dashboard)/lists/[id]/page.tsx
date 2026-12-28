import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "List Details | DataExtraction Customer Portal",
  description: "Inspect list membership, activity, and export controls.",
};

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ListDetailPage({ params }: Props) {
  const { id } = await params;

  return (
    <ModuleStatusPage
      title="List Details"
      description={`List ${id} — membership, provenance, and export controls.`}
      status="BLOCKED_API"
      endpoints={[
        { method: "GET", path: "/api/lists/{id}", purpose: "Load list metadata and ownership" },
        { method: "GET", path: "/api/lists/{id}/members", purpose: "Page list members with filters" },
        { method: "POST", path: "/api/lists/{id}/members", purpose: "Add verified members" },
        { method: "DELETE", path: "/api/lists/{id}/members/{memberId}", purpose: "Remove a member" },
      ]}
      permissions={["lists:read", "lists:write", "lists:delete"]}
      notes={[
        "Member rows must be re-validated for eligibility before export or enrichment.",
        "Destructive removals require a confirmation dialog and an audit event.",
      ]}
    />
  );
}