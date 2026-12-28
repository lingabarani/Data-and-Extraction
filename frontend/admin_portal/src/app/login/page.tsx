"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";

export default function AdminLoginPage() {
  const router = useRouter();
  const { user, loading, login, logout } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && user?.is_admin) router.replace("/orchestration");
  }, [loading, user, router]);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const session = await login(email, password);
      if (session.user.is_admin) router.replace("/orchestration");
      else setError("Administrator access is required for this portal.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Sign in failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
    <div className="w-full max-w-md rounded-2xl border bg-card p-8 shadow-sm">
      <p className="text-sm font-semibold text-primary">DataExtraction</p>
      <h1 className="mt-3 text-2xl font-semibold text-foreground">Administrator sign in</h1>
      <p className="mt-2 text-sm text-muted-foreground">Use your authorized operator account.</p>
      {loading ? <p className="mt-8 text-sm" role="status">Checking session…</p> : user && !user.is_admin ?
        <div className="mt-8 space-y-4">
          <p role="alert">Administrator access is required for this portal.</p>
          <button type="button" className="text-sm font-medium text-primary underline" onClick={() => { void logout().catch(() => setError("Could not sign out. Please try again.")); }}>Sign out</button>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        </div> : user?.is_admin ?
        <p className="mt-8 text-sm" role="status">Opening dashboard…</p> :
        <form onSubmit={signIn} className="mt-8 space-y-5">
          <div className="space-y-2">
            <label htmlFor="admin-email" className="block text-sm font-medium">Email</label>
            <input id="admin-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} disabled={submitting} className="w-full rounded-lg border bg-background px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-primary" />
          </div>
          <div className="space-y-2">
            <label htmlFor="admin-password" className="block text-sm font-medium">Password</label>
            <input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} disabled={submitting} className="w-full rounded-lg border bg-background px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-primary" />
          </div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <button type="submit" disabled={submitting} className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60">{submitting ? "Signing in…" : "Sign in"}</button>
        </form>}
    </div>
  </main>;
}
