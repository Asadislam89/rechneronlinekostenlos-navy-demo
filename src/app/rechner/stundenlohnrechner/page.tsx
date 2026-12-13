import type { Metadata } from "next";
import StundenlohnTool from "./tool";
import { Breadcrumb, Faq, RelatedCalculators, SourcesBlock } from "@/components/CalcShell";
import { FAQ_STUNDENLOHN, SITE, socialMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Stundenlohnrechner — Stundenlohn aus Gehalt berechnen",
  description:
    "Kostenloser Stundenlohnrechner: Bruttogehalt in Stundenlohn umrechnen — mit Mindestlohn-Vergleich 2026 (13,90 €) und 2027 (14,60 €) sowie Minijob-Check. Sofort, ohne Anmeldung.",
  keywords: ["stundenlohnrechner", "stundenlohn berechnen", "mindestlohn 2026", "mindestlohn 2027", "gehalt in stundenlohn umrechnen"],
  alternates: { canonical: `${SITE.url}/rechner/stundenlohnrechner` },
  ...socialMeta("/rechner/stundenlohnrechner", "Stundenlohnrechner — Stundenlohn aus Gehalt berechnen", "Gehalt in Stundenlohn umrechnen — mit Mindestlohn 2026/2027 und Minijob-Check. Kostenlos, sofort, ohne Anmeldung."),
};

const TABLE: [string, string][] = [
  ["20 Stunden", "86,67 Stunden"],
  ["25 Stunden", "108,33 Stunden"],
  ["30 Stunden", "130,00 Stunden"],
  ["35 Stunden", "151,67 Stunden"],
  ["38,5 Stunden", "166,83 Stunden"],
  ["40 Stunden", "173,33 Stunden"],
  ["45 Stunden", "195,00 Stunden"],
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: "Startseite", href: "/" },
          { label: "Arbeit & Gehalt", href: "/kategorien" },
          { label: "Stundenlohnrechner" },
        ]}
      />

      <div className="mt-4">
        <span className="inline-block rounded-full bg-gold-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold-600 dark:text-gold-400">
          Arbeit & Gehalt
        </span>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
          Stundenlohnrechner
        </h1>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Aktualisiert 13.12.2026", "Daten bleiben lokal", "Kostenlos", "Keine Anmeldung"].map((b) => (
            <span
              key={b}
              className="rounded-full border border-navy-900/15 px-3 py-1 text-xs font-semibold text-navy-900/70 dark:border-white/15 dark:text-white/70"
            >
              {b}
            </span>
          ))}
        </div>
        <p className="mt-4 text-base leading-relaxed text-navy-900/75 dark:text-white/75">
          Mit dem kostenlosen Stundenlohnrechner rechnen Sie Ihr Bruttogehalt
          in den Stundenlohn um — oder umgekehrt einen Stundenlohn in das
          Monats- und Jahresgehalt. Der Rechner vergleicht Ihr Ergebnis sofort
          mit dem gesetzlichen Mindestlohn 2026 und 2027 und prüft, ob Ihr
          Gehalt innerhalb der Minijob-Grenze liegt.
        </p>
      </div>

      <div className="mt-6">
        <StundenlohnTool />
      </div>

      <div className="mt-10 space-y-10">
        <section aria-labelledby="so-funktioniert">
          <h2 id="so-funktioniert" className="text-2xl font-bold">
            So funktioniert der Stundenlohnrechner
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Ein Monat hat im Durchschnitt 4,333 Wochen (52 Wochen im Jahr
            geteilt durch 12 Monate). Deshalb gilt: Stunden im Monat =
            Wochenstunden × 13 ÷ 3. Der Stundenlohn ist dann das Monatsbrutto
            geteilt durch die Stunden im Monat. Umgekehrt ergibt sich das
            Monatsgehalt aus Stundenlohn × Wochenstunden × 13 ÷ 3.
          </p>
          <h3 className="mt-5 text-lg font-bold">Stunden im Monat nach Wochenstunden</h3>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-navy-900/15 text-left dark:border-white/15">
                  <th className="py-2 pr-3">Wochenstunden</th>
                  <th className="py-2">Stunden im Monat</th>
                </tr>
              </thead>
              <tbody>
                {TABLE.map(([a, b]) => (
                  <tr key={a} className="border-b border-navy-900/10 dark:border-white/10">
                    <td className="py-2 pr-3 font-semibold">{a}</td>
                    <td className="py-2">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Der effektive Stundenlohn berücksichtigt den Urlaub: Das
            Jahresbrutto wird durch die tatsächlich gearbeiteten Stunden
            geteilt (Jahresstunden minus Urlaub). Dabei wird eine 5-Tage-Woche
            angenommen — ein Urlaubstag entspricht also einem Fünftel der
            Wochenstunden.
          </p>
        </section>

        <section aria-labelledby="beispiel">
          <h2 id="beispiel" className="text-2xl font-bold">
            Beispiel: 3.000 € Monatsbrutto bei 40 Stunden pro Woche
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Bei 40 Stunden pro Woche arbeiten Sie 173,33 Stunden im Monat.
            3.000 € ÷ 173,33 Std. ergibt einen Stundenlohn von{" "}
            <strong>17,31 €</strong>. Das Jahresbrutto beträgt 36.000 €. Mit
            30 Urlaubstagen arbeiten Sie 1.840 statt 2.080 Stunden im Jahr —
            der effektive Stundenlohn liegt dann bei{" "}
            <strong>19,57 €</strong>. Zum Vergleich: Der gesetzliche
            Mindestlohn liegt 2026 bei 13,90 € (Sie liegen 3,41 € darüber)
            und 2027 bei 14,60 € (2,71 € darüber). Mit 3.000 € Monatsgehalt
            liegen Sie deutlich über der Minijob-Grenze 2026 von 603 € — kein
            Minijob, sondern eine reguläre Beschäftigung.
          </p>
        </section>

        <Faq items={FAQ_STUNDENLOHN} />

        <SourcesBlock
          sources={[
            { label: "Fünfte Mindestlohnanpassungsverordnung (MiLoV5) — Mindestlohn 13,90 € ab 01.01.2026, 14,60 € ab 01.01.2027 (BMAS)", href: "https://www.bmas.de/DE/Service/Gesetze-und-Gesetzesvorhaben/fuenfte-mindestlohnanpassungsverordnung-milov5.html" },
            { label: "MiLoV5 — Gesetzestext (gesetze-im-internet.de)", href: "https://www.gesetze-im-internet.de/milov5/BJNR10C0A0025.html" },
            { label: "Gesetzlicher Mindestlohn — Übersicht (BMAS)", href: "https://www.bmas.de/DE/Arbeit/Arbeitsrecht/Mindestlohn/Glossar/G/Gesetzlicher-Mindestlohn.html" },
            { label: "Minijob-Verdienstgrenze 603 € (2026), 633 € (ab 2027) — Minijob-Zentrale", href: "https://magazin.minijob-zentrale.de/minijob-verdienstgrenze/" },
          ]}
        />

        <RelatedCalculators
          currentSlug="stundenlohnrechner"
          slugs={["brutto-netto-rechner-2026", "arbeitszeitrechner"]}
        />
      </div>
    </div>
  );
}
