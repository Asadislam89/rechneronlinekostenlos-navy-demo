import type { Metadata } from "next";
import Link from "next/link";
import TeilzeitTool from "./tool";
import { Breadcrumb, RelatedCalculators, SourcesBlock } from "@/components/CalcShell";
import { FAQ_TEILZEIT, SITE, socialMeta } from "@/lib/data";
import { fmtEUR, teilzeit } from "@/lib/calc";

export const metadata: Metadata = {
  title: { absolute: "Teilzeitrechner 2027 – Gehalt & Netto in Teilzeit" },
  description:
    "Teilzeitrechner: Aus Vollzeit-Brutto und Stunden das Teilzeitgehalt berechnen — Brutto und Netto im Vergleich, mit Minijob-Grenze und Midijob-Beiträgen 2026/2027. Kostenlos, ohne Anmeldung.",
  keywords: ["teilzeitrechner", "teilzeit gehalt berechnen", "teilzeit netto", "midijob rechner"],
  alternates: { canonical: `${SITE.url}/rechner/teilzeitrechner` },
  ...socialMeta("/rechner/teilzeitrechner", "Teilzeitrechner — Gehalt & Netto in Teilzeit", "Teilzeit-Brutto und Netto aus Vollzeitgehalt und Stunden berechnen, mit Minijob- und Midijob-Check."),
};

