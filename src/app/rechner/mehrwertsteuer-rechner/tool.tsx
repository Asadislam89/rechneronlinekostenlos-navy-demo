"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { fmtEUR, mwst, parseDE } from "@/lib/calc";
import { useSession } from "@/components/Providers";

export default function MwstTool() {
  const [betragStr, setBetragStr] = useState("100");
  const [satz, setSatz] = useState(19);
  const [typ, setTyp] = useState<"netto" | "brutto">("netto");
  const { bump } = useSession();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    bump();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [betragStr, satz, typ]);

  const betrag = parseDE(betragStr);
  const result = useMemo(
    () => (betrag > 0 ? mwst(betrag, satz, typ) : null),
    [betrag, satz, typ],
  );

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
          <span className="text-sm font-semibold">Betrag in €</span>
          <input
            type="text"
            inputMode="decimal"
            value={betragStr}
            onChange={(e) => setBetragStr(e.target.value)}
            aria-label="Betrag in Euro"
            className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 text-lg font-semibold outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Mehrwertsteuersatz</span>
          <select
            value={satz}
            onChange={(e) => setSatz(Number(e.target.value))}
            aria-label="Mehrwertsteuersatz"
            className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900"
          >
            <option value={19}>19 % (Normalsatz)</option>
            <option value={7}>7 % (ermäßigt, z. B. Lebensmittel)</option>
            <option value={0}>0 % (steuerfrei)</option>
          </select>
        </label>
        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-semibold">Der Betrag ist:</legend>
          <div className="mt-1.5 flex gap-2">
            {(
              [
                ["netto", "Nettobetrag (ohne MwSt.)"],
                ["brutto", "Bruttobetrag (inkl. MwSt.)"],
              ] as const
            ).map(([v, label]) => (
              <button
                key={v}
                type="button"
                onClick={() => setTyp(v)}
                aria-pressed={typ === v}
                className={`flex-1 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                  typ === v
                    ? "border-navy-850 bg-navy-850 text-white"
                    : "border-navy-900/20 hover:border-gold-500 dark:border-white/20"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="mt-6 border-t border-navy-900/10 pt-5 dark:border-white/10" aria-live="polite">
        {!result ? (
          <p className="text-sm text-navy-900/70 dark:text-white/70">
            {betrag < 0
              ? "Achtung: Negative Beträge sind hier nicht sinnvoll — bitte einen Betrag über 0 € eingeben."
              : "Bitte geben Sie einen Betrag über 0 € ein."}
          </p>
        ) : (
          <>
            {/*
              key am aktuellen Satz: React baut die Überschrift bei jedem
              Satzwechsel neu auf, damit sie nie den alten Satz zeigt
              (live: Überschrift blieb bei 19 %, obwohl 7 % gewählt war).
            */}
            <h2 key={`satz-${satz}`} className="text-lg font-bold">Ihr Ergebnis ({satz} % MwSt.)</h2>
            <table className="mt-3 w-full text-sm">
              <tbody>
                {row("Nettobetrag", `${fmtEUR(result.netto)} €`)}
                {row(`+ Mehrwertsteuer (${satz} %)`, `${fmtEUR(result.mwst)} €`)}
                {row("= Bruttobetrag", `${fmtEUR(result.brutto)} €`, true)}
              </tbody>
            </table>
            <p
              key={`formel-${typ}-${satz}-${result.netto}-${result.brutto}`}
              className="mt-3 text-sm text-navy-900/65 dark:text-white/65"
            >
              {typ === "netto"
                ? `Brutto = Netto × (1 + ${satz} / 100) = ${fmtEUR(result.netto)} × ${(1 + satz / 100).toLocaleString("de-DE")} = ${fmtEUR(result.brutto)} €`
                : `Netto = Brutto / (1 + ${satz} / 100) = ${fmtEUR(result.brutto)} / ${(1 + satz / 100).toLocaleString("de-DE")} = ${fmtEUR(result.netto)} €`}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
