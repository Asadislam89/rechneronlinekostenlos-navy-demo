import type { Metadata } from "next";
import Link from "next/link";
import WunschnettoTool from "./tool";
import { Breadcrumb, Faq, RelatedCalculators, SourcesBlock } from "@/components/CalcShell";
import { FAQ_WUNSCHNETTO, SITE, socialMeta } from "@/lib/data";
import { fmtEUR, wunschnetto } from "@/lib/calc";

export const metadata: Metadata = {
  title: { absolute: "Wunschnetto-Rechner 2027 – Brutto sofort berechnen" },
  description:
    "Kostenloser Wunschnetto-Rechner: Aus Ihrem gewünschten Nettogehalt das nötige Bruttogehalt berechnen — mit Lohnsteuer nach amtlichem Programmablaufplan 2026 und allen Sozialabgaben. Sofort, ohne Anmeldung.",
  keywords: ["wunschnetto rechner", "netto brutto rechner", "wunschgehalt berechnen", "brutto aus netto berechnen"],
  alternates: { canonical: `${SITE.url}/rechner/wunschnetto-rechner` },
  ...socialMeta("/rechner/wunschnetto-rechner", "Wunschnetto-Rechner — Brutto aus Netto berechnen", "Aus dem gewünschten Netto das nötige Brutto berechnen — mit Lohnsteuer und Sozialabgaben 2026. Kostenlos, sofort, ohne Anmeldung."),
};

/** Beispieltabelle aus der echten Funktion (Steuerklasse I, kinderlos
    über 23, keine Kirchensteuer) — keine hartcodierten Zahlen. */
