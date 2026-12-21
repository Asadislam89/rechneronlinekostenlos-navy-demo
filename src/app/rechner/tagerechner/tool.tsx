"use client";
import { useMemo, useState } from "react";
import { fmtNum, tageZwischen } from "@/lib/calc";
import { inputCls, ResultBox, Rows, ToolBox } from "@/components/GatedCalcShell";

export default function Tool() {
  const [start, setStart] = useState("2026-01-01");
  const [ende, setEnde] = useState("2026-01-31");
  const r = useMemo(() => tageZwischen(start, ende), [start, ende]);
  return (
    <ToolBox>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="text-sm font-semibold">Startdatum</span>
          <input type="date" value={start} onChange={(e) => setStart(e.target.value)} aria-label="Startdatum" className={inputCls} /></label>
        <label className="block"><span className="text-sm font-semibold">Enddatum</span>
          <input type="date" value={ende} onChange={(e) => setEnde(e.target.value)} aria-label="Enddatum" className={inputCls} /></label>
      </div>
      <div className="mt-6 border-t border-navy-900/10 pt-5 dark:border-white/10" aria-live="polite">
        {!r ? (
          <p className="text-sm text-navy-900/70 dark:text-white/70">Bitte zwei gültige Daten wählen.</p>
        ) : (
          <>
            <ResultBox label="Tage dazwischen" main={`${fmtNum(Math.abs(r.differenz), 0)} Tage`} sub={r.differenz < 0 ? "Enddatum liegt vor dem Startdatum" : `${r.wochen} Wochen und ${r.restTage} Tage`} />
            <Rows rows={[
              ["Differenz (Enddatum − Startdatum)", `${fmtNum(r.differenz, 0)} Tage`],
              ["Inklusiv (beide Tage mitgezählt)", `${fmtNum(r.inklusiv, 0)} Tage`],
              ["Werktage Mo–Fr (inklusiv, ohne Feiertage)", `${fmtNum(r.werktage, 0)} Tage`, true],
            ]} />
            <p className="mt-4 text-xs leading-relaxed text-navy-900/75 dark:text-white/75">
              Feiertage sind nicht abgezogen, sie unterscheiden sich je Bundesland.
              Unverbindliche Berechnung, keine Steuer- oder Rechtsberatung.
            </p>
          </>
        )}
      </div>
    </ToolBox>
  );
}
