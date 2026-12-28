import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Search Projection | DataExtraction Admin",
  description: "Inspect search index projection, document counts, and sync lag.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Search Projection"
      description="Inspect search index projection, document counts, and sync lag."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/orchestration/status", purpose: "Read projection/sync status" },
        { method: "POST", path: "/api/search/projection/rebuild", purpose: "Request a projection rebuild" }
      ]}
      permissions={[
        "search-projection:read",
          "search-projection:rebuild"
      ]}
      notes={[
        "Rebuilds must be queued, idempotent, and audited; never run inline in a request."
      ]}
    />
  );
}
