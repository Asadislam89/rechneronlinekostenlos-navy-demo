import type { Metadata } from "next";
import RentenTool from "./tool";
import { Breadcrumb, Faq, RelatedCalculators, SourcesBlock } from "@/components/CalcShell";
import { FAQ_RENTEN, SITE, socialMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Rentenrechner — Gesetzliche Rente schätzen (Werte 2026)",
  description:
    "Kostenloser Rentenrechner: gesetzliche Rente aus Entgeltpunkten schätzen — mit Rentenwert 2026 (42,52 €), Regelaltersgrenze, Abschlägen und Netto-Schätzung. Sofort, ohne Anmeldung.",
  keywords: ["rentenrechner", "rente berechnen", "entgeltpunkte berechnen", "rentenwert 2026", "abschlag rente"],
  alternates: { canonical: `${SITE.url}/rechner/rentenrechner` },
  ...socialMeta("/rechner/rentenrechner", "Rentenrechner — Gesetzliche Rente schätzen (Werte 2026)", "Rente aus Entgeltpunkten schätzen — Rentenwert 42,52 €, Abschläge und Netto-Schätzung. Kostenlos, sofort, ohne Anmeldung."),
};

const TABLE: [string, string][] = [
  ["1958", "66 Jahre"],
  ["1959", "66 Jahre und 2 Monate"],
  ["1960", "66 Jahre und 4 Monate"],
  ["1961", "66 Jahre und 6 Monate"],
  ["1962", "66 Jahre und 8 Monate"],
  ["1963", "66 Jahre und 10 Monate"],
  ["ab 1964", "67 Jahre"],
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: "Startseite", href: "/" },
          { label: "Arbeit & Gehalt", href: "/kategorien" },
          { label: "Rentenrechner" },
        ]}
      />

      <div className="mt-4">
        <span className="inline-block rounded-full bg-gold-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold-600 dark:text-gold-400">
          Arbeit & Gehalt
        </span>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
          Rentenrechner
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
          Mit dem kostenlosen Rentenrechner schätzen Sie Ihre gesetzliche
          Altersrente: aus Geburtsjahr, Beitragsjahren und Ihrem
          durchschnittlichen Bruttogehalt berechnet der Rechner Ihre
          Entgeltpunkte und die monatliche Bruttorente — inklusive Abschlag
          oder Zuschlag für ein früheres oder späteres Renteneintrittsalter
          und einer Netto-Schätzung nach Kranken- und Pflegeversicherung.
          Das Ergebnis ist eine Orientierung mit den Werten von heute, kein
          amtlicher Rentenbescheid.
        </p>
      </div>

      <div className="mt-6">
        <RentenTool />
      </div>

      <div className="mt-10 space-y-10">
        <section aria-labelledby="so-funktioniert">
          <h2 id="so-funktioniert" className="text-2xl font-bold">
            So funktioniert der Rentenrechner
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Die gesetzliche Rente folgt der Rentenformel: Monatsrente =
            Entgeltpunkte × Zugangsfaktor × aktueller Rentenwert ×
            Rentenartfaktor. Für ein Jahr mit genau dem Durchschnittsentgelt
            aller Versicherten gibt es einen Entgeltpunkt — 2026 vorläufig
            51.944 € brutto im Jahr (rund 4.328,67 € im Monat). Verdienen Sie
            mehr, gibt es mehr Punkte, höchstens jedoch bis zur
            Beitragsbemessungsgrenze von 101.400 € im Jahr (8.450 € im
            Monat), also rund 1,95 Punkte pro Jahr. Der aktuelle Rentenwert
            beträgt seit 1. Juli 2026 bundeseinheitlich 42,52 € je
            Entgeltpunkt. Bei der Altersrente ist der Rentenartfaktor 1,0;
            der Zugangsfaktor ist 1,0 zur Regelaltersgrenze, sinkt um 0,3 %
            für jeden Monat früheren Beginns und steigt um 0,5 % für jeden
            Monat späteren Beginns.
          </p>
          <h3 className="mt-5 text-lg font-bold">Regelaltersgrenze nach Geburtsjahr</h3>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-navy-900/15 text-left dark:border-white/15">
                  <th className="py-2 pr-3">Geburtsjahr</th>
                  <th className="py-2">Regelaltersgrenze (Rente ohne Abschlag)</th>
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
            Von der Bruttorente gehen noch Beiträge ab: Pflichtversicherte
            Rentner zahlen die Hälfte des Krankenversicherungsbeitrags — mit
            dem durchschnittlichen Zusatzbeitrag 2026 von 2,9 % sind das
            8,75 % der Rente. Die Pflegeversicherung von 3,6 % (kinderlos
            4,2 %) tragen Rentner allein. Steuern können zusätzlich
            anfallen; sie sind in der Netto-Schätzung nicht enthalten.
          </p>
        </section>

        <section aria-labelledby="beispiel">
          <h2 id="beispiel" className="text-2xl font-bold">
            Beispiel: 3.500 € Brutto, 42 Beitragsjahre, Rente mit 67
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Bei 3.500 € Brutto im Monat (42.000 € im Jahr) ergeben sich
            42.000 € ÷ 51.944 € = 0,8086 Entgeltpunkte pro Jahr. In 42
            Beitragsjahren sind das 33,96 Entgeltpunkte. Mit dem Rentenwert
            von 42,52 € ergibt das eine geschätzte Bruttorente von{" "}
            <strong>1.443,96 €</strong> im Monat. Nach Krankenversicherung
            (126,35 €) und Pflegeversicherung (51,98 €) bleiben rund{" "}
            <strong>1.265,63 €</strong> netto vor Steuern. Wer stattdessen
            mit 63 Jahren geht, sammelt nur 38 Beitragsjahre (30,73 Punkte)
            und erhält 14,4 % Abschlag — die Bruttorente sinkt auf rund{" "}
            <strong>1.118,32 €</strong>. Zum Vergleich: Die Standardrente
            mit 45 Entgeltpunkten liegt 2026 bei 1.913,40 € brutto.
          </p>
        </section>

        <Faq items={FAQ_RENTEN} />

        <SourcesBlock
          reviewerNote="Rentenwerte geprüft am 13. Dezember 2026. Alle Angaben ohne Gewähr. Die Schätzung ersetzt keine Auskunft der Deutschen Rentenversicherung."
          sources={[
            { label: "Rentenanpassung 2026: Rentenwert 42,52 € ab 01.07.2026 (+4,24 %) — Deutsche Rentenversicherung", href: "https://www.deutsche-rentenversicherung.de/DRV/DE/Ueber-uns-und-Presse/Presse/Meldungen/2026/260429-rentenanpassung-2026-bundeskabinett.html" },
            { label: "Sozialversicherungsrechengrößen-Verordnung 2026: Durchschnittsentgelt 51.944 €, Beitragsbemessungsgrenze 101.400 € (gesetze-im-internet.de)", href: "https://www.gesetze-im-internet.de/svbezgrv_2026/BJNR1160A0025.html" },
            { label: "Sozialversicherungsrechengrößen 2026 — Übersicht (BMAS)", href: "https://www.bmas.de/DE/Service/Presse/Pressemitteilungen/2025/sozialversicherungsrechengroessen-2026.html" },
            { label: "Rente: So wird sie berechnet — Rentenformel und Entgeltpunkte (Deutsche Rentenversicherung, Broschüre)", href: "https://www.deutsche-rentenversicherung.de/SharedDocs/Downloads/DE/Broschueren/national/rente_so_wird_sie_berechnet.pdf?__blob=publicationFile&v=16" },
          ]}
        />

        <RelatedCalculators
          currentSlug="rentenrechner"
          slugs={["brutto-netto-rechner-2026", "stundenlohnrechner"]}
        />
      </div>
    </div>
  );
}
