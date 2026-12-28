import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign in | DataExtraction",
  description: "Sign in to your DataExtraction intelligence workspace.",
};

/** Full-bleed layout — no sidebar or header. */
export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      {children}
    </div>
  );
}
