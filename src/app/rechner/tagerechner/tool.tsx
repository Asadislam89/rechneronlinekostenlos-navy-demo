"use client";
import { useMemo, useState } from "react";
import { alterAm, datumPlusMinus, ersterFehler, fmtNum, parseZahl, tageZwischen } from "@/lib/calc";
import { FehlerBox, inputCls, ResultBox, Rows, ToolBox } from "@/components/GatedCalcShell";

type Modus = "differenz" | "plusminus" | "alter";
function datumDE(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
}

export default function Tool() {
  const [modus, setModus] = useState<Modus>("differenz");
  const [start, setStart] = useState("2026-01-01");
  const [ende, setEnde] = useState("2026-01-31");
  const [basis, setBasis] = useState("2026-12-21");
  const [tageStr, setTageStr] = useState("30");
  const [richtung, setRichtung] = useState<1 | -1>(1);
  const [geburt, setGeburt] = useState("1990-03-15");
  const [stichtag, setStichtag] = useState("2026-12-21");
  const tagePruefung = parseZahl(tageStr, "Tage");
  const fehler = modus === "plusminus" ? ersterFehler(tagePruefung) : null;
  const r = useMemo(() => tageZwischen(start, ende), [start, ende]);
  const ziel = useMemo(
    () => (tagePruefung.wert === null ? null : datumPlusMinus(basis, tagePruefung.wert, richtung)),
    [basis, tagePruefung.wert, richtung],
  );
  const alter = useMemo(() => alterAm(geburt, stichtag), [geburt, stichtag]);
  return (
    <ToolBox>
      <label className="block"><span className="text-sm font-semibold">Modus</span>
        <select value={modus} onChange={(e) => setModus(e.target.value as Modus)} aria-label="Modus" className={inputCls}>
          <option value="differenz">Tage zwischen zwei Daten</option>
          <option value="plusminus">Datum plus/minus Tage</option>
          <option value="alter">Alter berechnen</option>
        </select></label>
      {modus === "differenz" && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block"><span className="text-sm font-semibold">Startdatum</span>
            <input type="date" value={start} onChange={(e) => setStart(e.target.value)} aria-label="Startdatum" className={inputCls} /></label>
          <label className="block"><span className="text-sm font-semibold">Enddatum</span>
            <input type="date" value={ende} onChange={(e) => setEnde(e.target.value)} aria-label="Enddatum" className={inputCls} /></label>
        </div>
      )}
      {modus === "plusminus" && (
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <label className="block"><span className="text-sm font-semibold">Ausgangsdatum</span>
            <input type="date" value={basis} onChange={(e) => setBasis(e.target.value)} aria-label="Ausgangsdatum" className={inputCls} /></label>
          <label className="block"><span className="text-sm font-semibold">Plus oder minus</span>
            <select value={richtung} onChange={(e) => setRichtung(Number(e.target.value) as 1 | -1)} aria-label="Plus oder minus" className={inputCls}>
              <option value={1}>Plus (später)</option>
              <option value={-1}>Minus (früher)</option>
            </select></label>
          <label className="block"><span className="text-sm font-semibold">Tage</span>
            <input type="text" inputMode="decimal" value={tageStr} onChange={(e) => setTageStr(e.target.value)} aria-label="Tage" className={inputCls} /></label>
        </div>
      )}
      {modus === "alter" && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block"><span className="text-sm font-semibold">Geburtsdatum</span>
            <input type="date" value={geburt} onChange={(e) => setGeburt(e.target.value)} aria-label="Geburtsdatum" className={inputCls} /></label>
          <label className="block"><span className="text-sm font-semibold">Stichtag</span>
            <input type="date" value={stichtag} onChange={(e) => setStichtag(e.target.value)} aria-label="Stichtag" className={inputCls} /></label>
        </div>
      )}
      <div className="mt-6 border-t border-navy-900/10 pt-5 dark:border-white/10" aria-live="polite">
        {fehler ? <FehlerBox fehler={fehler} /> : modus === "differenz" ? (
          !r ? <FehlerBox fehler="Bitte zwei gültige Daten wählen." /> : (
            <>
              <ResultBox label="Tage dazwischen" main={`${fmtNum(Math.abs(r.differenz), 0)} Tage`} sub={r.differenz < 0 ? "Enddatum liegt vor dem Startdatum" : `${r.wochen} Wochen und ${r.restTage} Tage`} />
              <Rows rows={[
                ["Differenz (Enddatum − Startdatum)", `${fmtNum(r.differenz, 0)} Tage`],
                ["Inklusiv (beide Tage mitgezählt)", `${fmtNum(r.inklusiv, 0)} Tage`],
                ["Werktage Mo–Fr (inklusiv, ohne Feiertage)", `${fmtNum(r.werktage, 0)} Tage`, true],
              ]} />
            </>
          )
        ) : modus === "plusminus" ? (
          !ziel ? <FehlerBox fehler="Bitte ein gültiges Ausgangsdatum wählen." /> : (
            <>
              <ResultBox label="Zieldatum" main={datumDE(ziel)} sub={`${datumDE(basis)} ${richtung === 1 ? "plus" : "minus"} ${fmtNum(tagePruefung.wert ?? 0, 0)} Tage`} />
              <Rows rows={[
                ["Ausgangsdatum", datumDE(basis)],
                [richtung === 1 ? "Plus Tage" : "Minus Tage", `${fmtNum(tagePruefung.wert ?? 0, 0)} Tage`],
                ["Zieldatum", datumDE(ziel), true],
              ]} />
            </>
          )
        ) : (
          !alter ? <FehlerBox fehler="Bitte gültige Daten wählen: Der Stichtag darf nicht vor dem Geburtsdatum liegen." /> : (
            <>
              <ResultBox label="Alter am Stichtag" main={`${alter.jahre} Jahre, ${alter.monate} Monate, ${alter.tage} Tage`} sub={`Geboren ${datumDE(geburt)} · Stichtag ${datumDE(stichtag)}`} />
              <Rows rows={[
                ["Alter in Jahren", `${alter.jahre} Jahre`],
                ["Plus Monate und Tage", `${alter.monate} Monate, ${alter.tage} Tage`],
                ["Gesamt in Tagen", `${fmtNum(alter.gesamtTage, 0)} Tage`, true],
              ]} />
            </>
          )
        )}
        <p className="mt-4 text-xs leading-relaxed text-navy-900/75 dark:text-white/75">
          Feiertage sind nicht abgezogen, sie unterscheiden sich je Bundesland.
          Unverbindliche Berechnung, keine Steuer- oder Rechtsberatung.
        </p>
      </div>
    </ToolBox>
  );
}
