"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { fmtEUR, grundwert, parseDE, prozentsatz, prozentwert, rabattPreis } from "@/lib/calc";
import { useSession } from "@/components/Providers";

type Mode = "wert" | "satz" | "grund" | "rabatt";

const MODES: { value: Mode; label: string }[] = [
  { value: "wert", label: "1. Prozentwert berechnen" },
  { value: "satz", label: "2. Prozentsatz berechnen" },
  { value: "grund", label: "3. Grundwert berechnen" },
  { value: "rabatt", label: "4. Rabatt / Aufschlag berechnen" },
];

function Field({ label, value, onChange, suffix }: { label: string; value: string; onChange: (v: string) => void; suffix?: string }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      <span className="mt-1.5 flex items-center gap-2 rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 focus-within:border-gold-500 focus-within:ring-2 focus-within:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900">
        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          className="w-full bg-transparent text-lg font-semibold outline-none"
        />
        {suffix && <span className="text-sm font-semibold text-navy-900/60 dark:text-white/60">{suffix}</span>}
      </span>
    </label>
  );
}

export default function ProzentTool() {
  const [mode, setMode] = useState<Mode>("wert");
  const [p, setP] = useState("20");
  const [g, setG] = useState("250");
  const [w, setW] = useState("50");
  const [preis, setPreis] = useState("80");
  const [rabatt, setRabatt] = useState("25");
  const [art, setArt] = useState<"minus" | "plus">("minus");
  const { bump } = useSession();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    bump();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, p, g, w, preis, rabatt, art]);

  const out = useMemo(() => {
    if (mode === "wert") {
      const pv = parseDE(p);
      const gv = parseDE(g);
      return {
        text: `${fmtEUR(pv, 0)} % von ${fmtEUR(gv)} € = ${fmtEUR(prozentwert(pv, gv))} €`,
        steps: `W = G × p / 100 = ${fmtEUR(gv)} × ${fmtEUR(pv, 0)} / 100 = ${fmtEUR(prozentwert(pv, gv))} €`,
      };
    }
    if (mode === "satz") {
      const wv = parseDE(w);
      const gv = parseDE(g);
      return {
        text: gv === 0 ? "Bitte Grundwert größer als 0 eingeben." : `${fmtEUR(wv)} € von ${fmtEUR(gv)} € = ${fmtEUR(prozentsatz(wv, gv))} %`,
        steps: `p = W / G × 100 = ${fmtEUR(wv)} / ${fmtEUR(gv)} × 100 = ${fmtEUR(prozentsatz(wv, gv))} %`,
      };
    }
    if (mode === "grund") {
      const wv = parseDE(w);
      const pv = parseDE(p);
      return {
        text: pv === 0 ? "Bitte Prozentsatz größer als 0 eingeben." : `Grundwert = ${fmtEUR(grundwert(wv, pv))} €`,
        steps: `G = W × 100 / p = ${fmtEUR(wv)} × 100 / ${fmtEUR(pv, 0)} = ${fmtEUR(grundwert(wv, pv))} €`,
      };
    }
    const pr = parseDE(preis);
    const r = parseDE(rabatt);
    const neu = rabattPreis(pr, r, art);
    return {
      text: `Neuer Preis: ${fmtEUR(neu)} € (Differenz: ${fmtEUR(Math.abs(neu - pr))} €)`,
      steps:
        art === "minus"
          ? `Neuer Preis = ${fmtEUR(pr)} × (1 − ${fmtEUR(r, 0)} / 100) = ${fmtEUR(neu)} €`
          : `Neuer Preis = ${fmtEUR(pr)} × (1 + ${fmtEUR(r, 0)} / 100) = ${fmtEUR(neu)} €`,
    };
  }, [mode, p, g, w, preis, rabatt, art]);

  return (
    <div className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm sm:p-6 dark:border-white/10 dark:bg-navy-850">
      <label className="block">
        <span className="text-sm font-semibold">Was möchten Sie berechnen?</span>
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value as Mode)}
          aria-label="Berechnungsart"
          className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900"
        >
          {MODES.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </label>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {mode === "wert" && (
          <>
            <Field label="Prozentsatz (p)" value={p} onChange={setP} suffix="%" />
            <Field label="Grundwert (G)" value={g} onChange={setG} suffix="€" />
          </>
        )}
        {mode === "satz" && (
          <>
            <Field label="Prozentwert (W)" value={w} onChange={setW} suffix="€" />
            <Field label="Grundwert (G)" value={g} onChange={setG} suffix="€" />
          </>
        )}
        {mode === "grund" && (
          <>
            <Field label="Prozentwert (W)" value={w} onChange={setW} suffix="€" />
            <Field label="Prozentsatz (p)" value={p} onChange={setP} suffix="%" />
          </>
        )}
        {mode === "rabatt" && (
          <>
            <Field label="Preis" value={preis} onChange={setPreis} suffix="€" />
            <Field label="Rabatt / Aufschlag" value={rabatt} onChange={setRabatt} suffix="%" />
            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold">Art</span>
              <select
                value={art}
                onChange={(e) => setArt(e.target.value as "minus" | "plus")}
                aria-label="Rabatt oder Aufschlag"
                className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900"
              >
                <option value="minus">Rabatt (Preis senken)</option>
                <option value="plus">Aufschlag (Preis erhöhen)</option>
              </select>
            </label>
          </>
        )}
      </div>

      <div className="mt-6 rounded-2xl bg-navy-900 p-5 text-white dark:bg-navy-950" aria-live="polite">
        <p className="text-sm text-white/60">Ergebnis</p>
        {/*
          key an den berechneten Werten: React baut diese Zeilen bei jeder
          Änderung neu auf, damit Rechenweg und Ergebnis nie hinter den
          Eingaben zurückbleiben (live beobachteter Anzeigefehler).
        */}
        <p key={`text-${out.text}`} className="mt-1 text-2xl font-extrabold text-[#b3cfe5] sm:text-3xl">{out.text}</p>
        <p key={`steps-${out.steps}`} className="mt-2 text-sm text-white/70">Rechenweg: {out.steps}</p>
      </div>
    </div>
  );
}
