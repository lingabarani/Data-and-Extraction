import type { Metadata } from "next";
import { ProspectingWorkspace } from "@/components/prospecting/prospecting-workspace";

export const metadata: Metadata = {
  title: "DE Chatbot | DataExtraction Enterprise",
  description:
    "Apollo-grade B2B DE Chatbot with sub-second AI search, faceted filters, and verified-organization retrieval.",
};

export default function ChatbotPage() {
  return <ProspectingWorkspace />;
}
