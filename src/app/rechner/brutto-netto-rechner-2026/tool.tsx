"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { bruttoNetto, fmtEUR, parseDE, type Steuerklasse } from "@/lib/calc";
import { useSession } from "@/components/Providers";

const KLASSEN: { value: Steuerklasse; label: string }[] = [
  { value: "1", label: "1 – ledig" },
  { value: "2", label: "2 – alleinerziehend" },
  { value: "3", label: "3 – verheiratet, höheres Einkommen" },
  { value: "4", label: "4 – verheiratet, beide ähnlich" },
  { value: "5", label: "5 – verheiratet, niedrigeres Einkommen" },
  { value: "6", label: "6 – Nebenjob / weitere Lohnsteuerkarte" },
];

export default function BruttoNettoTool() {
  const [bruttoStr, setBruttoStr] = useState("3500");
  const [klasse, setKlasse] = useState<Steuerklasse>("1");
  const [kist, setKist] = useState<0 | 8 | 9>(0);
  const [kinderlos, setKinderlos] = useState(false);
  const { bump } = useSession();
  const first = useRef(true);

  const brutto = parseDE(bruttoStr);
  const result = useMemo(
    () => (brutto > 0 ? bruttoNetto({ brutto, steuerklasse: klasse, kirchensteuer: kist, kinderlos }) : null),
    [brutto, klasse, kist, kinderlos],
  );

  // Sitzungszähler: bei jeder Änderung durch den Nutzer +1 (nicht beim Laden)
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    bump();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bruttoStr, klasse, kist, kinderlos]);

  const row = (label: string, value: string, strong = false) => (
    <tr className={strong ? "font-bold" : ""}>
      <td className="py-2 pr-2">{label}</td>
      <td className="py-2 text-right">{value}</td>
    </tr>
  );

  return (
    <div className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm sm:p-6 dark:border-white/10 dark:bg-navy-850">
      <div className="grid gap-4 sm:grid-cols-2">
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
            Kinderlos und über 23 Jahre alt (Pflegeversicherungs-Zuschlag +0,6 %)
          </span>
        </label>
      </div>

      <div className="mt-6 border-t border-navy-900/10 pt-5 dark:border-white/10" aria-live="polite">
        {!result ? (
          <p className="text-sm text-navy-900/70 dark:text-white/70">
            Bitte geben Sie ein Bruttogehalt über 0 € ein.
          </p>
        ) : (
          <>
            <h3 className="text-lg font-bold">Ihr Ergebnis (monatlich)</h3>
            {/*
              key an den angezeigten Werten: React baut diese Zeilen bei jeder
              Änderung neu auf, damit der angezeigte Wert nie hinter den
              Eingaben zurückbleibt (live beobachteter Anzeigefehler).
            */}
            <p
              key={`netto-${result.netto}-${result.nettoJahr}-${result.abgabenProzent}`}
              className="mt-2 text-3xl font-extrabold text-gold-600 sm:text-4xl dark:text-gold-400"
            >
              Nettogehalt: {fmtEUR(result.netto)} €
            </p>
            <p
              key={`jahr-${result.nettoJahr}`}
              className="mt-1 text-sm text-navy-900/65 dark:text-white/65"
            >
              = {fmtEUR(result.nettoJahr)} € pro Jahr · Abgaben {fmtEUR(result.abgabenProzent, 1)} %
            </p>
            <table className="mt-4 w-full text-sm">
              <tbody>
                {row("Bruttogehalt", `${fmtEUR(result.brutto)} €`)}
                {row("− Lohnsteuer", `− ${fmtEUR(result.steuerMonat)} €`)}
                {row("− Solidaritätszuschlag", `− ${fmtEUR(result.soliMonat)} €`)}
                {row("− Kirchensteuer", `− ${fmtEUR(result.kistMonat)} €`)}
                {row("− Rentenversicherung (9,30 %)", `− ${fmtEUR(result.rv)} €`)}
                {row("− Arbeitslosenversicherung (1,30 %)", `− ${fmtEUR(result.av)} €`)}
                {row("− Krankenversicherung (8,75 %)", `− ${fmtEUR(result.kv)} €`)}
                {row(
                  kinderlos
                    ? "− Pflegeversicherung (2,40 % — inkl. Kinderlos-Zuschlag)"
                    : "− Pflegeversicherung (1,80 %)",
                  `− ${fmtEUR(result.pv)} €`,
                )}
                {row("= Nettogehalt", `${fmtEUR(result.netto)} €`, true)}
              </tbody>
            </table>
            <p
              key={`hinweis-${klasse}-${kinderlos}-${result.zve}`}
              className="mt-4 text-xs leading-relaxed text-navy-900/55 dark:text-white/55"
            >
              Vereinfachte Berechnung für 2026 (Steuerklasse {klasse}
              {kinderlos ? ", kinderlos über 23" : ""}). Zu versteuerndes Einkommen:{" "}
              {fmtEUR(result.zve)} €/Jahr. Krankenversicherung mit dem
              durchschnittlichen Zusatzbeitrag 2026 (2,9 %); Ihre Kasse kann
              abweichen. Keine Lohnabrechnung, keine Steuerberatung.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
