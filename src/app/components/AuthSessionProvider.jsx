"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthSessionContext = createContext(null);

export default function AuthSessionProvider({ children }) {
  const [state, setState] = useState({
    status: "loading",
    session: null,
  });

  async function refreshSession() {
    const response = await fetch("/api/auth/session", {
      cache: "no-store",
    });
    const payload = await response.json();

    setState({
      status: payload.session?.user ? "authenticated" : "unauthenticated",
      session: payload.session || null,
    });

    return payload.session || null;
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refreshSession().catch(() => {
      setState({
        status: "unauthenticated",
        session: null,
      });
    });
  }, []);

  const value = useMemo(
    () => ({
      status: state.status,
      data: state.session,
      refresh: refreshSession,
      signOut: async () => {
        const response = await fetch("/api/auth/logout", { method: "POST" });
        if (!response.ok) throw new Error("Sign out failed.");
        setState({
          status: "unauthenticated",
          session: null,
        });
      },
    }),
    [state]
  );

  return <AuthSessionContext.Provider value={value}>{children}</AuthSessionContext.Provider>;
}

export function useAuthSession() {
  const context = useContext(AuthSessionContext);
  if (!context) {
    throw new Error("useAuthSession must be used within AuthSessionProvider.");
  }

  return context;
}