const BEISPIEL = teilzeit({
  vollBrutto: 4500, vollStunden: 40, teilStunden: 30,
  steuerklasse: "1", kirchensteuer: 0, kinderlos: true, jahr: 2026,
});
const MIDI_BEISPIEL = teilzeit({
  vollBrutto: 2000, vollStunden: 40, teilStunden: 20,
  steuerklasse: "1", kirchensteuer: 0, kinderlos: false, jahr: 2026,
});

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <Breadcrumb items={[
        { label: "Startseite", href: "/" },
        { label: "Arbeit & Gehalt", href: "/kategorien" },
        { label: "Teilzeitrechner" },
      ]} />
      <div className="mt-4">
        <span className="inline-block rounded-full bg-gold-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold-600 dark:text-gold-400">Arbeit & Gehalt</span>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">Teilzeitrechner</h1>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Aktualisiert 21.12.2026", "Kostenlos", "Ohne Anmeldung", `Autor: ${SITE.autor}`].map((b) => (
            <span key={b} className="rounded-full border border-navy-900/15 px-3 py-1 text-xs font-semibold text-navy-900/70 dark:border-white/15 dark:text-white/70">{b}</span>
          ))}
        </div>
      </div>

      <h2 className="mt-6 text-xl font-bold">Kurz erklärt</h2>
      <p className="mt-2 text-base leading-relaxed text-navy-900/75 dark:text-white/75">
        Der Teilzeitrechner zeigt, was von Ihrem Vollzeitgehalt übrig bleibt, wenn Sie die
        Stunden reduzieren: Er rechnet das Brutto anteilig auf Ihre Teilzeitstunden um und
        ermittelt daraus das Netto — inklusive Lohnsteuer, Sozialabgaben, Minijob-Grenze und
        reduzierter Midijob-Beiträge. Vollzeit und Teilzeit stehen nebeneinander, damit Sie die
        Differenz sofort sehen.
      </p>

      <div className="mt-5"><TeilzeitTool /></div>

      <div className="mt-10 space-y-10">
        <section aria-labelledby="so-wird-gerechnet">
          <h2 id="so-wird-gerechnet" className="text-2xl font-bold">So wird gerechnet</h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            <p><strong>Teilzeit-Brutto = Vollzeit-Brutto × Teilzeitstunden ÷ Vollzeitstunden.</strong> Das Netto kommt aus unserer Brutto-Netto-Berechnung nach dem amtlichen Programmablaufplan 2026 des BMF (2027: Vorschau mit den Sozialabgaben-Werten 2027, Lohnsteuer noch nach PAP 2026).</p>
            <p>Liegt das Teilzeit-Brutto bei höchstens 603 € (2026) bzw. 633 € (2027), ist es ein <strong>Minijob</strong>: keine normalen Arbeitnehmer-Abzüge, der Arbeitgeber zahlt Pauschalen an die Minijob-Zentrale.</p>
            <p>Zwischen 603,01 € und 2.000 € (2026) gilt der <strong>Übergangsbereich (Midijob)</strong> nach § 20 Abs. 2 und 2a SGB IV. Ihr Sozialbeitrag wird von einer verminderten beitragspflichtigen Einnahme berechnet: BE = [2.000 ÷ (2.000 − G)] × (AE − G), mit G = Minijob-Grenze und AE = Ihr Entgelt. Für den Gesamtbeitrag gilt BE = F × G + ([2.000 ÷ (2.000 − G)] − [G ÷ (2.000 − G)] × F) × (AE − G) mit Faktor F = 0,6619 (2026, amtlich bekannt gegeben) bzw. vorläufig 0,6619 (2027, Vorschau — Wert 2026 fortgeschrieben, amtliche Bekanntgabe durch das BMAS steht noch aus).</p>
            <p>Über 2.000 € fallen die normalen Sozialabgaben auf das volle Brutto an. Verwandte Rechner: <Link href="/rechner/brutto-netto-rechner" className="font-semibold underline">Brutto-Netto-Rechner</Link>, <Link href="/rechner/stundenlohnrechner" className="font-semibold underline">Stundenlohnrechner</Link> und <Link href="/rechner/urlaubsanspruch-teilzeit" className="font-semibold underline">Urlaubsanspruch Teilzeit</Link>.</p>
          </div>
        </section>

        <section aria-labelledby="beispiel">
          <h2 id="beispiel" className="text-2xl font-bold">Rechenbeispiel Schritt für Schritt</h2>
          <ol className="num mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            <li>Vollzeit: 4.500,00 € brutto bei 40 Stunden, Steuerklasse I, kinderlos → {fmtEUR(BEISPIEL.voll.netto)} € netto.</li>
            <li>Teilzeit-Anteil: 30 ÷ 40 = 75 %.</li>
            <li>Teilzeit-Brutto: 4.500,00 € × 75 % = {fmtEUR(BEISPIEL.teil.brutto)} €.</li>
            <li>Abzüge Teilzeit: Sozialabgaben {fmtEUR(BEISPIEL.teil.svArbeitnehmer)} € und Steuern {fmtEUR(BEISPIEL.teil.steuer)} €.</li>
            <li>Teilzeit-Netto: {fmtEUR(BEISPIEL.teil.brutto)} € − {fmtEUR(BEISPIEL.teil.svArbeitnehmer)} € − {fmtEUR(BEISPIEL.teil.steuer)} € = <strong>{fmtEUR(BEISPIEL.teil.netto)} €</strong>. Sie verdienen {fmtEUR(BEISPIEL.differenzBrutto)} € brutto weniger, aber nur {fmtEUR(BEISPIEL.differenzNetto)} € netto weniger.</li>
            <li>Midijob-Beispiel: 2.000 € Vollzeit (40 Std.) → 20 Std. = {fmtEUR(MIDI_BEISPIEL.teil.brutto)} € brutto, beitragspflichtige Einnahme für Ihren Anteil {fmtEUR(MIDI_BEISPIEL.teil.beArbeitnehmer ?? 0)} €, Netto {fmtEUR(MIDI_BEISPIEL.teil.netto)} €.</li>
          </ol>
        </section>

        <section aria-labelledby="faq-titel">
          <h2 id="faq-titel" className="text-2xl font-bold">Häufige Fragen (FAQ)</h2>
          <div className="mt-4 space-y-5">
            {FAQ_TEILZEIT.map((f) => (
              <div key={f.q}>
                <h3 className="font-bold">{f.q}</h3>
                <p className="mt-1 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <SourcesBlock
          sources={[
            { label: "Minijob-Zentrale — Der Midijob (Übergangsbereich 603,01–2.000 €)", href: "https://www.minijob-zentrale.de/DE/die-minijobs/midijob/detailseite" },
            { label: "Minijob-Zentrale — Minijob mit Verdienstgrenze (603 € ab 01.01.2026)", href: "https://www.minijob-zentrale.de/DE/die-minijobs/minijob-mit-verdienstgrenze/detailseite" },
            { label: "§ 20 SGB IV — Aufbringung der Mittel, Übergangsbereich (Formeln, Faktor F)" },
            { label: "BMAS-Bekanntmachung: Gesamtbeitragssatz 2026 42,3 %, Faktor F 0,6619 (BAnz AT 18.12.2025 B5)" },
            { label: "BMF — Programmablaufplan 2026 für die Lohnsteuerberechnung" },
          ]}
          reviewerNote={`Autor: ${SITE.autor}. Geprüft am 21.12.2026. Faktor F 2027 (0,6619) ist eine Vorschau, die amtliche Bekanntgabe steht noch aus. Unverbindliche Berechnung, keine Steuer- oder Rechtsberatung.`}
        />
        <RelatedCalculators currentSlug="teilzeitrechner" slugs={["brutto-netto-rechner", "stundenlohnrechner", "urlaubsanspruch-teilzeit", "arbeitszeitrechner"]} />
      </div>
    </div>
  );
}