const BEISPIELE = [1500, 2000, 2500, 2871.09, 3000, 3500].map((netto) => ({
  netto,
  brutto: wunschnetto({ netto, steuerklasse: "1", kirchensteuer: 0, kinderlos: true }).brutto,
}));

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: "Startseite", href: "/" },
          { label: "Arbeit & Gehalt", href: "/kategorien" },
          { label: "Wunschnetto-Rechner" },
        ]}
      />

      <div className="mt-4">
        <span className="inline-block rounded-full bg-gold-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold-600 dark:text-gold-400">
          Arbeit & Gehalt
        </span>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
          Wunschnetto-Rechner
        </h1>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Aktualisiert 16.12.2026", "Kostenlos", "Ohne Anmeldung"].map((b) => (
            <span
              key={b}
              className="rounded-full border border-navy-900/15 px-3 py-1 text-xs font-semibold text-navy-900/70 dark:border-white/15 dark:text-white/70"
            >
              {b}
            </span>
          ))}
        </div>
      </div>

      <p className="mt-5 text-base leading-relaxed text-navy-900/75 dark:text-white/75">
        Sie wissen, welches Netto Sie monatlich brauchen — aber welches
        Brutto müssen Sie dafür vereinbaren? Der Wunschnetto-Rechner dreht
        die übliche Rechnung um: Wunschnetto und Steuerklasse eingeben, und
        Sie sehen sofort das nötige Bruttogehalt pro Monat und pro Jahr,
        inklusive aller Abzüge. Ideal vor einer Gehaltsverhandlung oder
        einem Jobwechsel.
      </p>

      <div className="mt-5">
        <WunschnettoTool />
      </div>

      <div className="mt-10 space-y-10">
        <section aria-labelledby="so-funktioniert">
          <h2 id="so-funktioniert" className="text-2xl font-bold">
            So funktioniert der Wunschnetto-Rechner
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Eine direkte Formel von Netto zu Brutto gibt es nicht, weil
            Lohnsteuer und Sozialabgaben selbst vom Brutto abhängen. Der
            Rechner kehrt deshalb unsere Brutto-Netto-Berechnung nach dem
            amtlichen Programmablaufplan 2026 des BMF um: Er prüft
            Bruttogehälter so lange, bis Ihr Wunschnetto erreicht ist, und
            zeigt das Brutto, das dafür nötig ist — auf den Cent
            genau. Eingerechnet sind Rentenversicherung (9,30 %),
            Arbeitslosenversicherung (1,30 %), Krankenversicherung
            (8,75 % inkl. durchschnittlichem Zusatzbeitrag 2026 von
            2,9 %), Pflegeversicherung (1,80 %, kinderlos ab 23 Jahren
            2,40 %, Sachsen 2,30 %), die Lohnsteuer je Steuerklasse mit
            Vorsorgepauschale sowie Solidaritätszuschlag und
            Kirchensteuer, falls sie bei Ihnen anfallen.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Die Gegenrichtung — vom Brutto zum Netto — rechnet unser{" "}
            <Link href="/rechner/brutto-netto-rechner" className="font-semibold underline hover:text-gold-600 dark:hover:text-gold-300">
              Brutto-Netto-Rechner 2026
            </Link>
            . Was Ihr Gehalt pro Stunde wert ist, zeigt der{" "}
            <Link href="/rechner/stundenlohnrechner" className="font-semibold underline hover:text-gold-600 dark:hover:text-gold-300">
              Stundenlohnrechner
            </Link>
            , und Ihre Arbeitszeit aus Beginn, Ende und Pause der{" "}
            <Link href="/rechner/arbeitszeitrechner" className="font-semibold underline hover:text-gold-600 dark:hover:text-gold-300">
              Arbeitszeitrechner
            </Link>
            .
          </p>
        </section>

        <section aria-labelledby="beispiel">
          <h2 id="beispiel" className="text-2xl font-bold">
            Beispiel: Welches Brutto brauchen Sie für Ihr Wunschnetto?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Steuerklasse I, kinderlos über 23, keine Kirchensteuer, Werte
            2026 — berechnet mit derselben Funktion wie oben im Rechner:
          </p>
          <div className="mt-3 overflow-x-auto">
            <table className="num w-full min-w-[420px] text-sm">
              <thead>
                <tr className="border-b border-navy-900/15 text-left dark:border-white/15">
                  <th className="py-2 pr-3 font-bold">Wunschnetto / Monat</th>
                  <th className="py-2 pr-3 font-bold">Nötiges Brutto / Monat</th>
                  <th className="py-2 font-bold">Nötiges Brutto / Jahr</th>
                </tr>
              </thead>
              <tbody>
                {BEISPIELE.map((b) => (
                  <tr key={b.netto} className="border-b border-navy-900/10 dark:border-white/10">
                    <td className="py-2 pr-3">{fmtEUR(b.netto)} €</td>
                    <td className="py-2 pr-3 font-semibold">{fmtEUR(b.brutto)} €</td>
                    <td className="py-2">{fmtEUR(b.brutto * 12)} €</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Kontrolle: 4.500 € brutto ergeben in dieser Konstellation
            genau 2.871,09 € netto — der Rechner findet aus 2.871,09 €
            Wunschnetto also wieder 4.500,00 € brutto. In Steuerklasse III
            fällt das nötige Brutto niedriger aus, in Klasse V höher,
            weil die Lohnsteuer anders verteilt wird.
          </p>
        </section>

        <Faq items={FAQ_WUNSCHNETTO} />

        <SourcesBlock
          sources={[
            { label: "§ 32a EStG — Einkommensteuertarif 2026", href: "https://www.gesetze-im-internet.de/estg/__32a.html" },
            { label: "BMF — Programmablaufplan 2026 (Anlage 1) für die maschinelle Lohnsteuerberechnung", href: "https://www.bundesfinanzministerium.de/Datenportal/Daten/frei-nutzbare-produkte/Anwendungen/Programmablaufplan-2026/Programmablaufplan-2026-Anlage1.pdf?__blob=publicationFile&v=3" },
            { label: "BMF-Schreiben: Vorsorgepauschale im Lohnsteuerabzugsverfahren ab 2026 (14.08.2025)" },
            { label: "Sozialversicherungsrechengrößen-Verordnung 2026 (Beitragsbemessungsgrenzen)" },
            { label: "Durchschnittlicher Zusatzbeitrag 2026: 2,9 % (Bekanntmachung des BMG, BAnz AT 10.11.2025 B7)" },
          ]}
          reviewerNote="Umkehrung der Brutto-Netto-Berechnung nach dem amtlichen Programmablaufplan 2026 des BMF (Anlage 1, Stand 12.11.2025) inkl. Vorsorgepauschale; es wird das Brutto auf den Cent gesucht, mit dem das Wunschnetto auf den Cent genau erreicht wird. Annahmen: gesetzlich versichert, Zusatzbeitrag 2,9 % (Durchschnitt), keine ELStAM-Freibeträge, keine Kirchensteuer-Kappung. Geprüft am 16.12.2026."
        />

        <RelatedCalculators
          currentSlug="wunschnetto-rechner"
          slugs={["brutto-netto-rechner", "stundenlohnrechner", "arbeitszeitrechner"]}
        />
      </div>
    </div>
  );
}
