"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "rok-consent";

/**
 * Cookie-Hinweis als kleine Leiste unten (blockiert die Seite NICHT —
 * bewusst anders als das Centre-Modal von blitzrechner.de).
 * Diese Website verwendet keine Tracking-Cookies: Alle Berechnungen
 * laufen lokal im Browser. Gespeichert wird nur die Auswahl hier
 * und das Farbschema (localStorage).
 */
export default function CookieBar() {
  const [visible, setVisible] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [statistik, setStatistik] = useState(false);
  const [marketing, setMarketing] = useState(false);

  // Mount-Lesung von localStorage: muss nach der Hydration passieren
  // (SSR kennt localStorage nicht) — absichtlich im Effekt.
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Browser-Status nach Hydration lesen, sonst SSR-Mismatch
      if (!localStorage.getItem(KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function save(choice: "notwendig" | "alle" | "auswahl") {
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({
          notwendig: true,
          statistik: choice === "alle" ? true : choice === "auswahl" ? statistik : false,
          marketing: choice === "alle" ? true : choice === "auswahl" ? marketing : false,
          datum: new Date().toISOString(),
        }),
      );
    } catch {
      /* ignore */
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie-Einstellungen"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-navy-900/10 bg-white/95 text-navy-900 shadow-2xl backdrop-blur dark:border-white/10 dark:bg-navy-900/95 dark:text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-bold">Cookie-Einstellungen</p>
            <p className="mt-1 text-xs leading-relaxed text-navy-900/70 dark:text-white/70">
              Wir verwenden Cookies, um Ihnen das bestmögliche Erlebnis zu bieten.
              Technisch notwendige Cookies sichern die Grundfunktionen. Alle
              Berechnungen laufen lokal in Ihrem Browser — eingegebene Werte
              werden nicht gesendet.{" "}
              <Link href="/datenschutzerklaerung" className="underline hover:text-gold-600 dark:hover:text-gold-300">
                Datenschutzerklärung
              </Link>
            </p>
            {settingsOpen && (
              <div className="mt-3 space-y-2 rounded-xl bg-navy-900/5 p-3 text-xs dark:bg-white/5">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked disabled className="accent-gold-500" />
                  <span>
                    <strong>Notwendig</strong> (immer aktiv) — Grundfunktionen, Farbschema, diese Auswahl
                  </span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={statistik}
                    onChange={(e) => setStatistik(e.target.checked)}
                    className="accent-gold-500"
                  />
                  <span>
                    <strong>Statistik</strong> — anonyme Nutzungsstatistiken (derzeit nicht eingesetzt)
                  </span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={marketing}
                    onChange={(e) => setMarketing(e.target.checked)}
                    className="accent-gold-500"
                  />
                  <span>
                    <strong>Marketing</strong> — Werbung und Partnerinhalte (derzeit nicht eingesetzt)
                  </span>
                </label>
              </div>
            )}
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {settingsOpen ? (
              <button
                type="button"
                onClick={() => save("auswahl")}
                className="rounded-full bg-navy-850 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-800"
              >
                Auswahl speichern
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                className="rounded-full border border-navy-900/20 px-5 py-2.5 text-sm font-semibold transition hover:bg-navy-900/5 dark:border-white/25 dark:hover:bg-white/10"
              >
                Einstellungen
              </button>
            )}
            <button
              type="button"
              onClick={() => save("notwendig")}
              className="rounded-full border border-navy-900/20 px-5 py-2.5 text-sm font-semibold transition hover:bg-navy-900/5 dark:border-white/25 dark:hover:bg-white/10"
            >
              Nur notwendige
            </button>
            <button
              type="button"
              onClick={() => save("alle")}
              className="rounded-full bg-navy-850 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-800"
            >
              Alle akzeptieren
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
