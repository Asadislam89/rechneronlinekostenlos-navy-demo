"use client";
import { useMemo, useState } from "react";
import { ersterFehler, fmtEUR, krankengeld, parseZahl, type Rechenjahr } from "@/lib/calc";
import { FehlerBox, inputCls, ResultBox, Rows, ToolBox } from "@/components/GatedCalcShell";

export default function Tool() {
  const [bruttoStr, setBruttoStr] = useState("3.500");
  const [nettoStr, setNettoStr] = useState("2.800");
  const [kinderlos, setKinderlos] = useState(true);
  const [kinder, setKinder] = useState(0);
  const [jahr, setJahr] = useState<Rechenjahr>(2026);
  const bruttoP = parseZahl(bruttoStr, "Brutto"), nettoP = parseZahl(nettoStr, "Netto");
  const fehler = ersterFehler(bruttoP, nettoP);
  const brutto = bruttoP.wert ?? 0, netto = nettoP.wert ?? 0;
  const r = useMemo(() => krankengeld(brutto, netto, kinderlos, kinder, jahr), [brutto, netto, kinderlos, kinder, jahr]);
  return (
    <ToolBox>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="text-sm font-semibold">Brutto (€/Monat)</span>
          <input type="text" inputMode="decimal" value={bruttoStr} onChange={(e) => setBruttoStr(e.target.value)} aria-label="Brutto" className={inputCls} />
          <span className="mt-1 block text-xs text-navy-900/75 dark:text-white/75">Regelmäßiges beitragspflichtiges Entgelt vor der Krankheit.</span></label>
        <label className="block"><span className="text-sm font-semibold">Netto (€/Monat)</span>
          <input type="text" inputMode="decimal" value={nettoStr} onChange={(e) => setNettoStr(e.target.value)} aria-label="Netto" className={inputCls} /></label>
        <label className="block"><span className="text-sm font-semibold">Kinderlos (ab 23 Jahre)</span>
          <select value={kinderlos ? "j" : "n"} onChange={(e) => setKinderlos(e.target.value === "j")} aria-label="Kinderlos" className={inputCls}>
            <option value="j">Ja — PV-Zuschlag</option><option value="n">Nein</option>
          </select></label>
        <label className="block"><span className="text-sm font-semibold">Kinder unter 25</span>
          <select value={kinder} onChange={(e) => setKinder(Number(e.target.value))} aria-label="Kinder" className={inputCls}>
            {[0, 1, 2, 3, 4, 5].map((k) => <option key={k} value={k}>{k}</option>)}
          </select></label>
        <label className="block"><span className="text-sm font-semibold">Jahr</span>
          <select value={jahr} onChange={(e) => setJahr(Number(e.target.value) as Rechenjahr)} aria-label="Jahr" className={inputCls}>
            <option value={2026}>2026</option><option value={2027}>2027 (Vorschau)</option>
          </select></label>
      </div>
      <div className="mt-6 border-t border-navy-900/10 pt-5 dark:border-white/10" aria-live="polite">
        {fehler ? <FehlerBox fehler={fehler} /> : (<>
        <ResultBox label="Krankengeld Auszahlung" main={`${fmtEUR(r.auszahlungMonat)} € / Monat`} sub={`${fmtEUR(r.auszahlungTag)} € pro Kalendertag (30-Tage-Monat)`} />
        <Rows rows={[
          ["Regelentgelt pro Tag (BBG-gedeckelt)", `${fmtEUR(r.regelentgeltTag)} €`],
          [`Brutto-Krankengeld pro Tag (${r.grenze === "70" ? "70 % Regelentgelt" : r.grenze === "90" ? "90 % Netto-Grenze" : "Netto-Grenze"})`, `${fmtEUR(r.bruttoTag)} €`],
          ["Rentenversicherung 9,3 %", `− ${fmtEUR(r.rvTag)} €/Tag`],
          ["Arbeitslosenversicherung 1,3 %", `− ${fmtEUR(r.avTag)} €/Tag`],
          ["Pflegeversicherung", `− ${fmtEUR(r.pvTag)} €/Tag`],
          ["Brutto-Krankengeld pro Monat", `${fmtEUR(r.bruttoMonat)} €`, true],
        ]} />
        </>)}
        <p className="mt-4 text-xs leading-relaxed text-navy-900/75 dark:text-white/75">
          Kein Krankenversicherungsbeitrag auf Krankengeld (§ 224 SGB V). Einmalzahlungen und
          Stundenlohn-Fälle sind nicht eingerechnet. {jahr === 2027 ? "2027: PV-Zuschlag 0,9 % gebilligt, Verkündung ausstehend — Vorschau. " : ""}
          Verbindlich rechnet Ihre Krankenkasse. Unverbindliche Berechnung, keine Steuer- oder Rechtsberatung.
        </p>
      </div>
    </ToolBox>
  );
}
