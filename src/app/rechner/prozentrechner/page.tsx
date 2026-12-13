import type { Metadata } from "next";
import ProzentTool from "./tool";
import { Breadcrumb, Faq, RelatedCalculators, SourcesBlock } from "@/components/CalcShell";
import { FAQ_PROZENT, SITE, socialMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Prozentrechner — Prozentwert, Prozentsatz & Grundwert berechnen",
  description:
    "Kostenloser Prozentrechner: Prozentwert, Prozentsatz und Grundwert berechnen — auch Rabatt und Aufschlag. Mit Formeln und Rechenweg, sofort und ohne Anmeldung.",
  keywords: ["prozentrechner", "prozent berechnen", "prozentwert", "prozentsatz", "rabatt berechnen"],
  alternates: { canonical: `${SITE.url}/rechner/prozentrechner` },
  ...socialMeta("/rechner/prozentrechner", "Prozentrechner — Prozentwert, Prozentsatz & Grundwert berechnen", "Prozentwert, Prozentsatz und Grundwert berechnen — auch Rabatt und Aufschlag. Kostenlos, sofort, ohne Anmeldung."),
};

const TABLE: [string, string, string, string][] = [
  ["5 %", "5,00 €", "12,50 €", "50,00 €"],
  ["10 %", "10,00 €", "25,00 €", "100,00 €"],
  ["19 %", "19,00 €", "47,50 €", "190,00 €"],
  ["20 %", "20,00 €", "50,00 €", "200,00 €"],
  ["25 %", "25,00 €", "62,50 €", "250,00 €"],
  ["50 %", "50,00 €", "125,00 €", "500,00 €"],
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: "Startseite", href: "/" },
          { label: "Prozent & Rabatt", href: "/kategorien" },
          { label: "Prozentrechner" },
        ]}
      />

      <div className="mt-4">
        <span className="inline-block rounded-full bg-gold-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold-600 dark:text-gold-400">
          Prozent & Rabatt
        </span>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">Prozentrechner</h1>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Aktualisiert 10.12.2026", "Daten bleiben lokal", "Kostenlos", "Keine Anmeldung"].map((b) => (
            <span
              key={b}
              className="rounded-full border border-navy-900/15 px-3 py-1 text-xs font-semibold text-navy-900/70 dark:border-white/15 dark:text-white/70"
            >
              {b}
            </span>
          ))}
        </div>
        <p className="mt-4 text-base leading-relaxed text-navy-900/75 dark:text-white/75">
          Mit dem kostenlosen Prozentrechner berechnen Sie Prozentwert, Prozentsatz
          und Grundwert — und auch Rabatt oder Aufschlag in Prozent. Einfach die
          Werte eingeben und sofort das Ergebnis sehen.
        </p>
      </div>

      <div className="mt-6">
        <ProzentTool />
      </div>

      <div className="mt-10 space-y-10">
        <section aria-labelledby="so-funktioniert">
          <h2 id="so-funktioniert" className="text-2xl font-bold">
            So funktioniert der Prozentrechner
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Die Prozentrechnung basiert auf drei Größen: Grundwert (G), Prozentsatz
            (p %) und Prozentwert (W). Es gelten die Formeln:{" "}
            <strong>W = G × p / 100</strong>, <strong>p = W / G × 100</strong> und{" "}
            <strong>G = W × 100 / p</strong>. Wenn Sie zwei der drei Werte kennen,
            berechnet der Rechner den dritten. Bei Rabatt oder Aufschlag wird der
            Preis um den Prozentwert verringert bzw. erhöht.
          </p>
          <h3 className="mt-5 text-lg font-bold">Prozenttabelle: häufige Prozentwerte</h3>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-navy-900/15 text-left dark:border-white/15">
                  <th className="py-2 pr-3">Prozentsatz</th>
                  <th className="py-2 pr-3">von 100 €</th>
                  <th className="py-2 pr-3">von 250 €</th>
                  <th className="py-2">von 1.000 €</th>
                </tr>
              </thead>
              <tbody>
                {TABLE.map(([a, b, c, d]) => (
                  <tr key={a} className="border-b border-navy-900/10 dark:border-white/10">
                    <td className="py-2 pr-3 font-semibold">{a}</td>
                    <td className="py-2 pr-3">{b}</td>
                    <td className="py-2 pr-3">{c}</td>
                    <td className="py-2">{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="beispiel">
          <h2 id="beispiel" className="text-2xl font-bold">
            Beispiel: 19 % von 250 €
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            19 % von 250 € sind <strong>47,50 €</strong>, denn 250 × 19 / 100 =
            47,50. Umgekehrt sind 47,50 € von 250 € genau 19 %. Ein Preis von 80 €
            mit 25 % Rabatt kostet nur noch 60 €.
          </p>
        </section>

        <Faq items={FAQ_PROZENT} />

        <SourcesBlock
          sources={[
            { label: "Reine Mathematik — Formeln W = G × p / 100, p = W / G × 100, G = W × 100 / p (keine amtliche Quelle nötig)" },
            { label: "Mehrwertsteuer in Prozent: § 12 UStG (19 % bzw. 7 %)", href: "https://www.gesetze-im-internet.de/ustg_1980/__12.html" },
          ]}
        />

        <RelatedCalculators currentSlug="prozentrechner" />
      </div>
    </div>
  );
}
