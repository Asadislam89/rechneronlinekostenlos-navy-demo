import type { Metadata } from "next";
import BruttoNettoTool from "./tool";
import { Breadcrumb, Faq, RelatedCalculators, SourcesBlock } from "@/components/CalcShell";
import { FAQ_BRUTTO_NETTO, SITE, socialMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Brutto-Netto-Rechner 2027 – Netto sofort berechnen" },
  description:
    "Kostenloser Brutto-Netto-Rechner 2026: Nettogehalt aus dem Bruttogehalt berechnen — mit Lohnsteuer nach § 32a EStG, Sozialabgaben, Solidaritätszuschlag und Kirchensteuer. Sofort, ohne Anmeldung.",
  keywords: ["brutto netto rechner 2026", "nettogehalt berechnen", "lohnsteuer 2026", "gehaltsrechner"],
  alternates: { canonical: `${SITE.url}/rechner/brutto-netto-rechner` },
  ...socialMeta("/rechner/brutto-netto-rechner", "Brutto-Netto-Rechner 2026 — Nettogehalt berechnen", "Nettogehalt aus dem Bruttogehalt berechnen — mit Lohnsteuer, Sozialabgaben und Kirchensteuer. Kostenlos, sofort, ohne Anmeldung."),
};

const RATES: [string, string][] = [
  ["Rentenversicherung", "18,6 % gesamt · 9,30 % Arbeitnehmer"],
  ["Arbeitslosenversicherung", "2,6 % gesamt · 1,30 % Arbeitnehmer"],
  ["Krankenversicherung", "14,6 % + 2,9 % Zusatzbeitrag (Ø 2026) · 8,75 % Arbeitnehmer"],
  ["Pflegeversicherung", "3,6 % gesamt · 1,80 % Arbeitnehmer (+0,60 % kinderlos ab 23; Sachsen 2,30 %; −0,25 % je Kind ab dem 2.)"],
  ["Beitragsbemessungsgrenze RV/AV", "8.450 € / Monat (101.400 € / Jahr)"],
  ["Beitragsbemessungsgrenze KV/PV", "5.812,50 € / Monat (69.750 € / Jahr)"],
  ["Grundfreibetrag 2026", "12.348 € (§ 32a EStG)"],
  ["Solidaritätszuschlag Freigrenze 2026", "20.350 € Lohnsteuer / Jahr (Einzelveranlagung)"],
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: "Startseite", href: "/" },
          { label: "Arbeit & Gehalt", href: "/kategorien" },
          { label: "Brutto-Netto-Rechner 2026/2027" },
        ]}
      />

      <div className="mt-4">
        <span className="inline-block rounded-full bg-gold-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold-600 dark:text-gold-400">
          Arbeit & Gehalt
        </span>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
          Brutto-Netto-Rechner 2026/2027
        </h1>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Aktualisiert 21.12.2026", "Kostenlos", "Ohne Anmeldung"].map((b) => (
            <span
              key={b}
              className="rounded-full border border-navy-900/15 px-3 py-1 text-xs font-semibold text-navy-900/70 dark:border-white/15 dark:text-white/70"
            >
              {b}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <BruttoNettoTool />
      </div>

      <p className="mt-6 text-base leading-relaxed text-navy-900/75 dark:text-white/75">
        Mit dem kostenlosen Brutto-Netto-Rechner 2026/2027 berechnen Sie in wenigen
        Sekunden Ihr Nettogehalt aus dem Bruttogehalt — mit Lohnsteuer,
        Solidaritätszuschlag, Kirchensteuer und allen Sozialabgaben. Einfach
        Bruttogehalt und Steuerklasse eingeben und sofort das Ergebnis sehen.
        Ihre Daten bleiben lokal in Ihrem Browser.
      </p>

      <div className="mt-10 space-y-10">
        <section aria-labelledby="so-funktioniert">
          <h2 id="so-funktioniert" className="text-2xl font-bold">
            So funktioniert der Brutto-Netto-Rechner
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Der Rechner zieht vom Bruttogehalt die Sozialabgaben ab:
            Rentenversicherung 18,6 %, Arbeitslosenversicherung 2,6 %,
            Krankenversicherung 17,5 % (14,6 % + 2,9 % durchschnittlicher
            Zusatzbeitrag) und Pflegeversicherung 3,6 % (je zur Hälfte
            Arbeitnehmer/Arbeitgeber, Pflege in Sachsen abweichend). Die
            Lohnsteuer folgt dem amtlichen Programmablaufplan 2026 des BMF:
            Vom Jahresbrutto werden die Vorsorgepauschale (Teilbeträge für
            Renten-, Kranken-/Pflege- und ggf. Arbeitslosenversicherung) und
            die Pauschbeträge abgezogen, darauf gilt der Tarif 2026
            (§ 32a EStG) je Steuerklasse — in Klasse V/VI die besondere
            Formel ohne Grundfreibetrag. Dazu kommen Solidaritätszuschlag
            und ggf. Kirchensteuer.
          </p>
          <h3 className="mt-5 text-lg font-bold">Wichtige Werte 2026 im Überblick</h3>
          <table className="mt-3 w-full text-sm">
            <tbody>
              {RATES.map(([k, v]) => (
                <tr key={k} className="border-b border-navy-900/10 dark:border-white/10">
                  <td className="py-2 pr-3 font-semibold">{k}</td>
                  <td className="py-2 text-navy-900/75 dark:text-white/75">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section aria-labelledby="beispiel">
          <h2 id="beispiel" className="text-2xl font-bold">
            Beispiel: 4.500 € brutto in Steuerklasse I
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Bei einem Bruttogehalt von 4.500 €, Steuerklasse I, kinderlos über
            23, ohne Kirchensteuer ergibt sich für 2026: Sozialabgaben
            978,75 €, Lohnsteuer 650,16 €, Netto <strong>2.871,09 €</strong>.
            Ohne Kinderlos-Zuschlag (Pflege 1,80 %) sind es 951,75 €
            Sozialabgaben, 658,83 € Lohnsteuer und 2.889,42 € Netto. Die
            genauen Werte hängen von Krankenkasse und Zusatzbeitrag ab.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Formel: Netto = Brutto − Sozialabgaben − Lohnsteuer − Solidaritätszuschlag −
            Kirchensteuer. Das zu versteuernde Einkommen ist das Jahresbrutto
            abzüglich der amtlichen Vorsorgepauschale (im Beispiel 10.881 €),
            der Werbungskostenpauschale (1.230 €) und der
            Sonderausgabenpauschale (36 €) — nicht abzüglich der vollen
            Sozialabgaben.
          </p>
        </section>

        <Faq items={FAQ_BRUTTO_NETTO} />

        <SourcesBlock
          sources={[
            { label: "§ 32a EStG — Einkommensteuertarif 2026", href: "https://www.gesetze-im-internet.de/estg/__32a.html" },
            { label: "BMF — Programmablaufplan 2026 (Anlage 1) für die maschinelle Lohnsteuerberechnung", href: "https://www.bundesfinanzministerium.de/Datenportal/Daten/frei-nutzbare-produkte/Anwendungen/Programmablaufplan-2026/Programmablaufplan-2026-Anlage1.pdf?__blob=publicationFile&v=3" },
            { label: "BMF-Schreiben: Vorsorgepauschale im Lohnsteuerabzugsverfahren ab 2026 (14.08.2025)" },
            { label: "Sozialversicherungsrechengrößen-Verordnung 2026 (Beitragsbemessungsgrenzen)" },
            { label: "Durchschnittlicher Zusatzbeitrag 2026: 2,9 % (Bekanntmachung des BMG, BAnz AT 10.11.2025 B7)" },
            { label: "Destatis — Statistisches Bundesamt", href: "https://www.destatis.de/" },
          ]}
          reviewerNote="Lohnsteuer nach dem amtlichen Programmablaufplan 2026 des BMF (Anlage 1, Stand 12.11.2025) inkl. Vorsorgepauschale; gegen die amtliche Prüftabelle des BMF verifiziert. Annahmen: gesetzlich versichert, Zusatzbeitrag 2,9 % (Durchschnitt), keine ELStAM-Freibeträge, keine Kirchensteuer-Kappung (je nach Bundesland kann die Kirchensteuer niedriger ausfallen)."
        />

        <RelatedCalculators currentSlug="brutto-netto-rechner" />
      </div>
    </div>
  );
}
