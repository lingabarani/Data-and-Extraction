import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "People Explorer | DataExtraction Admin",
  description: "Search and inspect person records with contact verification and employment context.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="People Explorer"
      description="Search and inspect person records with contact verification and employment context."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/leads?table=people", purpose: "Page person records" }
      ]}
      permissions={[
        "people:read",
          "contact-intel:read"
      ]}
      notes={[
        "Mask protected contact fields by default; reveal only through an authorized endpoint."
      ]}
    />
  );
}
