"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HILFE_CHIPS, hilfeAntwort, type HilfeAntwort } from "@/lib/hilfeAntworten";

/**
 * Hilfe-Assistent mit KI (Claude Haiku über /api/chat) und sicherem
 * Rückfall auf die regelbasierte Engine (lib/hilfeAntworten.ts).
 * Ist kein API-Schlüssel hinterlegt oder schlägt der Aufruf fehl,
 * antwortet die lokale Engine — der Chat funktioniert immer.
 * Keine Cookies, der Chatverlauf wird nicht gespeichert (nur im
 * Arbeitsspeicher des Browsers).
 */

interface Nachricht {
  von: "bot" | "nutzer";
  text: string;
  links?: HilfeAntwort["links"];
}

const BEGRUESSUNG: Nachricht = {
  von: "bot",
  text: "Hallo! Ich bin der automatische Hilfe-Assistent dieser Website — kein Mensch. Ich helfe Ihnen, den passenden unserer 8 Rechner zu finden. Bitte schreiben Sie keine persönlichen Daten in den Chat. Wobei kann ich helfen?",
};

/** Bekannte Pfade der Website in KI-Antworten als Links darstellen. */
const PFAD_MUSTER =
  /(\/rechner\/[a-z0-9-]+|\/alle-rechner|\/ratgeber|\/kontakt|\/impressum|\/datenschutzerklaerung)/g;
const PFAD_TEST =
  /^(\/rechner\/[a-z0-9-]+|\/alle-rechner|\/ratgeber|\/kontakt|\/impressum|\/datenschutzerklaerung)$/;

function mitLinks(text: string, schliessen: () => void) {
  const teile = text.split(PFAD_MUSTER);
  if (teile.length === 1) return text;
  return teile.map((teil, i) =>
    PFAD_TEST.test(teil) ? (
      <Link
        key={i}
        href={teil}
        onClick={schliessen}
        className="font-bold text-gold-600 underline dark:text-gold-400"
      >
        {teil}
      </Link>
    ) : (
      <span key={i}>{teil}</span>
    ),
  );
}

