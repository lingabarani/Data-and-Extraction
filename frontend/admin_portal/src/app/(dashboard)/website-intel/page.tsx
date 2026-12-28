import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Website Intelligence | DataExtraction Admin",
  description: "Inspect website crawl coverage, extracted signals, and freshness.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Website Intelligence"
      description="Inspect website crawl coverage, extracted signals, and freshness."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/orchestration/telemetry", purpose: "Read website/crawl telemetry summaries" }
      ]}
      permissions={[
        "websites:read",
          "orchestration:read"
      ]}
      notes={[
        "Website intelligence must not expose crawl credentials or raw HTML without policy approval."
      ]}
    />
  );
}
