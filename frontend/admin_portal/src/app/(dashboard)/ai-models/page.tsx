import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "AI Model Management | DataExtraction Admin",
  description: "Inspect model providers, status, versions, and configuration health.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="AI Model Management"
      description="Inspect model providers, status, versions, and configuration health."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/ai/providers/status", purpose: "Read provider/model status" }
      ]}
      permissions={[
        "ai-models:read",
          "ai-models:write"
      ]}
      notes={[
        "Model credentials and prompts containing secrets must never be rendered."
      ]}
    />
  );
}
