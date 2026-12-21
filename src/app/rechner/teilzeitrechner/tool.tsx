"use client";

import { useMemo, useState } from "react";
import { FehlerBox } from "@/components/GatedCalcShell";
import { ersterFehler, fmtEUR, fmtNum, parseZahl, teilzeit, type Steuerklasse, type TeilzeitBetragResult } from "@/lib/calc";

const KLASSEN: { value: Steuerklasse; label: string }[] = [
  { value: "1", label: "1 – ledig" },
  { value: "2", label: "2 – alleinerziehend" },
  { value: "3", label: "3 – verheiratet, höheres Einkommen" },
  { value: "4", label: "4 – verheiratet, beide ähnlich" },
  { value: "5", label: "5 – verheiratet, niedrigeres Einkommen" },
  { value: "6", label: "6 – Nebenjob / weiteres Arbeitsverhältnis" },
];

const inputCls =
  "mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 text-lg font-semibold outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900";

function artLabel(r: TeilzeitBetragResult, jahr: 2026 | 2027): string {
  if (r.art === "minijob") return `Minijob (Grenze ${jahr === 2027 ? "633" : "603"} €)`;
  if (r.art === "midijob") return "Midijob (Übergangsbereich)";
  return "Normal sozialversicherungspflichtig";
}

