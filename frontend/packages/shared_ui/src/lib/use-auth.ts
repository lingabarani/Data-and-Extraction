"use client";
import { useState, useEffect, useRef } from "react";
import { api, AUTH_CLEARED_EVENT, clearAuth, getToken, setAuth } from "./api";

export { getToken };
export const TOKEN_KEY = "dataextraction_token";
export const USER_KEY = "dataextraction_user";

export interface AuthUser { id: string; name: string; email: string; is_admin: boolean }
export interface AuthWorkspace { id: string; name: string; slug: string }
interface AuthSession { token: string; user: AuthUser; workspace: AuthWorkspace }

function requireSession(value: AuthSession): AuthSession {
  if (!value?.user?.id || !value?.workspace?.id || !value.user.name ||
      typeof value.user.is_admin !== "boolean" || !value.token) {
    throw new Error("Invalid authentication response");
  }
  return value;
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [workspace, setWorkspace] = useState<AuthWorkspace | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const sessionInvalidated = useRef(false);

  useEffect(() => {
    const onAuthCleared = () => {
      sessionInvalidated.current = true;
      setUser(null);
      setWorkspace(null);
      setAuthError("Your session has expired. Please sign in again.");
      setLoading(false);
    };
    window.addEventListener(AUTH_CLEARED_EVENT, onAuthCleared);
    return () => window.removeEventListener(AUTH_CLEARED_EVENT, onAuthCleared);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    // Do not trust cached localStorage profile data or construct a local Admin.
    // In explicit local-operator mode the backend itself confirms the principal.
    api.get<AuthSession>("/auth/me", { signal: controller.signal })
      .then((value) => {
        if (!active || sessionInvalidated.current) return;
        const session = requireSession(value);
        setUser(session.user);
        setWorkspace(session.workspace);
        setAuthError(null);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setUser(null);
        setWorkspace(null);
        setAuthError(err instanceof Error ? err.message : "Authentication unavailable");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; controller.abort(); };
  }, []);

  function acceptSession(value: AuthSession) {
    const result = requireSession(value);
    sessionInvalidated.current = false;
    setAuth(result.token, { user: result.user, workspace: result.workspace });
    setUser(result.user);
    setWorkspace(result.workspace);
    setAuthError(null);
    return result;
  }

  const login = async (email: string, password: string) =>
    acceptSession(await api.post<AuthSession>("/auth/login", { email: email.trim(), password }));

  const register = async (name: string, email: string, password: string, workspaceName: string) =>
    acceptSession(await api.post<AuthSession>("/auth/register", { name, email, password, workspaceName }));

  const logout = async () => {
    // The session lives in an HttpOnly cookie. Only the backend can clear it.
    // Keep the current session visible if the request fails, so retry is possible.
    await api.post("/auth/logout", {});
    clearAuth();
    setUser(null);
    setWorkspace(null);
    window.location.href = "/login";
  };

  return { user, workspace, loading, authError, login, register, logout };
}
