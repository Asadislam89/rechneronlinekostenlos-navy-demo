"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { arbeitszeit, ersterFehler, fmtNum, minToHM, mindestpause, parseZahl } from "@/lib/calc";
import { FehlerBox } from "@/components/GatedCalcShell";
import { useSession } from "@/components/Providers";

export default function ArbeitszeitTool() {
  const [start, setStart] = useState("08:00");
  const [ende, setEnde] = useState("16:30");
  const [pauseStr, setPauseStr] = useState("30");
  const [sollStr, setSollStr] = useState("8");
  const { bump } = useSession();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    bump();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start, ende, pauseStr, sollStr]);

  const pauseP = parseZahl(pauseStr, "Pause");
  const sollP = parseZahl(sollStr, "Soll-Arbeitszeit");
  const eingabeFehler = ersterFehler(pauseP, sollP);
  const pause = pauseP.wert ?? 0;
  const soll = sollP.wert ?? 0;
  const result = useMemo(
    () => arbeitszeit(start, ende, pause, soll),
    [start, ende, pause, soll],
  );
  const mindest = mindestpause(result.arbeit / 60);
  const warnungen: string[] = [];
  if (soll > 24) warnungen.push("Die Soll-Arbeitszeit wurde auf höchstens 24 Stunden begrenzt.");
  if (start !== "" && start === ende)
    warnungen.push("Beginn und Ende sind gleich: Das ergibt 0 Stunden. Für eine Schicht über Mitternacht geben Sie das Ende am Folgetag ein (z. B. Beginn 22:00, Ende 06:00).");
  if (!result.fehler && mindest > 0 && Math.max(0, pause) < mindest)
    warnungen.push(`Achtung: Ihre Pause (${fmtNum(Math.max(0, pause), 0)} Min.) ist kürzer als die gesetzliche Mindestpause von ${mindest} Minuten (§ 4 ArbZG).`);

  const row = (label: string, value: string, strong = false) => (
    <tr className={strong ? "font-bold" : ""}>
      <td className="py-2 pr-2">{label}</td>
      <td className="py-2 text-right">{value}</td>
    </tr>
  );

  return (
    <div className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm sm:p-6 dark:border-white/10 dark:bg-navy-850">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold">Arbeitsbeginn</span>
          <input
            type="time"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            aria-label="Arbeitsbeginn"
            className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Arbeitsende</span>
          <input
            type="time"
            value={ende}
            onChange={(e) => setEnde(e.target.value)}
            aria-label="Arbeitsende"
            className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Pause (Minuten)</span>
          <input
            type="text"
            inputMode="decimal"
            value={pauseStr}
            onChange={(e) => setPauseStr(e.target.value)}
            aria-label="Pause in Minuten"
            className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 text-lg font-semibold outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Soll-Arbeitszeit pro Tag (Stunden)</span>
          <input
            type="text"
            inputMode="decimal"
            value={sollStr}
            onChange={(e) => setSollStr(e.target.value)}
            aria-label="Soll-Arbeitszeit pro Tag in Stunden"
            className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 text-lg font-semibold outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900"
          />
        </label>
      </div>

      <div className="mt-6 border-t border-navy-900/10 pt-5 dark:border-white/10" aria-live="polite">
        {eingabeFehler ? <FehlerBox fehler={eingabeFehler} /> : result.fehler ? (
          <FehlerBox fehler={result.fehler} />
        ) : (
          <>
            <h2 className="text-lg font-bold">Ihr Ergebnis</h2>
            <table className="mt-3 w-full text-sm">
              <tbody>
                {row("Anwesenheitszeit", minToHM(result.anwesenheit))}
                {row("− Pause", `− ${fmtNum(Math.max(0, pause), 0)} Min.`)}
                {row("= Arbeitszeit", `${minToHM(result.arbeit)} (${fmtNum(result.arbeitDezimal)} Std.)`, true)}
                {row("Soll-Arbeitszeit", minToHM(result.soll))}
                {row(
                  result.diff >= 0 ? "Überstunden" : "Fehlzeit",
                  `${result.diff >= 0 ? "+" : "−"}${minToHM(Math.abs(result.diff))}`,
                )}
              </tbody>
            </table>
            <p className="mt-3 text-sm font-semibold text-gold-600 dark:text-gold-400">
              {result.diff > 0
                ? `Überstunden: +${minToHM(result.diff)}`
                : result.diff < 0
                  ? `Fehlzeit: −${minToHM(-result.diff)}`
                  : "Genau die Soll-Arbeitszeit erreicht."}
            </p>
            {warnungen.map((w) => (
              <p key={w} className="mt-2 rounded-lg bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-700 dark:text-red-300">
                {w}
              </p>
            ))}
            {mindest > 0 && (
              <p className="mt-2 text-xs leading-relaxed text-navy-900/75 dark:text-white/75">
                Hinweis: Bei {fmtNum(result.arbeit / 60, 1)} Stunden Arbeitszeit beträgt die
                gesetzliche Mindestpause nach § 4 ArbZG {mindest} Minuten.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
