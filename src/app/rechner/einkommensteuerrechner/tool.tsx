"use client";
import { useMemo, useState } from "react";
import { einkommensteuer, ersterFehler, fmtEUR, fmtNum, parseZahl, type Rechenjahr } from "@/lib/calc";
import { FehlerBox, inputCls, ResultBox, Rows, ToolBox } from "@/components/GatedCalcShell";

export default function Tool() {
  const [zveStr, setZveStr] = useState("60.000");
  const [splitting, setSplitting] = useState(false);
  const [kist, setKist] = useState<0 | 8 | 9>(0);
  const [jahr, setJahr] = useState<Rechenjahr>(2026);
  const zveP = parseZahl(zveStr, "Zu versteuerndes Einkommen");
  const fehler = ersterFehler(zveP);
  const zve = zveP.wert ?? 0;
  const r = useMemo(() => einkommensteuer(zve, splitting, kist), [zve, splitting, kist]);
  return (
    <ToolBox>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="text-sm font-semibold">Zu versteuerndes Einkommen (€/Jahr)</span>
          <input type="text" inputMode="decimal" value={zveStr} onChange={(e) => setZveStr(e.target.value)} aria-label="Zu versteuerndes Einkommen" className={inputCls} />
          <span className="mt-1 block text-xs text-navy-900/75 dark:text-white/75">Nach allen Abzügen, z. B. 60.000 oder 3.500,50. Nicht das Bruttogehalt.</span></label>
        <label className="block"><span className="text-sm font-semibold">Veranlagung</span>
          <select value={splitting ? "s" : "e"} onChange={(e) => setSplitting(e.target.value === "s")} aria-label="Veranlagung" className={inputCls}>
            <option value="e">Einzelveranlagung (Grundtarif)</option>
            <option value="s">Zusammenveranlagung (Splittingtarif)</option>
          </select></label>
        <label className="block"><span className="text-sm font-semibold">Kirchensteuer</span>
          <select value={kist} onChange={(e) => setKist(Number(e.target.value) as 0 | 8 | 9)} aria-label="Kirchensteuer" className={inputCls}>
            <option value={0}>Keine</option><option value={8}>8 % (BY, BW)</option><option value={9}>9 % (übrige Länder)</option>
          </select></label>
        <label className="block"><span className="text-sm font-semibold">Jahr</span>
          <select value={jahr} onChange={(e) => setJahr(Number(e.target.value) as Rechenjahr)} aria-label="Jahr" className={inputCls}>
            <option value={2026}>2026</option><option value={2027}>2027 (Vorschau, Tarif 2026)</option>
          </select></label>
      </div>
      <div className="mt-6 border-t border-navy-900/10 pt-5 dark:border-white/10" aria-live="polite">
        {fehler ? <FehlerBox fehler={fehler} /> : (<>
        <ResultBox label="Einkommensteuer gesamt" main={`${fmtEUR(r.gesamt)} € / Jahr`} sub={`Durchschnittssatz ${fmtNum(r.durchschnittProzent)} % · Grenzsteuersatz ca. ${fmtNum(r.grenzProzent, 0)} %`} />
        <Rows rows={[
          ["Tarifliche Einkommensteuer (§ 32a EStG)", `${fmtEUR(r.steuer)} €`],
          ["Solidaritätszuschlag", `${fmtEUR(r.soli)} €`],
          ["Kirchensteuer", `${fmtEUR(r.kist)} €`],
          ["Verbleibt nach Steuer", `${fmtEUR(r.nettoNachSteuer)} €`, true],
        ]} />
        </>)}
        <p className="mt-4 text-xs leading-relaxed text-navy-900/75 dark:text-white/75">
          {jahr === 2027 ? "Vorschau: Für 2027 ist der amtliche Tarif noch nicht bekannt gegeben, gerechnet wird mit dem Tarif 2026. " : ""}
          Kinderfreibetrag-Günstigerprüfung und Kirchensteuer-Kappung sind nicht eingerechnet.
          Unverbindliche Berechnung, keine Steuer- oder Rechtsberatung.
        </p>
      </div>
    </ToolBox>
  );
}
