"use client";
import { useMemo, useState } from "react";
import { dreisatz, ersterFehler, fmtNum, parseZahl } from "@/lib/calc";
import { FehlerBox, inputCls, ResultBox, ToolBox } from "@/components/GatedCalcShell";

export default function Tool() {
  const [aStr, setAStr] = useState("5");
  const [bStr, setBStr] = useState("12,50");
  const [cStr, setCStr] = useState("8");
  const [umgekehrt, setUmgekehrt] = useState(false);
  const aP = parseZahl(aStr, "A"), bP = parseZahl(bStr, "B"), cP = parseZahl(cStr, "C");
  const fehler = ersterFehler(aP, bP, cP);
  const a = aP.wert ?? 0, b = bP.wert ?? 0, c = cP.wert ?? 0;
  const x = useMemo(() => dreisatz(a, b, c, umgekehrt), [a, b, c, umgekehrt]);
  return (
    <ToolBox>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="text-sm font-semibold">Art</span>
          <select value={umgekehrt ? "u" : "p"} onChange={(e) => setUmgekehrt(e.target.value === "u")} aria-label="Art" className={inputCls}>
            <option value="p">Proportional (mehr → mehr)</option>
            <option value="u">Umgekehrt proportional (mehr → weniger)</option>
          </select></label>
        <label className="block"><span className="text-sm font-semibold">A (bekannte Menge)</span>
          <input type="text" inputMode="decimal" value={aStr} onChange={(e) => setAStr(e.target.value)} aria-label="A" className={inputCls} /></label>
        <label className="block"><span className="text-sm font-semibold">B (zugehöriger Wert)</span>
          <input type="text" inputMode="decimal" value={bStr} onChange={(e) => setBStr(e.target.value)} aria-label="B" className={inputCls} />
          <span className="mt-1 block text-xs text-navy-900/75 dark:text-white/75">Deutsches Format geht: 12,50 oder 3.500,50.</span></label>
        <label className="block"><span className="text-sm font-semibold">C (neue Menge)</span>
          <input type="text" inputMode="decimal" value={cStr} onChange={(e) => setCStr(e.target.value)} aria-label="C" className={inputCls} /></label>
      </div>
      <div className="mt-6 border-t border-navy-900/10 pt-5 dark:border-white/10" aria-live="polite">
        {fehler ? <FehlerBox fehler={fehler} /> : x === null ? (
          <FehlerBox fehler={`Bitte gültige Werte eingeben: ${umgekehrt ? "C" : "A"} darf nicht 0 sein.`} />
        ) : (
          <>
            <ResultBox label="Ergebnis X" main={fmtNum(x)} sub={umgekehrt ? `X = ${fmtNum(a)} × ${fmtNum(b)} ÷ ${fmtNum(c)}` : `X = ${fmtNum(b)} × ${fmtNum(c)} ÷ ${fmtNum(a)}`} />
            <p className="mt-4 text-xs leading-relaxed text-navy-900/75 dark:text-white/75">
              Einheiten tragen Sie selbst mit: Steht B in Euro, ist auch X in Euro.
              Unverbindliche Berechnung, keine Steuer- oder Rechtsberatung.
            </p>
          </>
        )}
      </div>
    </ToolBox>
  );
}
