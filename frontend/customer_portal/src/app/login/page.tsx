"use client";

/**
 * C18 — Sign in & access
 * Split-screen: left brand panel, right backend-connected login form.
 */

import { useState, useEffect, Suspense, FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";

function PersonaCardGrid() {
  // Decorative blurred card grid matching the C18 PNG left panel
  return (
    <div className="absolute inset-0 flex items-end justify-center pb-16 opacity-30">
      <div className="grid grid-cols-5 gap-3 px-8">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="h-16 w-16 rounded-xl bg-white/20 backdrop-blur-sm"
            aria-hidden="true"
          />
        ))}
      </div>
    </div>
  );
}

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, loading, login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reason = searchParams.get("reason");

  // Already authenticated — redirect to dashboard
  useEffect(() => {
    if (!loading && user) {
      router.replace("/dashboard");
    }
  }, [user, loading, router]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password) return;
    setError(null);
    setSubmitting(true);
    try {
      await login(email, password);
      router.replace("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed. Check your credentials and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F7FA]">
        <div className="size-6 animate-spin rounded-full border-2 border-[#087F78] border-t-transparent" aria-label="Loading" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      {/* ── Left brand panel ───────────────────────────────────────── */}
      <div className="relative hidden w-[48%] flex-col justify-between overflow-hidden bg-[#132F44] p-10 lg:flex">
        <PersonaCardGrid />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-xl bg-[#087F78]">
            <svg className="size-5 fill-white" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 3h6v6H3zM11 3h6v6h-6zM11 11h6v6h-6zM3 11h6v6H3z" />
            </svg>
          </div>
          <div>
            <p className="text-[16px] font-bold text-white">DataExtraction</p>
            <p className="text-[12px] text-white/60">Enterprise intelligence platform</p>
          </div>
        </div>

        {/* Headline */}
        <div className="relative z-10 max-w-[380px]">
          <h1 className="mb-4 text-[36px] font-bold leading-tight text-white">
            Business intelligence, backed by evidence.
          </h1>
          <p className="text-[15px] leading-relaxed text-white/70">
            Discover companies, explore eligible contacts, and manage the data lifecycle
            across your authorized workspace.
          </p>
        </div>

        {/* Footer */}
        <div className="relative z-10">
          <p className="text-[12px] text-white/40">
            Secure workspace access · Role-based experiences
          </p>
        </div>
      </div>

      {/* ── Right login panel ─────────────────────────────────────── */}
      <div className="flex flex-1 flex-col items-center justify-center bg-white px-6 py-12">
        <div className="w-full max-w-[380px]">
          {/* Mobile logo */}
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <div className="flex size-8 items-center justify-center rounded-lg bg-[#087F78]">
              <svg className="size-4 fill-white" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M3 3h6v6H3zM11 3h6v6h-6zM11 11h6v6h-6zM3 11h6v6H3z" />
              </svg>
            </div>
            <span className="text-[15px] font-bold text-[#183144]">DataExtraction</span>
          </div>

          {/* Session expired notice */}
          {reason === "expired" && (
            <div
              role="alert"
              className="mb-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-[13px] text-amber-700"
            >
              Your session expired. Please sign in again.
            </div>
          )}

          <h2 className="mb-1 text-[22px] font-bold text-[#183144]">Sign in to your workspace</h2>
          <p className="mb-7 text-[13px] text-[#526579]">Use your organization account to continue.</p>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-[13px] font-medium text-[#183144]">
                Work email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.example"
                disabled={submitting}
                aria-required="true"
                aria-invalid={error ? "true" : undefined}
                className="w-full rounded-lg border border-[#DCE4EB] bg-white px-3 py-2.5 text-[14px] text-[#183144] placeholder-[#94A3B8] outline-none transition-colors focus:border-[#087F78] focus:ring-2 focus:ring-[#087F78]/20 disabled:opacity-50"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block text-[13px] font-medium text-[#183144]">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={submitting}
                aria-required="true"
                className="w-full rounded-lg border border-[#DCE4EB] bg-white px-3 py-2.5 text-[14px] text-[#183144] outline-none transition-colors focus:border-[#087F78] focus:ring-2 focus:ring-[#087F78]/20 disabled:opacity-50"
              />
            </div>

            <p className="text-[13px] text-[#526579]">
              Need help signing in? Contact your workspace administrator.
            </p>

            {error && (
              <p
                role="alert"
                aria-live="assertive"
                className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-[13px] text-red-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || !email.trim() || !password}
              className="flex w-full items-center justify-center rounded-lg bg-[#087F78] px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#065F5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F78] focus-visible:ring-offset-2 disabled:opacity-60"
            >
              {submitting ? (
                <span className="flex items-center gap-2">
                  <span className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" aria-hidden="true" />
                  Signing in…
                </span>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-[12px] text-[#94A3B8]">
            Access is governed by your assigned workspace role.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return <Suspense fallback={<div className="flex min-h-screen items-center justify-center" role="status">Loading sign in…</div>}><LoginContent /></Suspense>;
}
