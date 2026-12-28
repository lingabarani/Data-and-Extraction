import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Database Monitoring | DataExtraction Admin",
  description: "Monitor PostgreSQL/DuckLake health, connections, and slow queries.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Database Monitoring"
      description="Monitor PostgreSQL/DuckLake health, connections, and slow queries."
      status="CONTRACT_ONLY"
      endpoints={[
        { method: "GET", path: "/api/stats/db", purpose: "Read database statistics" }
      ]}
      permissions={[
        "db:read",
          "infra:read"
      ]}
      notes={[
        "Never expose credentials or full query text containing sensitive data."
      ]}
    />
  );
}