export default function TeilzeitTool() {
  const [vollBruttoStr, setVollBruttoStr] = useState("4500");
  const [vollStdStr, setVollStdStr] = useState("40");
  const [teilStdStr, setTeilStdStr] = useState("30");
  const [klasse, setKlasse] = useState<Steuerklasse>("1");
  const [kist, setKist] = useState<0 | 8 | 9>(0);
  const [kinderlos, setKinderlos] = useState(true);
  const [jahr, setJahr] = useState<2026 | 2027>(2026);

  const vollBruttoP = parseZahl(vollBruttoStr, "Vollzeit-Brutto");
  const vollStdP = parseZahl(vollStdStr, "Vollzeitstunden");
  const teilStdP = parseZahl(teilStdStr, "Teilzeitstunden");
  const fehler = ersterFehler(vollBruttoP, vollStdP, teilStdP);
  const vollBrutto = vollBruttoP.wert ?? 0;
  const vollStd = vollStdP.wert ?? 0;
  const teilStd = teilStdP.wert ?? 0;
  const valid = vollBrutto > 0 && vollStd > 0 && teilStd > 0 && teilStd <= vollStd;
  const result = useMemo(
    () =>
      valid
        ? teilzeit({ vollBrutto, vollStunden: vollStd, teilStunden: teilStd, steuerklasse: klasse, kirchensteuer: kist, kinderlos, jahr })
        : null,
    [valid, vollBrutto, vollStd, teilStd, klasse, kist, kinderlos, jahr],
  );

  const spalte = (titel: string, std: number, r: TeilzeitBetragResult) => (
    <div className="rounded-2xl border border-navy-900/10 bg-[#EAF2FA] p-4 dark:border-white/10 dark:bg-white/5">
      <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-gold-600 dark:text-gold-400">
        {titel} · {fmtNum(std, std % 1 === 0 ? 0 : 1)} Std./Woche
      </h3>
      <p className="num mt-2 text-2xl font-extrabold">{fmtEUR(r.netto)} € netto</p>
      <table className="num mt-3 w-full text-sm">
        <tbody>
          <tr><td className="py-1 pr-2">Brutto / Monat</td><td className="py-1 text-right font-semibold">{fmtEUR(r.brutto)} €</td></tr>
          <tr><td className="py-1 pr-2">− Sozialabgaben (Arbeitnehmer)</td><td className="py-1 text-right">− {fmtEUR(r.svArbeitnehmer)} €</td></tr>
          <tr><td className="py-1 pr-2">− Lohnsteuer, Soli, Kirchensteuer</td><td className="py-1 text-right">− {fmtEUR(r.steuer)} €</td></tr>
          <tr className="font-bold"><td className="py-1 pr-2">= Netto / Monat</td><td className="py-1 text-right">{fmtEUR(r.netto)} €</td></tr>
        </tbody>
      </table>
      <p className="mt-2 text-xs font-semibold text-navy-900/75 dark:text-white/75">{artLabel(r, jahr)}</p>
      {r.art === "midijob" && r.beArbeitnehmer !== null && (
        <p className="num mt-1 text-xs text-navy-900/75 dark:text-white/75">
          Beitragspflichtige Einnahme (Ihr Anteil): {fmtEUR(r.beArbeitnehmer)} € statt {fmtEUR(r.brutto)} €
          {r.beGesamt !== null ? ` · gesamt ${fmtEUR(r.beGesamt)} €` : ""} (§ 20 Abs. 2a SGB IV, Faktor F {jahr === 2027 ? "0,6619 Vorschau (BMAS-Bekanntgabe ausstehend)" : "0,6619"}).
        </p>
      )}
      {r.art === "minijob" && (
        <p className="mt-1 text-xs text-navy-900/75 dark:text-white/75">
          Keine normalen Arbeitnehmer-Abzüge: Der Arbeitgeber zahlt Pauschalbeiträge an die
          Minijob-Zentrale. Ein freiwilliger Eigenanteil zur Rentenversicherung und eine
          pauschale Steuer sind hier nicht abgezogen.
        </p>
      )}
    </div>
  );

  return (
    <div className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm sm:p-6 dark:border-white/10 dark:bg-navy-850">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <span className="text-sm font-semibold">Rechenjahr</span>
          <div className="mt-1.5 flex gap-2" role="group" aria-label="Rechenjahr">
            {([2026, 2027] as const).map((j) => (
              <button key={j} type="button" onClick={() => setJahr(j)} aria-pressed={jahr === j}
                className={jahr === j ? "rounded-xl bg-[#1A3D63] px-5 py-2.5 font-bold text-white" : "rounded-xl border border-navy-900/20 px-5 py-2.5 font-semibold dark:border-white/20"}>
                {j}{j === 2027 ? " (Vorschau)" : ""}
              </button>
            ))}
          </div>
          {jahr === 2027 && (
            <p className="mt-2 text-xs text-navy-900/75 dark:text-white/75">
              Vorschau 2027: Minijob-Grenze 633 €, Sozialabgaben-Werte 2027. Lohnsteuer nach
              Übergangsregelung noch nach PAP 2026, Midijob-Faktor F 0,6619 als Vorschau (BMAS-Bekanntgabe ausstehend)
              (amtliche Bekanntgabe durch das BMAS steht noch aus).
            </p>
          )}
        </div>
        <label className="block">
          <span className="text-sm font-semibold">Vollzeit-Brutto (monatlich) in €</span>
          <input type="text" inputMode="decimal" value={vollBruttoStr} onChange={(e) => setVollBruttoStr(e.target.value)} aria-label="Vollzeit-Brutto monatlich in Euro" className={inputCls} />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Steuerklasse</span>
          <select value={klasse} onChange={(e) => setKlasse(e.target.value as Steuerklasse)} aria-label="Steuerklasse" className={inputCls}>
            {KLASSEN.map((k) => (<option key={k.value} value={k.value}>{k.label}</option>))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Vollzeit-Stunden pro Woche</span>
          <input type="text" inputMode="decimal" value={vollStdStr} onChange={(e) => setVollStdStr(e.target.value)} aria-label="Vollzeit-Stunden pro Woche" className={inputCls} />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Teilzeit-Stunden pro Woche</span>
          <input type="text" inputMode="decimal" value={teilStdStr} onChange={(e) => setTeilStdStr(e.target.value)} aria-label="Teilzeit-Stunden pro Woche" className={inputCls} />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Kirchensteuer</span>
          <select value={kist} onChange={(e) => setKist(Number(e.target.value) as 0 | 8 | 9)} aria-label="Kirchensteuer" className={inputCls}>
            <option value={0}>keine Kirchensteuer</option>
            <option value={8}>8 % (z. B. Bayern, Baden-Württemberg)</option>
            <option value={9}>9 % (übrige Bundesländer)</option>
          </select>
        </label>
        <label className="flex items-end gap-2.5 pb-1">
          <input type="checkbox" checked={kinderlos} onChange={(e) => setKinderlos(e.target.checked)} className="h-5 w-5 shrink-0 accent-gold-500" />
          <span className="text-sm font-semibold">Kinderlos und über 23 Jahre alt (Pflege-Zuschlag +{jahr === 2027 ? "0,9" : "0,6"} %)</span>
        </label>
      </div>

      <div className="mt-6 border-t border-navy-900/10 pt-5 dark:border-white/10" aria-live="polite">
        {fehler ? <FehlerBox fehler={fehler} /> : !result ? (
          <FehlerBox fehler="Bitte gültige Werte eingeben: Brutto über 0 € und Teilzeitstunden höchstens so viele wie Vollzeitstunden." />
        ) : (
          <>
            <p className="num text-sm font-semibold">
              Teilzeit-Anteil: {fmtNum(result.anteilProzent, 1)} % der Vollzeit · Differenz: −{fmtEUR(result.differenzBrutto)} € brutto,
              aber nur −{fmtEUR(result.differenzNetto)} € netto pro Monat.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {spalte("Vollzeit", vollStd, result.voll)}
              {spalte("Teilzeit", teilStd, result.teil)}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-navy-900/75 dark:text-white/75">
              Annahmen: gesetzlich versichert, durchschnittlicher Zusatzbeitrag {jahr} (2,9 % — Ihre
              Kasse kann abweichen), keine ELStAM-Freibeträge. Unverbindliche Berechnung, keine
              Steuer- oder Rechtsberatung.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
