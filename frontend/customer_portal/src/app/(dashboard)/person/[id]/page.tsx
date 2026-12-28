import type { Metadata } from "next";
import { LeadDetail } from "@/components/leads/lead-detail";

export const metadata: Metadata = {
  title: "Person Profile | DataExtraction Customer Portal",
  description: "Person profile with verified contact intelligence, employment context, and source evidence.",
};

interface Props {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ table?: string }>;
}

export default async function PersonProfilePage({ params, searchParams }: Props) {
  const { id } = await params;
  const { table } = await searchParams;

  return <LeadDetail id={id} table={table === "mexico_leads" ? "mexico_leads" : "us_leads"} />;
}