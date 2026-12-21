"use client";
import { useMemo, useState } from "react";
import { fmtNum, industrieminuten, minutenAusIndustrie, parseDE } from "@/lib/calc";
import { inputCls, ResultBox, Rows, ToolBox } from "@/components/GatedCalcShell";

export default function Tool() {
  const [minStr, setMinStr] = useState("90");
  const [indStr, setIndStr] = useState("150");
  const min = parseDE(minStr), ind = parseDE(indStr);
  const a = useMemo(() => industrieminuten(min), [min]);
  const b = useMemo(() => minutenAusIndustrie(ind), [ind]);
  const hm = (m: number) => `${Math.floor(m / 60)} Std. ${fmtNum(m % 60, 0)} Min.`;
  return (
    <ToolBox>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="text-sm font-semibold">Echte Minuten</span>
          <input type="text" inputMode="decimal" value={minStr} onChange={(e) => setMinStr(e.target.value)} aria-label="Echte Minuten" className={inputCls} />
          <span className="mt-1 block text-xs text-navy-900/75 dark:text-white/75">Zum Beispiel 90 für anderthalb Stunden.</span></label>
        <label className="block"><span className="text-sm font-semibold">Industrieminuten</span>
          <input type="text" inputMode="decimal" value={indStr} onChange={(e) => setIndStr(e.target.value)} aria-label="Industrieminuten" className={inputCls} />
          <span className="mt-1 block text-xs text-navy-900/75 dark:text-white/75">100 Industrieminuten = 1 Stunde, z. B. auf der Stempelkarte.</span></label>
      </div>
      <div className="mt-6 border-t border-navy-900/10 pt-5 dark:border-white/10" aria-live="polite">
        <ResultBox label="Umrechnung" main={`${fmtNum(min, 0)} Min. = ${fmtNum(a.industrie, 0)} Industrieminuten`} sub={`${fmtNum(ind, 0)} Industrieminuten = ${fmtNum(b.minuten, 0)} echte Minuten`} />
        <Rows rows={[
          [`${fmtNum(min, 0)} Minuten in Stunden`, `${hm(min)} = ${fmtNum(a.stundenDezimal)} Std.`],
          [`${fmtNum(ind, 0)} Industrieminuten in Stunden`, `${hm(b.minuten)} = ${fmtNum(b.stundenDezimal)} Std.`, true],
        ]} />
        <p className="mt-4 text-xs leading-relaxed text-navy-900/75 dark:text-white/75">
          Faustregel: Echte Minuten × 1,6667 = Industrieminuten, Industrieminuten × 0,6 = echte Minuten.
          Unverbindliche Berechnung, keine Steuer- oder Rechtsberatung.
        </p>
      </div>
    </ToolBox>
  );
}
