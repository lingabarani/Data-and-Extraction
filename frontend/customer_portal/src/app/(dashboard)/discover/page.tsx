import type { Metadata } from "next";
import { ProspectingWorkspace } from "@/components/prospecting/prospecting-workspace";

export const metadata: Metadata = {
  title: "Discover | DataExtraction Customer Portal",
  description:
    "Multi-panel people and company intelligence workspace with AI search, advanced filters, results, and entity detail.",
};

export default function DiscoverPage() {
  return <ProspectingWorkspace />;
}