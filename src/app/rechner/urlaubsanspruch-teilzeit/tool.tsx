"use client";

import { useMemo, useState } from "react";
import { FehlerBox } from "@/components/GatedCalcShell";
import { ersterFehler, fmtNum, parseZahl, urlaubTeilzeit } from "@/lib/calc";

const inputCls =
  "mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 text-lg font-semibold outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900";

export default function UrlaubTool() {
  const [vollTageStr, setVollTageStr] = useState("5");
  const [teilTageStr, setTeilTageStr] = useState("3");
  const [anspruchStr, setAnspruchStr] = useState("30");
  const [monate, setMonate] = useState(12);

  const vollTageP = parseZahl(vollTageStr, "Arbeitstage Vollzeit");
  const teilTageP = parseZahl(teilTageStr, "Arbeitstage Teilzeit");
  const anspruchP = parseZahl(anspruchStr, "Urlaubstage Vollzeit");
  const fehler = ersterFehler(anspruchP, vollTageP, teilTageP);
  const vollTage = vollTageP.wert ?? 0;
  const teilTage = teilTageP.wert ?? 0;
  const anspruch = anspruchP.wert ?? 0;
  const valid = vollTage >= 1 && vollTage <= 7 && teilTage >= 1 && teilTage <= vollTage && anspruch > 0;
  const result = useMemo(
    () => (valid ? urlaubTeilzeit({ vollTage, teilTage, vollAnspruch: anspruch, monate }) : null),
    [valid, vollTage, teilTage, anspruch, monate],
  );

  return (
    <div className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm sm:p-6 dark:border-white/10 dark:bg-navy-850">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold">Urlaubstage Vollzeit pro Jahr</span>
          <input type="text" inputMode="decimal" value={anspruchStr} onChange={(e) => setAnspruchStr(e.target.value)} aria-label="Urlaubstage Vollzeit pro Jahr" className={inputCls} />
          <span className="mt-1 block text-xs text-navy-900/75 dark:text-white/75">Vertraglicher oder tariflicher Anspruch in Vollzeit, z. B. 30 Tage.</span>
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Volle Monate im Kalenderjahr</span>
          <select value={monate} onChange={(e) => setMonate(Number(e.target.value))} aria-label="Volle Monate im Kalenderjahr" className={inputCls}>
            {[12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((m) => (
              <option key={m} value={m}>{m === 12 ? "12 (ganzes Jahr)" : m}</option>
            ))}
          </select>
          <span className="mt-1 block text-xs text-navy-900/75 dark:text-white/75">Für Teilurlaub nach § 5 BUrlG, z. B. bei Eintritt im Laufe des Jahres.</span>
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Arbeitstage pro Woche (Vollzeit)</span>
          <input type="text" inputMode="decimal" value={vollTageStr} onChange={(e) => setVollTageStr(e.target.value)} aria-label="Arbeitstage pro Woche Vollzeit" className={inputCls} />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Ihre Arbeitstage pro Woche (Teilzeit)</span>
          <input type="text" inputMode="decimal" value={teilTageStr} onChange={(e) => setTeilTageStr(e.target.value)} aria-label="Arbeitstage pro Woche Teilzeit" className={inputCls} />
        </label>
      </div>

      <div className="mt-6 border-t border-navy-900/10 pt-5 dark:border-white/10" aria-live="polite">
        {fehler ? <FehlerBox fehler={fehler} /> : !result ? (
          <FehlerBox fehler="Bitte gültige Werte eingeben: Teilzeittage höchstens so viele wie Vollzeittage (1–7)." />
        ) : (
          <>
            <div className="overflow-hidden rounded-2xl bg-navy-900 px-5 pb-5 pt-6 text-white dark:bg-navy-950">
              <span className="tick-line-light -mx-5 -mt-6 mb-4 block" aria-hidden="true" />
              <h2 className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#A3B8D5]">Ihr Urlaubsanspruch in Teilzeit</h2>
              <p className="num mt-2 text-3xl font-extrabold sm:text-4xl">
                {fmtNum(result.anspruchJahr, result.anspruchJahr % 1 === 0 ? 0 : 2)} Urlaubstage pro Jahr
              </p>
              <p className="num mt-1 text-sm text-[#B3CFE5]">
                = {fmtNum(result.wochen, result.wochen % 1 === 0 ? 0 : 2)} Urlaubswochen — gleich viele Wochen wie in Vollzeit
              </p>
            </div>
            <table className="num mt-4 w-full text-sm">
              <tbody>
                <tr><td className="py-1.5 pr-2">Jahresanspruch Teilzeit (exakt)</td><td className="py-1.5 text-right font-semibold">{fmtNum(result.anspruchJahr, 2)} Tage</td></tr>
                <tr><td className="py-1.5 pr-2">Gesetzlicher Mindesturlaub (§ 3 BUrlG)</td><td className="py-1.5 text-right">{fmtNum(result.gesetzlichMindestens, result.gesetzlichMindestens % 1 === 0 ? 0 : 2)} Tage</td></tr>
                <tr><td className="py-1.5 pr-2">Teilurlaub für {monate} volle Monate (§ 5 BUrlG)</td><td className="py-1.5 text-right">{fmtNum(result.teilurlaubExakt, 2)} Tage</td></tr>
                {monate < 12 && (<tr className="font-bold"><td className="py-1.5 pr-2">Teilurlaub gerundet (§ 5 Abs. 2 BUrlG)</td><td className="py-1.5 text-right">{result.teilurlaubGerundet} Tage</td></tr>)}
              </tbody>
            </table>
            <p className="mt-4 text-xs leading-relaxed text-navy-900/75 dark:text-white/75">
              Der Jahresanspruch wird exakt gezeigt und niemals abgerundet (z. B. 19,20 Tage bleiben 19,20). Die Aufrundung ab einem halben Tag gilt nur für den Teilurlaub nach § 5 Abs. 2 BUrlG. Unverbindliche Berechnung, keine
              Steuer- oder Rechtsberatung.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
