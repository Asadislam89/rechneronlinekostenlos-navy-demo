"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "rok-consent";

/**
 * Ehrlicher Hinweis statt Cookie-Banner: Diese Website setzt KEINE
 * Cookies und kein Tracking. Nur zwei Einstellungen werden lokal im
 * Browser gespeichert (localStorage): das Farbschema (rok-theme) und
 * dass dieser Hinweis gesehen wurde (rok-consent). Über den
 * Footer-Link „Einstellungen zurücksetzen" lässt sich das jederzeit
 * löschen; der Hinweis erscheint dann erneut.
 */
export default function CookieBar() {
  const [visible, setVisible] = useState(false);

  // Mount-Lesung von localStorage: muss nach der Hydration passieren
  // (SSR kennt localStorage nicht) — absichtlich im Effekt.
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Browser-Status nach Hydration lesen, sonst SSR-Mismatch
      if (!localStorage.getItem(KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
    const onReset = () => setVisible(true);
    window.addEventListener("rok-consent-reset", onReset);
    return () => window.removeEventListener("rok-consent-reset", onReset);
  }, []);

  function verstanden() {
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({ hinweisGesehen: true, datum: new Date().toISOString() }),
      );
    } catch {
      /* ignore */
    }
    setVisible(false);
    window.dispatchEvent(new Event("rok-consent-change"));
  }

  if (!visible) return null;

  return (
    <>
      {/* Platzhalter, damit die feste Leiste keinen Inhalt verdeckt */}
      <div aria-hidden="true" className="h-36 sm:h-28" />
      <div
        role="dialog"
        aria-label="Hinweis zur lokalen Speicherung"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-navy-900/10 bg-white/95 text-navy-900 shadow-2xl backdrop-blur dark:border-white/10 dark:bg-navy-900/95 dark:text-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-3xl text-xs leading-relaxed text-navy-900/80 dark:text-white/80">
              <strong className="text-sm">Keine Cookies, kein Tracking.</strong>{" "}
              Wir speichern nur Ihre Einstellungen (z. B. das Farbschema) lokal
              in Ihrem Browser. Alle Berechnungen laufen auf Ihrem Gerät —
              eingegebene Werte werden nicht gesendet.{" "}
              <Link href="/datenschutzerklaerung" className="underline hover:text-gold-600 dark:hover:text-gold-300">
                Datenschutzerklärung
              </Link>
            </p>
            <button
              type="button"
              onClick={verstanden}
              className="min-h-11 shrink-0 rounded-full bg-navy-850 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-navy-800"
            >
              Verstanden
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

/** Footer-Link: gespeicherte Einstellungen löschen, Hinweis erneut zeigen. */
export function ResetSettingsButton() {
  function reset() {
    try {
      localStorage.removeItem(KEY);
      localStorage.removeItem("rok-theme");
      document.documentElement.classList.remove("dark");
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event("rok-consent-reset"));
    window.dispatchEvent(new Event("rok-consent-change"));
  }
  return (
    <button
      type="button"
      onClick={reset}
      className="inline-flex min-h-11 items-center hover:text-gold-600 dark:hover:text-gold-300"
    >
      Einstellungen zurücksetzen
    </button>
  );
}
