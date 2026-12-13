import type { Metadata } from "next";
import TaschenrechnerTool from "./tool";
import { Breadcrumb, Faq, RelatedCalculators, SourcesBlock } from "@/components/CalcShell";
import { FAQ_TASCHENRECHNER, SITE, socialMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Taschenrechner online — kostenlos, ohne App",
  description:
    "Kostenloser Taschenrechner online: Grundrechenarten, Prozent, Wurzel und Quadrat — direkt im Browser, ohne App und ohne Installation. Auch per Tastatur bedienbar.",
  keywords: ["taschenrechner online", "rechner online", "taschenrechner kostenlos", "online rechner"],
  alternates: { canonical: `${SITE.url}/rechner/taschenrechner-online` },
  ...socialMeta("/rechner/taschenrechner-online", "Taschenrechner online — kostenlos, ohne App", "Grundrechenarten, Prozent, Wurzel und Quadrat — direkt im Browser, ohne App. Kostenlos, sofort, ohne Anmeldung."),
};

const FUNKTIONEN: [string, string, string][] = [
  ["+ − × ÷", "Grundrechenarten", "12 + 8 = 20"],
  ["%", "Prozent (durch 100 teilen)", "19 % = 0,19"],
  ["√", "Quadratwurzel", "√144 = 12"],
  ["x²", "Quadrat", "12² = 144"],
  ["1/x", "Kehrwert", "1/4 = 0,25"],
  ["±", "Vorzeichen wechseln", "5 → −5"],
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: "Startseite", href: "/" },
          { label: "Mathe & Alltag", href: "/kategorien" },
          { label: "Taschenrechner online" },
        ]}
      />

      <div className="mt-4">
        <span className="inline-block rounded-full bg-gold-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold-600 dark:text-gold-400">
          Mathe & Alltag
        </span>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
          Taschenrechner online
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
          Der kostenlose Taschenrechner online rechnet direkt im Browser — ohne
          App und ohne Installation. Grundrechenarten, Prozent, Wurzel und
          Quadrat — einfach tippen oder klicken.
        </p>
      </div>

      <div className="mt-6">
        <TaschenrechnerTool />
      </div>

      <div className="mt-10 space-y-10">
        <section aria-labelledby="so-funktioniert">
          <h2 id="so-funktioniert" className="text-2xl font-bold">
            So funktioniert der Taschenrechner
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Klicken Sie auf die Ziffern und Rechenzeichen — oder einmal in den
            Taschenrechner und dann direkt mit der Tastatur tippen (in
            Suchfeldern tippen Sie normal weiter). Der Taschenrechner beherrscht Addition, Subtraktion,
            Multiplikation und Division sowie Prozent (%), Wurzel (√), Quadrat
            (x²), Kehrwert (1/x) und Modulo (mod). Dezimalzahlen geben Sie mit
            Komma ein; die Anzeige verwendet das deutsche Zahlenformat mit Komma.
          </p>
          <h3 className="mt-5 text-lg font-bold">Taschenrechner-Funktionen im Überblick</h3>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-navy-900/15 text-left dark:border-white/15">
                  <th className="py-2 pr-3">Taste</th>
                  <th className="py-2 pr-3">Funktion</th>
                  <th className="py-2">Beispiel</th>
                </tr>
              </thead>
              <tbody>
                {FUNKTIONEN.map(([a, b, c]) => (
                  <tr key={a} className="border-b border-navy-900/10 dark:border-white/10">
                    <td className="py-2 pr-3 font-semibold">{a}</td>
                    <td className="py-2 pr-3">{b}</td>
                    <td className="py-2">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="beispiel">
          <h2 id="beispiel" className="text-2xl font-bold">
            Beispiel: 12,5 × 8 und 250 minus 19 %
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            12,5 × 8 ergibt <strong>100</strong>. Und 250 minus 19 % rechnen Sie
            so: 250 × 19 % = 47,50; 250 − 47,50 = <strong>202,50</strong>. Für
            Prozentrechnungen nutzen Sie auch unseren{" "}
            <a href="/rechner/prozentrechner" className="underline hover:text-gold-600 dark:hover:text-gold-300">
              Prozentrechner
            </a>
            .
          </p>
        </section>

        <Faq items={FAQ_TASCHENRECHNER} />

        <SourcesBlock
          sources={[
            { label: "Reine Mathematik — keine amtliche Quelle nötig. Alle Berechnungen laufen lokal im Browser." },
          ]}
        />

        <RelatedCalculators currentSlug="taschenrechner-online" />
      </div>
    </div>
  );
}
