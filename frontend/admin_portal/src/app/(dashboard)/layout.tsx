"use client";

import { useEffect } from "react";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { Header } from "@/components/layout/header";
import { useAuth } from "@/hooks/use-auth";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      window.location.href = "/login";
    }
  }, [user, loading]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F7FA]">
        <div className="size-6 animate-spin rounded-full border-2 border-[#087F78] border-t-transparent" aria-label="Loading" />
      </div>
    );
  }

  if (!user) return null;
  if (!user.is_admin) {
    return <main className="flex min-h-screen items-center justify-center px-6" role="alert">
      Administrator access is required for this portal.
    </main>;
  }

  return (
    <div className="flex min-h-[100dvh] h-screen bg-background overflow-hidden">
      <AppSidebar />
      <div className="flex flex-1 flex-col overflow-hidden min-w-0">
        <Header />
        <main className="flex-1 overflow-y-auto scrollbar-enterprise">
          <div className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
