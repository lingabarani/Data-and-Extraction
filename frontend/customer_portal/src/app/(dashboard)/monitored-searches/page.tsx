import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Monitored Searches | DataExtraction Customer Portal",
  description: "Schedule recurring searches and review their run history.",
};

export default function MonitoredSearchesPage() {
  return (
    <ModuleStatusPage
      title="Monitored Searches"
      description="Schedule recurring discovery runs and inspect results, deliveries, and failures."
      status="BLOCKED_API"
      endpoints={[
        { method: "GET", path: "/api/monitored-searches", purpose: "List monitored searches" },
        { method: "POST", path: "/api/monitored-searches", purpose: "Create a monitored search" },
        { method: "PATCH", path: "/api/monitored-searches/{id}/pause", purpose: "Pause or resume a monitor" },
        { method: "GET", path: "/api/monitored-searches/{id}/runs", purpose: "List run history" },
      ]}
      permissions={["monitored-searches:read", "monitored-searches:write"]}
      notes={[
        "Scheduling requires an approved backend monitor contract and quota checks.",
        "Monitor runs must inherit the source rights and eligibility rules of the original search.",
      ]}
    />
  );
}