"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  RENTE_2026,
  fmtEUR,
  fmtNum,
  ersterFehler,
  parseDE,
  parseZahl,
  rentenSchaetzung,
} from "@/lib/calc";
import { useSession } from "@/components/Providers";

function Field({
  label,
  value,
  onChange,
  suffix,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  suffix?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      <span className="mt-1.5 flex items-center gap-2 rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 focus-within:border-gold-500 focus-within:ring-2 focus-within:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900">
        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          className="w-full bg-transparent text-lg font-semibold outline-none"
        />
        {suffix && (
          <span className="shrink-0 text-sm font-semibold text-navy-900/75 dark:text-white/75">
            {suffix}
          </span>
        )}
      </span>
    </label>
  );
}

function alterText(monate: number): string {
  const jahre = Math.floor(monate / 12);
  const rest = monate % 12;
  return rest === 0 ? `${jahre} Jahre` : `${jahre} Jahre und ${rest} Monate`;
}

export default function RentenTool() {
  const [geburtsjahrStr, setGeburtsjahrStr] = useState("1986");
  const [beitragsjahreStr, setBeitragsjahreStr] = useState("15");
  const [bruttoStr, setBruttoStr] = useState("3.500");
  const [wunschalterStr, setWunschalterStr] = useState("67");
  const [epStr, setEpStr] = useState("");
  const [kinderlos, setKinderlos] = useState(false);
  // Laufendes Jahr erst im Browser lesen (Next.js-Prerender-Regel);
  // Server-Startwert 2026 entspricht dem Stand der hinterlegten Werte.
  const heuteJahr = useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear(),
    () => 2026,
  );
  const { bump } = useSession();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    bump();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geburtsjahrStr, beitragsjahreStr, bruttoStr, wunschalterStr, epStr, kinderlos, heuteJahr]);

  const out = useMemo(() => {
    const eingabeFehler = ersterFehler(
      parseZahl(geburtsjahrStr, "Geburtsjahr"),
      parseZahl(beitragsjahreStr, "Beitragsjahre"),
      parseZahl(bruttoStr, "Brutto"),
      parseZahl(wunschalterStr, "Renteneintrittsalter"),
      ...(epStr.trim() ? [parseZahl(epStr, "Entgeltpunkte")] : []),
    );
    if (eingabeFehler) return { fehler: eingabeFehler, r: null };
    const geburtsjahr = Math.round(parseDE(geburtsjahrStr));
    const beitragsjahre = Math.max(0, parseDE(beitragsjahreStr));
    const monatsbrutto = parseDE(bruttoStr);
    const wunschalter = parseDE(wunschalterStr);
    const vorhandeneEP = parseDE(epStr);
    const jahr = heuteJahr;

    if (geburtsjahr < 1940 || geburtsjahr > jahr - 16) {
      return { fehler: "Bitte ein gültiges Geburtsjahr eingeben.", r: null };
    }
    if (monatsbrutto <= 0) {
      return { fehler: "Bitte ein Brutto-Monatseinkommen größer als 0 eingeben.", r: null };
    }
    if (wunschalter < 60 || wunschalter > 75) {
      return { fehler: "Bitte ein gewünschtes Renteneintrittsalter zwischen 60 und 75 Jahren eingeben.", r: null };
    }

    const r = rentenSchaetzung({
      geburtsjahr,
      bisherigeBeitragsjahre: beitragsjahre,
      monatsbrutto,
      wunschalter,
      vorhandeneEP: vorhandeneEP > 0 ? vorhandeneEP : undefined,
      kinderlos,
      heuteJahr,
    });
    return {
      fehler: null,
      r,
      text: `${fmtEUR(r.bruttoWunsch)} € brutto pro Monat (Schätzung)`,
      steps: `${fmtNum(r.epGesamtWunsch)} Entgeltpunkte × Zugangsfaktor ${fmtNum(r.zugangsfaktor, 3)} × Rentenwert ${fmtEUR(RENTE_2026.rentenwert)} € = ${fmtEUR(r.bruttoWunsch)} €`,
    };
  }, [geburtsjahrStr, beitragsjahreStr, bruttoStr, wunschalterStr, epStr, kinderlos, heuteJahr]);

  const row = (label: string, value: string, strong = false) => (
    <tr className={strong ? "font-bold" : ""}>
      <td className="py-2 pr-2">{label}</td>
      <td className="py-2 text-right">{value}</td>
    </tr>
  );

  const r = out.r;

  return (
    <div className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm sm:p-6 dark:border-white/10 dark:bg-navy-850">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Geburtsjahr"
          value={geburtsjahrStr}
          onChange={setGeburtsjahrStr}
        />
        <Field
          label="Bisherige Beitragsjahre"
          value={beitragsjahreStr}
          onChange={setBeitragsjahreStr}
          suffix="Jahre"
        />
        <Field
          label="Durchschnittliches Brutto pro Monat"
          value={bruttoStr}
          onChange={setBruttoStr}
          suffix="€"
        />
        <Field
          label="Gewünschtes Renteneintrittsalter"
          value={wunschalterStr}
          onChange={setWunschalterStr}
          suffix="Jahre"
        />
        <Field
          label="Vorhandene Entgeltpunkte (optional, laut Renteninformation)"
          value={epStr}
          onChange={setEpStr}
          suffix="EP"
        />
        <label className="flex items-end gap-2 pb-2.5">
          <input
            type="checkbox"
            checked={kinderlos}
            onChange={(e) => setKinderlos(e.target.checked)}
            aria-label="Kinderlos (Pflegeversicherung 4,2 % statt 3,6 %)"
            className="h-5 w-5 accent-gold-500"
          />
          <span className="text-sm font-semibold">
            Kinderlos (Pflegeversicherung 4,2 % statt 3,6 %)
          </span>
        </label>
      </div>

      <div
        className="mt-6 rounded-2xl bg-navy-900 p-5 text-white dark:bg-navy-950"
        aria-live="polite"
      >
        {out.fehler || !r ? (
          <p className="text-sm font-semibold text-white">{out.fehler}</p>
        ) : (
          <>
            <p className="text-sm text-white/75">
              Geschätzte Bruttorente mit {fmtNum(parseDE(wunschalterStr), 0)} Jahren
            </p>
            {/*
              key an den berechneten Werten: React baut diese Zeilen bei jeder
              Änderung neu auf, damit Rechenweg und Ergebnis nie hinter den
              Eingaben zurückbleiben (live beobachteter Anzeigefehler).
            */}
            <p
              key={`text-${out.text}`}
              className="mt-1 text-2xl font-extrabold text-[#B3CFE5] sm:text-3xl"
            >
              {out.text}
            </p>
            <p key={`steps-${out.steps}`} className="mt-2 text-sm text-white/70">
              Rechenweg: {out.steps}
            </p>
          </>
        )}
      </div>

      {r && (
        <div className="mt-6 border-t border-navy-900/10 pt-5 dark:border-white/10">
          <h2 className="text-lg font-bold">Aufschlüsselung</h2>
          <table className="mt-3 w-full text-sm">
            <tbody>
              {row("Regelaltersgrenze für Ihr Geburtsjahr", alterText(r.regelaltersgrenzeMonate))}
              {row("Entgeltpunkte pro Beitragsjahr", fmtNum(r.epProJahr, 4))}
              {row("Entgeltpunkte bisher", fmtNum(r.epBisher))}
              {row(
                `Weitere Beitragsjahre bis ${fmtNum(parseDE(wunschalterStr), 0)}`,
                `${fmtNum(r.jahreBisWunsch, 0)} Jahre`,
              )}
              {row("Entgeltpunkte gesamt (Schätzung)", fmtNum(r.epGesamtWunsch), true)}
              {r.monateDifferenz !== 0 &&
                row(
                  r.monateDifferenz < 0
                    ? `Abschlag (${fmtNum(Math.abs(r.monateDifferenz), 0)} Monate früher × 0,3 %)`
                    : `Zuschlag (${fmtNum(r.monateDifferenz, 0)} Monate später × 0,5 %)`,
                  `${r.abschlagProzent >= 0 ? "+" : ""}${fmtNum(r.abschlagProzent, 1)} %`,
                )}
              {row("Bruttorente zum Wunschalter", `${fmtEUR(r.bruttoWunsch)} €`, true)}
              {row(
                "− Krankenversicherung (8,75 % Rentneranteil)",
                `${fmtEUR(r.kvAbzug)} €`,
              )}
              {row(
                `− Pflegeversicherung (${kinderlos ? "4,2" : "3,6"} %)`,
                `${fmtEUR(r.pvAbzug)} €`,
              )}
              {row("Netto-Schätzung (vor Steuern)", `${fmtEUR(r.nettoWunsch)} €`, true)}
              {row(
                `Zum Vergleich: Rente zur Regelaltersgrenze (${alterText(r.regelaltersgrenzeMonate)})`,
                `${fmtEUR(r.bruttoRegel)} € brutto`,
              )}
              {row(
                "Standardrente (45 Entgeltpunkte, 2026)",
                `${fmtEUR(r.standardrente)} € brutto`,
              )}
            </tbody>
          </table>

          {parseDE(wunschalterStr) < 63 && (
            <p className="mt-4 text-sm font-semibold text-red-600 dark:text-red-400">
              Achtung: Vor 63 Jahren ist eine Altersrente in der Regel nicht
              möglich — frühestens mit 63 und mindestens 35
              Versicherungsjahren (mit Abschlag). Der Abschlag ist hier auf
              höchstens 14,4 % gedeckelt.
            </p>
          )}
          {r.ueberBBG && (
            <p className="mt-4 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
              Ihr Jahresbrutto liegt über der Beitragsbemessungsgrenze 2026
              von {fmtEUR(RENTE_2026.bbgJahr, 0)} € — Entgeltpunkte gibt es
              nur bis zu dieser Grenze (höchstens{" "}
              {fmtNum(RENTE_2026.bbgJahr / RENTE_2026.durchschnittsentgelt)}{" "}
              Punkte pro Jahr).
            </p>
          )}
          <p className="mt-2 text-xs leading-relaxed text-navy-900/75 dark:text-white/75">
            Schätzung mit den Werten von heute: Rentenwert{" "}
            {fmtEUR(RENTE_2026.rentenwert)} € (ab 01.07.2026),
            Durchschnittsentgelt {fmtEUR(RENTE_2026.durchschnittsentgelt, 0)}{" "}
            € (vorläufig 2026). Künftige Rentenanpassungen, Lohnänderungen,
            Kindererziehungs- und Pflegezeiten sowie Steuern sind nicht
            eingerechnet. Das Ergebnis ist eine Orientierung, kein amtlicher
            Rentenbescheid — verbindlich ist nur die Auskunft der Deutschen
            Rentenversicherung.
          </p>
        </div>
      )}
    </div>
  );
}
