import type { Metadata } from "next";
import { ModuleStatusPage } from "@/components/ui/module-status-page";

export const metadata: Metadata = {
  title: "Users and Tenants | DataExtraction Admin",
  description: "Manage users, invitations, roles, and tenant/workspace membership.",
};

export default function Page() {
  return (
    <ModuleStatusPage
      title="Users and Tenants"
      description="Manage users, invitations, roles, and tenant/workspace membership."
      status="BLOCKED_API"
      endpoints={[
        { method: "GET", path: "/api/admin/users", purpose: "List users and tenants" },
        { method: "POST", path: "/api/admin/users", purpose: "Invite or create a user" },
        { method: "PATCH", path: "/api/admin/users/{id}", purpose: "Update roles or membership" }
      ]}
      permissions={[
        "users:read",
          "users:write",
          "users:delete"
      ]}
      notes={[
        "Role changes and invitations require server-side authorization, tenant validation, and an audit event."
      ]}
    />
  );
}
