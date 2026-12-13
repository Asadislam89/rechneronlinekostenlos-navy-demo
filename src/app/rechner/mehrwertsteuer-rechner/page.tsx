import type { Metadata } from "next";
import MwstTool from "./tool";
import { Breadcrumb, Faq, RelatedCalculators, SourcesBlock } from "@/components/CalcShell";
import { FAQ_MWST, SITE, socialMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Mehrwertsteuer-Rechner — Netto zu Brutto (19 % / 7 %)",
  description:
    "Kostenloser Mehrwertsteuer-Rechner: Nettobeträge in Bruttobeträge umrechnen — und umgekehrt. Mit 19 % und 7 % MwSt. nach § 12 UStG. Sofort, ohne Anmeldung.",
  keywords: ["mehrwertsteuer rechner", "mwst berechnen", "netto brutto rechner", "umsatzsteuer 19 7 prozent"],
  alternates: { canonical: `${SITE.url}/rechner/mehrwertsteuer-rechner` },
  ...socialMeta("/rechner/mehrwertsteuer-rechner", "Mehrwertsteuer-Rechner — Netto zu Brutto (19 % / 7 %)", "Netto zu Brutto und Brutto zu Netto — mit 19 % und 7 % Mehrwertsteuer. Kostenlos, sofort, ohne Anmeldung."),
};

const TABLE: [string, string, string, string, string][] = [
  ["50,00 €", "9,50 €", "59,50 €", "3,50 €", "53,50 €"],
  ["100,00 €", "19,00 €", "119,00 €", "7,00 €", "107,00 €"],
  ["500,00 €", "95,00 €", "595,00 €", "35,00 €", "535,00 €"],
  ["1.000,00 €", "190,00 €", "1.190,00 €", "70,00 €", "1.070,00 €"],
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: "Startseite", href: "/" },
          { label: "Steuern & MwSt", href: "/kategorien" },
          { label: "Mehrwertsteuer-Rechner" },
        ]}
      />

      <div className="mt-4">
        <span className="inline-block rounded-full bg-gold-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold-600 dark:text-gold-400">
          Steuern & MwSt
        </span>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
          Mehrwertsteuer-Rechner
        </h1>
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
          Mit dem kostenlosen Mehrwertsteuer-Rechner rechnen Sie Nettobeträge in
          Bruttobeträge um — und umgekehrt. Wählen Sie 19 % oder 7 % MwSt. und
          sehen Sie sofort den Steuerbetrag.
        </p>
      </div>

      <div className="mt-6">
        <MwstTool />
      </div>

      <div className="mt-10 space-y-10">
        <section aria-labelledby="so-funktioniert">
          <h2 id="so-funktioniert" className="text-2xl font-bold">
            So funktioniert der Mehrwertsteuer-Rechner
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Die Mehrwertsteuer (MwSt.) beträgt in Deutschland in der Regel{" "}
            <strong>19 %</strong>. Für Lebensmittel, Bücher, Zeitungen und den
            Personennahverkehr gilt der ermäßigte Satz von <strong>7 %</strong>.
            Vom Nettobetrag zum Bruttobetrag: Brutto = Netto × (1 + MwSt. / 100).
            Vom Bruttobetrag zum Nettobetrag: Netto = Brutto / (1 + MwSt. / 100).
            Der Steuerbetrag ist jeweils die Differenz zwischen Brutto und Netto.
          </p>
          <h3 className="mt-5 text-lg font-bold">Mehrwertsteuertabelle: 19 % und 7 % im Vergleich</h3>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-navy-900/15 text-left dark:border-white/15">
                  <th className="py-2 pr-3">Nettobetrag</th>
                  <th className="py-2 pr-3">MwSt. 19 %</th>
                  <th className="py-2 pr-3">Brutto (19 %)</th>
                  <th className="py-2 pr-3">MwSt. 7 %</th>
                  <th className="py-2">Brutto (7 %)</th>
                </tr>
              </thead>
              <tbody>
                {TABLE.map(([a, b, c, d, e]) => (
                  <tr key={a} className="border-b border-navy-900/10 dark:border-white/10">
                    <td className="py-2 pr-3 font-semibold">{a}</td>
                    <td className="py-2 pr-3">{b}</td>
                    <td className="py-2 pr-3">{c}</td>
                    <td className="py-2 pr-3">{d}</td>
                    <td className="py-2">{e}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="beispiel">
          <h2 id="beispiel" className="text-2xl font-bold">
            Beispiel: 100 € netto mit 19 % MwSt.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Ein Nettobetrag von 100 € ergibt mit 19 % Mehrwertsteuer eine Steuer
            von 19,00 € und einen Bruttobetrag von 119,00 €. Mit dem
            ermäßigten Satz von 7 % wären es 7,00 € Steuer und 107,00 € brutto.
            Umgekehrt enthält ein Bruttobetrag von 119,00 € genau 19,00 €
            Mehrwertsteuer.
          </p>
        </section>

        <Faq items={FAQ_MWST} />

        <SourcesBlock
          sources={[
            { label: "§ 12 UStG — Steuersätze (19 % Normalsatz, 7 % ermäßigt)", href: "https://www.gesetze-im-internet.de/ustg_1980/__12.html" },
            { label: "BMF — Umsatzsteuer-Anwendungserlass (UStAE)" },
          ]}
        />

        <RelatedCalculators currentSlug="mehrwertsteuer-rechner" />
      </div>
    </div>
  );
}
