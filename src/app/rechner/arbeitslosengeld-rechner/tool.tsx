"use client";
import { useMemo, useState } from "react";
import { alg1, ersterFehler, fmtEUR, fmtNum, parseZahl, type Rechenjahr, type Steuerklasse } from "@/lib/calc";
import { FehlerBox, inputCls, ResultBox, Rows, ToolBox } from "@/components/GatedCalcShell";

export default function Tool() {
  const [bruttoStr, setBruttoStr] = useState("3.500");
  const [klasse, setKlasse] = useState<Steuerklasse>("1");
  const [mitKind, setMitKind] = useState(false);
  const [jahr, setJahr] = useState<Rechenjahr>(2026);
  const bruttoP = parseZahl(bruttoStr, "Brutto");
  const fehler = ersterFehler(bruttoP);
  const brutto = bruttoP.wert ?? 0;
  const r = useMemo(() => alg1(brutto, klasse, mitKind, jahr), [brutto, klasse, mitKind, jahr]);
  return (
    <ToolBox>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="text-sm font-semibold">Durchschnittliches Brutto (€/Monat)</span>
          <input type="text" inputMode="decimal" value={bruttoStr} onChange={(e) => setBruttoStr(e.target.value)} aria-label="Durchschnittliches Brutto" className={inputCls} />
          <span className="mt-1 block text-xs text-navy-900/75 dark:text-white/75">Beitragspflichtiges Entgelt der letzten 12 Monate, im Schnitt.</span></label>
        <label className="block"><span className="text-sm font-semibold">Steuerklasse (1. Januar)</span>
          <select value={klasse} onChange={(e) => setKlasse(e.target.value as Steuerklasse)} aria-label="Steuerklasse" className={inputCls}>
            {["1", "2", "3", "4", "5", "6"].map((k) => <option key={k} value={k}>Steuerklasse {["I", "II", "III", "IV", "V", "VI"][Number(k) - 1]}</option>)}
          </select></label>
        <label className="block"><span className="text-sm font-semibold">Kind (§ 32 EStG)</span>
          <select value={mitKind ? "j" : "n"} onChange={(e) => setMitKind(e.target.value === "j")} aria-label="Kind" className={inputCls}>
            <option value="n">Nein — Satz 60 %</option><option value="j">Ja, mindestens 1 Kind — Satz 67 %</option>
          </select></label>
        <label className="block"><span className="text-sm font-semibold">Anspruchsjahr</span>
          <select value={jahr} onChange={(e) => setJahr(Number(e.target.value) as Rechenjahr)} aria-label="Anspruchsjahr" className={inputCls}>
            <option value={2026}>2026</option><option value={2027}>2027 (Vorschau)</option>
          </select></label>
      </div>
      <div className="mt-6 border-t border-navy-900/10 pt-5 dark:border-white/10" aria-live="polite">
        {fehler ? <FehlerBox fehler={fehler} /> : (<>
        <ResultBox label="Arbeitslosengeld I" main={`${fmtEUR(r.algMonat)} € / Monat`} sub={`${fmtEUR(r.algTag)} € pro Tag · Leistungssatz ${fmtNum(r.satz * 100, 0)} %`} />
        <Rows rows={[
          ["Bemessungsentgelt pro Tag (Jahr ÷ 365)", `${fmtEUR(r.bemessungTag)} €${r.gedeckelt ? " (BBG-Deckel)" : ""}`],
          ["Sozialversicherungspauschale 20 % (§ 153 SGB III)", `− ${fmtEUR(r.svPauschaleTag)} €/Tag`],
          ["Pauschalierte Lohnsteuer + Soli", `− ${fmtEUR(r.steuerTag)} €/Tag`],
          ["Leistungsentgelt pro Tag", `${fmtEUR(r.leistungsentgeltTag)} €`, true],
          ["Arbeitslosengeld pro Tag (Cent gerundet)", `${fmtEUR(r.algTag)} €`],
          ["Voller Monat (30 Tagessätze, § 154 SGB III)", `${fmtEUR(r.algMonat)} €`, true],
        ]} />
        </>)}
        <p className="mt-4 text-xs leading-relaxed text-navy-900/75 dark:text-white/75">
          Modellrechnung: Die Agentur für Arbeit nutzt die amtliche Lohnsteuertabelle, kleine
          Abweichungen sind möglich. {jahr === 2027 ? "2027 ist eine Vorschau (PAP 2026). " : ""}
          Verbindlich ist der Bescheid der Agentur. Unverbindliche Berechnung, keine Steuer- oder Rechtsberatung.
        </p>
      </div>
    </ToolBox>
  );
}