export default function HilfeChat() {
  const [offen, setOffen] = useState(false);
  const [nachrichten, setNachrichten] = useState<Nachricht[]>([BEGRUESSUNG]);
  const [eingabe, setEingabe] = useState("");
  const [kiAktiv, setKiAktiv] = useState(false);
  const [wartet, setWartet] = useState(false);
  const [hinweisGesehen, setHinweisGesehen] = useState(true);
  const knopfRef = useRef<HTMLButtonElement>(null);
  const eingabeRef = useRef<HTMLInputElement>(null);
  const verlaufRef = useRef<HTMLDivElement>(null);

  // Abstand zur Hinweis-Leiste unten: solange sie sichtbar ist,
  // schwebt der Chat darüber statt sie zu verdecken.
  useEffect(() => {
    const pruefen = () => {
      try {
        setHinweisGesehen(Boolean(localStorage.getItem("rok-consent")));
      } catch {
        setHinweisGesehen(true);
      }
    };
    pruefen();
    window.addEventListener("rok-consent-change", pruefen);
    window.addEventListener("rok-consent-reset", pruefen);
    return () => {
      window.removeEventListener("rok-consent-change", pruefen);
      window.removeEventListener("rok-consent-reset", pruefen);
    };
  }, []);

  useEffect(() => {
    if (offen) eingabeRef.current?.focus();
  }, [offen]);

  useEffect(() => {
    verlaufRef.current?.scrollTo({ top: verlaufRef.current.scrollHeight });
  }, [nachrichten, offen]);

  function schliessen() {
    setOffen(false);
    knopfRef.current?.focus();
  }

  async function senden(frage: string) {
    const text = frage.trim().slice(0, 500);
    if (!text || wartet) return;
    const verlauf = [
      ...nachrichten
        .filter((n) => n !== BEGRUESSUNG)
        .map((n) => ({
          role: n.von === "nutzer" ? "user" : "assistant",
          content: n.text,
        })),
      { role: "user", content: text },
    ].slice(-6);
    setNachrichten((alt) => [...alt, { von: "nutzer", text }]);
    setEingabe("");
    setWartet(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: verlauf }),
      });
      const daten = (await res.json()) as {
        antwort?: string;
        fallback?: boolean;
      };
      if (daten.antwort) {
        setKiAktiv(true);
        setNachrichten((alt) => [...alt, { von: "bot", text: daten.antwort! }]);
        return;
      }
      throw new Error("fallback");
    } catch {
      // Kein Schlüssel, Limit oder Fehler: regelbasierte Antwort.
      const antwort = hilfeAntwort(text);
      setNachrichten((alt) => [
        ...alt,
        { von: "bot", text: antwort.text, links: antwort.links },
      ]);
    } finally {
      setWartet(false);
    }
  }

  const knopfAbstand = hinweisGesehen ? "bottom-5" : "bottom-44 sm:bottom-36";
  const panelAbstand = hinweisGesehen ? "bottom-24" : "bottom-60 sm:bottom-52";

  return (
    <>
      {offen && (
        <div
          role="dialog"
          aria-label="Hilfe-Assistent"
          onKeyDown={(e) => {
            if (e.key === "Escape") schliessen();
          }}
          className={`fixed right-4 left-4 z-40 flex max-h-[70vh] flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-2xl sm:left-auto sm:w-96 dark:border-white/10 dark:bg-navy-850 ${panelAbstand}`}
        >
          <div className="flex items-center justify-between bg-navy-900 px-4 py-3 text-white dark:bg-navy-950">
            <div>
              <p className="text-sm font-bold">Hilfe-Assistent</p>
              <p className="text-xs text-white/75">
                {kiAktiv
                  ? "KI-Assistent — automatische Antworten, keine Beratung"
                  : "Automatische Antworten — kein Mensch, keine Beratung"}
              </p>
            </div>
            <button
              type="button"
              onClick={schliessen}
              aria-label="Hilfe-Assistent schließen"
              className="flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:bg-white/10"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div
            ref={verlaufRef}
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto px-4 py-3"
          >
            {nachrichten.map((n, i) => (
              <div key={i} className={n.von === "nutzer" ? "text-right" : "text-left"}>
                <p
                  className={`inline-block max-w-[90%] rounded-2xl px-3.5 py-2.5 text-left text-sm leading-relaxed ${
                    n.von === "nutzer"
                      ? "bg-navy-850 text-white"
                      : "bg-[#EAF2FA] text-navy-900 dark:bg-white/10 dark:text-white"
                  }`}
                >
                  {n.von === "bot" ? mitLinks(n.text, () => setOffen(false)) : n.text}
                </p>
                {n.links && n.links.length > 0 && (
                  <span className="mt-1.5 flex flex-wrap gap-1.5">
                    {n.links.map((l) => (
                      <Link
                        key={l.href + l.label}
                        href={l.href}
                        onClick={() => setOffen(false)}
                        className="inline-flex min-h-11 items-center rounded-full border border-gold-500/60 px-3 py-1.5 text-xs font-bold text-gold-600 transition hover:bg-gold-500/10 dark:text-gold-400"
                      >
                        {l.label} →
                      </Link>
                    ))}
                  </span>
                )}
              </div>
            ))}
          </div>

          {wartet && (
            <p className="px-4 pb-2 text-sm text-navy-900/60 dark:text-white/60" aria-live="polite">
              Antwort wird erstellt…
            </p>
          )}

          <div className="flex flex-wrap gap-1.5 px-4 pb-2" aria-label="Schnellwahl">
            {HILFE_CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => senden(chip.frage)}
                className="inline-flex min-h-11 items-center rounded-full bg-navy-900/5 px-3 py-1.5 text-xs font-semibold text-navy-900 transition hover:bg-navy-900/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
              >
                {chip.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 border-t border-navy-900/10 px-3 py-2.5 dark:border-white/10">
            <input
              ref={eingabeRef}
              type="text"
              value={eingabe}
              onChange={(e) => setEingabe(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") senden(eingabe);
              }}
              placeholder="Ihre Frage… z. B. Mindestlohn?"
              maxLength={500}
              disabled={wartet}
              aria-label="Ihre Frage an den Hilfe-Assistenten"
              className="min-h-11 w-full rounded-full border border-navy-900/20 bg-white px-4 py-2 text-sm outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900"
            />
            <button
              type="button"
              onClick={() => senden(eingabe)}
              aria-label="Frage senden"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-850 text-white transition hover:bg-navy-800"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <button
        ref={knopfRef}
        type="button"
        onClick={() => (offen ? schliessen() : setOffen(true))}
        aria-expanded={offen}
        aria-label={offen ? "Hilfe-Assistent schließen" : "Hilfe-Assistent öffnen"}
        className={`fixed right-4 z-40 flex min-h-11 items-center gap-2 rounded-full bg-navy-850 py-3 pr-5 pl-4 text-sm font-bold text-white shadow-xl transition hover:bg-navy-800 ${knopfAbstand}`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path
            d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M8.5 11h.01M12 11h.01M15.5 11h.01" strokeLinecap="round" strokeWidth="2.6" />
        </svg>
        Hilfe
      </button>
    </>
  );
}
