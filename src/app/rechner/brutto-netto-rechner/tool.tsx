"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { bruttoNetto, ersterFehler, fmtEUR, parseZahl, type Steuerklasse } from "@/lib/calc";
import { FehlerBox } from "@/components/GatedCalcShell";
import { useSession } from "@/components/Providers";

const KLASSEN: { value: Steuerklasse; label: string }[] = [
  { value: "1", label: "1 – ledig" },
  { value: "2", label: "2 – alleinerziehend" },
  { value: "3", label: "3 – verheiratet, höheres Einkommen" },
  { value: "4", label: "4 – verheiratet, beide ähnlich" },
  { value: "5", label: "5 – verheiratet, niedrigeres Einkommen" },
  { value: "6", label: "6 – Nebenjob / weiteres Arbeitsverhältnis" },
];

export default function BruttoNettoTool() {
  const [bruttoStr, setBruttoStr] = useState("3500");
  const [klasse, setKlasse] = useState<Steuerklasse>("1");
  const [kist, setKist] = useState<0 | 8 | 9>(0);
  const [kinderlos, setKinderlos] = useState(false);
  const [kinder, setKinder] = useState(0);
  const [sachsen, setSachsen] = useState(false);
  const [jahr, setJahr] = useState<2026 | 2027>(2026);
  const [kopiert, setKopiert] = useState("");
  const { bump } = useSession();
  const first = useRef(true);

  const bruttoP = parseZahl(bruttoStr, "Bruttogehalt");
  const fehler = ersterFehler(bruttoP);
  const brutto = bruttoP.wert ?? 0;
  const result = useMemo(
    () =>
      brutto > 0
        ? bruttoNetto({ brutto, steuerklasse: klasse, kirchensteuer: kist, kinderlos, kinder, sachsen, jahr })
        : null,
    [brutto, klasse, kist, kinderlos, kinder, sachsen, jahr],
  );

  // Sitzungszähler: bei jeder Änderung durch den Nutzer +1 (nicht beim Laden)
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    bump();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bruttoStr, klasse, kist, kinderlos, kinder, sachsen]);

  const row = (label: string, value: string, strong = false) => (
    <tr className={strong ? "font-bold" : ""}>
      <td className="py-2 pr-2">{label}</td>
      <td className="py-2 text-right">{value}</td>
    </tr>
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
              Vorschau 2027: Sozialabgaben mit den Werten 2027 (BBG 8.850 € / 6.375 €,
              Pflege kinderlos 4,5 % — Bundesrat gebilligt, Verkündung ausstehend).
              Lohnsteuer nach Übergangsregelung noch nach PAP 2026.
            </p>
          )}
        </div>
        <label className="block">
          <span className="text-sm font-semibold">Bruttogehalt (monatlich) in €</span>
          <input
            type="text"
            inputMode="decimal"
            value={bruttoStr}
            onChange={(e) => setBruttoStr(e.target.value)}
            aria-label="Bruttogehalt monatlich in Euro"
            className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 text-lg font-semibold outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Steuerklasse</span>
          <select
            value={klasse}
            onChange={(e) => setKlasse(e.target.value as Steuerklasse)}
            aria-label="Steuerklasse"
            className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900"
          >
            {KLASSEN.map((k) => (
              <option key={k.value} value={k.value}>
                {k.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Kirchensteuer</span>
          <select
            value={kist}
            onChange={(e) => setKist(Number(e.target.value) as 0 | 8 | 9)}
            aria-label="Kirchensteuer"
            className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900"
          >
            <option value={0}>keine Kirchensteuer</option>
            <option value={8}>8 % (z. B. Bayern, Baden-Württemberg)</option>
            <option value={9}>9 % (übrige Bundesländer)</option>
          </select>
        </label>
        <label className="flex items-end gap-2.5 pb-1">
          <input
            type="checkbox"
            checked={kinderlos}
            onChange={(e) => setKinderlos(e.target.checked)}
            className="h-5 w-5 shrink-0 accent-gold-500"
          />
          <span className="text-sm font-semibold">
            Kinderlos und über 23 Jahre alt (Pflegeversicherungs-Zuschlag +{jahr === 2027 ? "0,9" : "0,6"} %)
          </span>
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Kinderzahl</span>
          <select
            value={kinder}
            onChange={(e) => setKinder(Number(e.target.value))}
            aria-label="Kinderzahl"
            className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900"
          >
            {[0, 1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n === 6 ? "6 oder mehr" : n}
              </option>
            ))}
          </select>
          <span className="mt-1 block text-xs text-navy-900/75 dark:text-white/75">
            Ab dem 2. Kind sinkt der Pflegebeitrag um 0,25 Prozentpunkte je
            Kind (max. 1,0). Der Kinderfreibetrag wirkt nur auf
            Solidaritätszuschlag und Kirchensteuer, nicht auf die Lohnsteuer.
          </span>
        </label>
        <label className="flex items-end gap-2.5 pb-1">
          <input
            type="checkbox"
            checked={sachsen}
            onChange={(e) => setSachsen(e.target.checked)}
            className="h-5 w-5 shrink-0 accent-gold-500"
          />
          <span className="text-sm font-semibold">
            Arbeitsort Sachsen (Pflegeversicherung Arbeitnehmeranteil 2,30 %
            statt 1,80 %)
          </span>
        </label>
      </div>

      <div className="mt-6 border-t border-navy-900/10 pt-5 dark:border-white/10" aria-live="polite">
        {fehler ? <FehlerBox fehler={fehler} /> : !result ? (
          <FehlerBox fehler="Bitte geben Sie ein Bruttogehalt über 0 € ein." />
        ) : (
          <>
            <div className="overflow-hidden rounded-2xl bg-navy-900 px-5 pb-5 pt-6 text-white dark:bg-navy-950">
              <span className="tick-line-light -mx-5 -mt-6 mb-4 block" aria-hidden="true" />
              <h2 className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#A3B8D5]">Ihr Ergebnis (monatlich)</h2>
            {/*
              key an den angezeigten Werten: React baut diese Zeilen bei jeder
              Änderung neu auf, damit der angezeigte Wert nie hinter den
              Eingaben zurückbleibt (live beobachteter Anzeigefehler).
            */}
            <p
              key={`netto-${result.netto}-${result.nettoJahr}-${result.abgabenProzent}`}
              className="num mt-2 text-3xl font-extrabold text-white sm:text-4xl"
            >
              Nettogehalt: {fmtEUR(result.netto)} €
            </p>
            <p
              key={`jahr-${result.nettoJahr}`}
              className="num mt-1 text-sm text-[#B3CFE5]"
            >
              = {fmtEUR(result.nettoJahr)} € pro Jahr · Abgaben {fmtEUR(result.abgabenProzent, 1)} %
            </p>
            </div>
            <table className="num mt-4 w-full text-sm">
              <tbody>
                {row("Bruttogehalt", `${fmtEUR(result.brutto)} €`)}
                {row("− Lohnsteuer", `− ${fmtEUR(result.steuerMonat)} €`)}
                {row("− Solidaritätszuschlag", `− ${fmtEUR(result.soliMonat)} €`)}
                {row("− Kirchensteuer", `− ${fmtEUR(result.kistMonat)} €`)}
                {row("− Rentenversicherung (9,30 %)", `− ${fmtEUR(result.rv)} €`)}
                {row("− Arbeitslosenversicherung (1,30 %)", `− ${fmtEUR(result.av)} €`)}
                {row("− Krankenversicherung (8,75 %)", `− ${fmtEUR(result.kv)} €`)}
                {row(
                  `− Pflegeversicherung (${fmtEUR(result.pvSatzAN * 100)} % Arbeitnehmeranteil)`,
                  `− ${fmtEUR(result.pv)} €`,
                )}
                {row("= Nettogehalt", `${fmtEUR(result.netto)} €`, true)}
              </tbody>
            </table>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-11 rounded-full bg-navy-850 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-800"
              >
                Ergebnis drucken
              </button>
              <button
                type="button"
                onClick={async () => {
                  const text = `Brutto-Netto-Rechner 2026: ${fmtEUR(result.brutto)} € brutto (Steuerklasse ${klasse}) = ${fmtEUR(result.netto)} € netto pro Monat.`;
                  try {
                    await navigator.clipboard.writeText(text);
                    setKopiert("Ergebnis kopiert.");
                  } catch {
                    setKopiert("Kopieren nicht möglich — bitte Ergebnis manuell übernehmen.");
                  }
                }}
                className="min-h-11 rounded-full border border-navy-850 px-5 py-2.5 text-sm font-bold text-navy-850 transition hover:bg-navy-850/5 dark:border-gold-400 dark:text-gold-400"
              >
                Ergebnis kopieren
              </button>
              <button
                type="button"
                onClick={async () => {
                  const url = window.location.href;
                  try {
                    if (navigator.share) {
                      await navigator.share({ title: "Brutto-Netto-Rechner 2026", url });
                    } else {
                      await navigator.clipboard.writeText(url);
                      setKopiert("Link kopiert.");
                    }
                  } catch {
                    /* Teilen abgebrochen — keine Meldung nötig */
                  }
                }}
                className="min-h-11 rounded-full border border-navy-850 px-5 py-2.5 text-sm font-bold text-navy-850 transition hover:bg-navy-850/5 dark:border-gold-400 dark:text-gold-400"
              >
                Link teilen
              </button>
              {kopiert && (
                <span className="flex min-h-11 items-center text-sm font-semibold text-gold-600 dark:text-gold-400" aria-live="polite">
                  {kopiert}
                </span>
              )}
            </div>
            <div className="mt-4 rounded-xl bg-navy-900/5 p-4 text-sm dark:bg-white/5">
              <h4 className="font-bold">So wird die Lohnsteuer berechnet (amtlicher Programmablaufplan 2026)</h4>
              <table className="mt-2 w-full">
                <tbody>
                  {row("Jahresbrutto", `${fmtEUR(result.brutto * 12)} €`)}
                  {row("− Vorsorgepauschale (Rentenversicherung)", `− ${fmtEUR(result.vorsorgeRV)} €`)}
                  {row("− Vorsorgepauschale (Kranken-/Pflegeversicherung)", `− ${fmtEUR(result.vorsorgeKVPV)} €`)}
                  {result.vorsorgeAVWirksam &&
                    row("Vorsorgepauschale inkl. Arbeitslosenversicherung (Günstigerprüfung)", `${fmtEUR(result.vorsorgepauschaleJahr)} € gesamt`)}
                  {row("= Zu versteuerndes Einkommen", `${fmtEUR(result.zve)} €/Jahr`, true)}
                  {row("Jahreslohnsteuer", `${fmtEUR(result.steuerJahr)} €`)}
                  {result.kinderfreibetragJahr > 0 &&
                    row("Kinderfreibetrag (nur Soli/Kirchensteuer)", `${fmtEUR(result.kinderfreibetragJahr)} €/Jahr`)}
                </tbody>
              </table>
            </div>
            <p
              key={`hinweis-${klasse}-${kinderlos}-${kinder}-${sachsen}-${result.zve}`}
              className="mt-4 text-xs leading-relaxed text-navy-900/75 dark:text-white/75"
            >
              Berechnung nach dem amtlichen Programmablaufplan (PAP) 2026 des
              BMF inkl. Vorsorgepauschale (Steuerklasse {klasse}
              {kinderlos && kinder === 0 ? ", kinderlos über 23" : ""}
              {kinder > 0 ? `, ${kinder} Kind${kinder > 1 ? "er" : ""}` : ""}
              {sachsen ? ", Sachsen" : ""}). Annahmen: gesetzlich versichert,
              {jahr === 2027
                ? "durchschnittlicher Zusatzbeitrag 2027 (2,9 %, BMG — Ihre Kasse kann abweichen)"
                : "durchschnittlicher Zusatzbeitrag 2026 (2,9 % — Ihre Kasse kann abweichen)"}, keine ELStAM-Freibeträge, keine
              Kirchensteuer-Kappung. Keine Lohnabrechnung, keine
              Steuerberatung.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
