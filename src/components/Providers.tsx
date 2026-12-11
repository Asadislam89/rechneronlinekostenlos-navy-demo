"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

/**
 * Zählt die Berechnungen dieser Sitzung (nur im Browser, ehrlich beschriftet
 * als "in dieser Sitzung" — kein erfundener Gesamtzähler).
 */
const SessionContext = createContext<{ count: number; bump: () => void }>({
  count: 0,
  bump: () => {},
});

export function useSession() {
  return useContext(SessionContext);
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  const bump = useCallback(() => setCount((c) => c + 1), []);
  const value = useMemo(() => ({ count, bump }), [count, bump]);
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

/** Theme: Standard ist Hell (Smaragd-Demo). Wird in localStorage gespeichert. */
export function toggleTheme() {
  const root = document.documentElement;
  const next = root.classList.contains("dark") ? "light" : "dark";
  root.classList.toggle("dark", next === "dark");
  try {
    localStorage.setItem("rok-theme", next);
  } catch {
    /* ignore */
  }
  return next;
}

export function isDarkTheme(): boolean {
  return document.documentElement.classList.contains("dark");
}
