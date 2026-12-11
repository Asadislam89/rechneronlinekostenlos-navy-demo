"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  MINDESTLOHN,
  fmtEUR,
  fmtNum,
  gehaltAusStundenlohn,
  parseDE,
  stundenlohn,
} from "@/lib/calc";
import { useSession } from "@/components/Providers";

type Mode = "gehalt" | "lohn";
type Zeitraum = "monat" | "jahr";

const MODES: { value: Mode; label: string }[] = [
  { value: "gehalt", label: "1. Gehalt → Stundenlohn" },
  { value: "lohn", label: "2. Stundenlohn → Gehalt" },
];

function Field({
  label,
  value,
  onChange,
  suffix,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  suffix?: string;
}) {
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
        {suffix && (
          <span className="shrink-0 text-sm font-semibold text-navy-900/60 dark:text-white/60">
            {suffix}
          </span>
        )}
      </span>
    </label>
  );
}

export default function StundenlohnTool() {
  const [mode, setMode] = useState<Mode>("gehalt");
  const [gehaltStr, setGehaltStr] = useState("3.000");
  const [zeitraum, setZeitraum] = useState<Zeitraum>("monat");
  const [stundenStr, setStundenStr] = useState("40");
  const [urlaubStr, setUrlaubStr] = useState("30");
  const [nettoStr, setNettoStr] = useState("");
  const [lohnStr, setLohnStr] = useState("17,31");
  const { bump } = useSession();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    bump();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, gehaltStr, zeitraum, stundenStr, urlaubStr, nettoStr, lohnStr]);

  const out = useMemo(() => {
    const wochenstunden = Math.max(0, parseDE(stundenStr));
    const urlaubstage = Math.max(0, parseDE(urlaubStr));

    if (mode === "gehalt") {
      const eingegeben = parseDE(gehaltStr);
      const monatsbrutto =
        zeitraum === "jahr" ? eingegeben / 12 : eingegeben;
      if (monatsbrutto <= 0 || wochenstunden <= 0) {
        return {
          fehler:
            "Bitte Bruttogehalt und Wochenstunden größer als 0 eingeben.",
          r: null,
          monatsbrutto: 0,
        };
      }
      const nettoMonat = parseDE(nettoStr);
      const r = stundenlohn({
        monatsbrutto,
        wochenstunden,
        urlaubstage,
        nettoMonat: nettoMonat > 0 ? nettoMonat : undefined,
      });
      return {
        fehler: null,
        r,
        monatsbrutto,
        text: `${fmtEUR(r.stundenlohn)} € pro Stunde`,
        steps: `${fmtEUR(monatsbrutto)} € × 3 ÷ 13 ÷ ${fmtNum(wochenstunden, 0)} Std. = ${fmtEUR(r.stundenlohn)} €/Std. (${fmtNum(r.monatsstunden)} Std./Monat)`,
      };
    }

    const lohn = parseDE(lohnStr);
    if (lohn <= 0 || wochenstunden <= 0) {
      return {
        fehler: "Bitte Stundenlohn und Wochenstunden größer als 0 eingeben.",
        r: null,
        monatsbrutto: 0,
      };
    }
    const g = gehaltAusStundenlohn(lohn, wochenstunden);
    const r = stundenlohn({
      monatsbrutto: g.monatsbrutto,
      wochenstunden,
      urlaubstage,
    });
    return {
      fehler: null,
      r,
      monatsbrutto: g.monatsbrutto,
      text: `${fmtEUR(g.monatsbrutto)} € brutto pro Monat`,
      steps: `${fmtEUR(lohn)} €/Std. × ${fmtNum(wochenstunden, 0)} Std. × 13 ÷ 3 = ${fmtEUR(g.monatsbrutto)} €/Monat (${fmtNum(g.monatsstunden)} Std./Monat)`,
    };
  }, [mode, gehaltStr, zeitraum, stundenStr, urlaubStr, nettoStr, lohnStr]);

  const row = (label: string, value: string, strong = false) => (
    <tr className={strong ? "font-bold" : ""}>
      <td className="py-2 pr-2">{label}</td>
      <td className="py-2 text-right">{value}</td>
    </tr>
  );

  const r = out.r;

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
        {mode === "gehalt" ? (
          <>
            <Field
              label="Bruttogehalt"
              value={gehaltStr}
              onChange={setGehaltStr}
              suffix="€"
            />
            <label className="block">
              <span className="text-sm font-semibold">Zeitraum</span>
              <select
                value={zeitraum}
                onChange={(e) => setZeitraum(e.target.value as Zeitraum)}
                aria-label="Zeitraum des Gehalts"
                className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900"
              >
                <option value="monat">pro Monat</option>
                <option value="jahr">pro Jahr</option>
              </select>
            </label>
            <Field
              label="Wochenstunden"
              value={stundenStr}
              onChange={setStundenStr}
              suffix="Std./Woche"
            />
            <Field
              label="Urlaubstage pro Jahr (optional)"
              value={urlaubStr}
              onChange={setUrlaubStr}
              suffix="Tage"
            />
            <Field
              label="Netto-Monatsgehalt (optional)"
              value={nettoStr}
              onChange={setNettoStr}
              suffix="€"
            />
          </>
        ) : (
          <>
            <Field
              label="Stundenlohn (brutto)"
              value={lohnStr}
              onChange={setLohnStr}
              suffix="€/Std."
            />
            <Field
              label="Wochenstunden"
              value={stundenStr}
              onChange={setStundenStr}
              suffix="Std./Woche"
            />
            <Field
              label="Urlaubstage pro Jahr (optional)"
              value={urlaubStr}
              onChange={setUrlaubStr}
              suffix="Tage"
            />
          </>
        )}
      </div>

      <div
        className="mt-6 rounded-2xl bg-navy-900 p-5 text-white dark:bg-navy-950"
        aria-live="polite"
      >
        {out.fehler || !r ? (
          <p className="text-sm font-semibold text-white">{out.fehler}</p>
        ) : (
          <>
            <p className="text-sm text-white/60">Ergebnis</p>
            {/*
              key an den berechneten Werten: React baut diese Zeilen bei jeder
              Änderung neu auf, damit Rechenweg und Ergebnis nie hinter den
              Eingaben zurückbleiben (live beobachteter Anzeigefehler).
            */}
            <p
              key={`text-${out.text}`}
              className="mt-1 text-2xl font-extrabold text-[#b3cfe5] sm:text-3xl"
            >
              {out.text}
            </p>
            <p key={`steps-${out.steps}`} className="mt-2 text-sm text-white/70">
              Rechenweg: {out.steps}
            </p>
          </>
        )}
      </div>

      {r && (
        <div className="mt-6 border-t border-navy-900/10 pt-5 dark:border-white/10">
          <h3 className="text-lg font-bold">Aufschlüsselung</h3>
          <table className="mt-3 w-full text-sm">
            <tbody>
              {row("Stunden im Monat", `${fmtNum(r.monatsstunden)} Std.`)}
              {row("Monatsbrutto", `${fmtEUR(r.monatsbrutto)} €`)}
              {row("Jahresbrutto", `${fmtEUR(r.jahresbrutto)} €`)}
              {r.urlaubsstunden > 0 &&
                row(
                  "Effektiver Stundenlohn",
                  `${fmtEUR(r.effektiv)} €/Std.`,
                  true,
                )}
              {r.urlaubsstunden > 0 &&
                row(
                  "Gearbeitete Stunden pro Jahr",
                  `${fmtNum(r.gearbeiteteStunden, 0)} von ${fmtNum(r.jahresstunden, 0)} Std.`,
                )}
              {r.nettoStundenlohn !== null &&
                row(
                  "Netto-Stundenlohn",
                  `${fmtEUR(r.nettoStundenlohn)} €/Std.`,
                  true,
                )}
              {row(
                `Mindestlohn 2026 (${fmtEUR(MINDESTLOHN.jahr2026)} €)`,
                r.abstand2026 >= 0
                  ? `+${fmtEUR(r.abstand2026)} € darüber`
                  : `${fmtEUR(r.abstand2026)} € darunter`,
              )}
              {row(
                `Mindestlohn 2027 (${fmtEUR(MINDESTLOHN.jahr2027)} €)`,
                r.abstand2027 >= 0
                  ? `+${fmtEUR(r.abstand2027)} € darüber`
                  : `${fmtEUR(r.abstand2027)} € darunter`,
              )}
            </tbody>
          </table>

          <p
            className={`mt-4 text-sm font-semibold ${
              r.abstand2026 < 0
                ? "text-red-600 dark:text-red-400"
                : "text-gold-600 dark:text-gold-400"
            }`}
          >
            {r.abstand2026 < 0
              ? `Achtung: ${fmtEUR(r.stundenlohn)} € liegt unter dem gesetzlichen Mindestlohn 2026 von ${fmtEUR(MINDESTLOHN.jahr2026)} €.`
              : r.abstand2027 < 0
                ? `Über dem Mindestlohn 2026, aber unter dem Mindestlohn 2027 von ${fmtEUR(MINDESTLOHN.jahr2027)} €.`
                : `Über dem gesetzlichen Mindestlohn 2026 und 2027.`}
          </p>

          <p className="mt-2 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            {r.minijob2026
              ? `Minijob-Check: ${fmtEUR(r.monatsbrutto)} € Monatsgehalt liegt innerhalb der Minijob-Grenze 2026 von ${fmtEUR(MINDESTLOHN.minijobGrenze2026, 0)} € — ein Minijob ist möglich.`
              : r.monatsbrutto <= 2000
                ? `Minijob-Check: ${fmtEUR(r.monatsbrutto)} € liegt über der Minijob-Grenze 2026 von ${fmtEUR(MINDESTLOHN.minijobGrenze2026, 0)} €, aber im Übergangsbereich (Midijob) bis 2.000 €.`
                : `Minijob-Check: ${fmtEUR(r.monatsbrutto)} € liegt über der Minijob-Grenze 2026 von ${fmtEUR(MINDESTLOHN.minijobGrenze2026, 0)} € — kein Minijob, sondern eine reguläre sozialversicherungspflichtige Beschäftigung.`}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-navy-900/55 dark:text-white/55">
            Bei Mindestlohn {fmtEUR(MINDESTLOHN.jahr2026)} € entsprechen{" "}
            {fmtEUR(MINDESTLOHN.minijobGrenze2026, 0)} € etwa{" "}
            {fmtNum(r.minijobMaxStunden, 1)} Stunden im Monat (ca. 10
            Std./Woche). Ab 1. Januar 2027 steigt die Minijob-Grenze auf{" "}
            {fmtEUR(MINDESTLOHN.minijobGrenze2027, 0)} €. Effektiver
            Stundenlohn: Annahme 5-Tage-Woche, ein Urlaubstag ={" "}
            {fmtNum(parseDE(stundenStr) / 5, 1)} Stunden.
          </p>
        </div>
      )}
    </div>
  );
}
