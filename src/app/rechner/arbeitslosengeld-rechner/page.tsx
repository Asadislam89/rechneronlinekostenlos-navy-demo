import type { Metadata } from "next";
import Tool from "./tool";
import { GatedCalcPage } from "@/components/GatedCalcShell";
import { SITE, socialMeta } from "@/lib/data";
import { alg1, fmtEUR } from "@/lib/calc";

export const metadata: Metadata = {
  title: { absolute: "Arbeitslosengeld-Rechner 2027 – ALG 1 berechnen" },
  description: "Arbeitslosengeld I berechnen: 60 % oder 67 % des Leistungsentgelts nach §§ 149, 153 SGB III, mit Steuerklasse und BBG-Deckel. Kostenlos, ohne Anmeldung.",
  alternates: { canonical: `${SITE.url}/rechner/arbeitslosengeld-rechner` },
  robots: { index: false, follow: true },
  ...socialMeta("/rechner/arbeitslosengeld-rechner", "Arbeitslosengeld-Rechner — ALG 1 berechnen", "ALG 1 nach §§ 149, 153 SGB III aus Ihrem früheren Brutto."),
};
const B = alg1(3500, "1", false, 2026);
const BK = alg1(3500, "1", true, 2026);
const K = alg1(3000, "1", false, 2026);
export default function Page() {
  return <GatedCalcPage slug="arbeitslosengeld-rechner" category="Arbeit & Gehalt" h1="Arbeitslosengeld-Rechner"
    kurz="Der Rechner schätzt Ihr Arbeitslosengeld I aus Ihrem früheren Bruttogehalt. Entscheidend ist nicht Ihr altes Netto, sondern das pauschalierte Leistungsentgelt: Davon zahlt die Agentur für Arbeit 60 Prozent, mit mindestens einem Kind 67 Prozent. Steuerklasse und Beitragsbemessungsgrenze sind dabei vollständig eingerechnet."
    tool={<Tool />}
    formel={<>
      <p><strong>Arbeitslosengeld = 60 % (mit Kind 67 %) des Leistungsentgelts</strong> (§ 149 SGB III). Das Leistungsentgelt ist das Bemessungsentgelt — Ihr durchschnittliches beitragspflichtiges Brutto der letzten 12 Monate, gedeckelt an der Beitragsbemessungsgrenze 8.450 € (2026) bzw. 8.850 € (2027) — minus pauschalierter Abzüge (§ 153 SGB III).</p>
      <p>Abzüge sind: <strong>20 % Sozialversicherungspauschale</strong>, die pauschalierte Lohnsteuer nach Ihrer Steuerklasse zum 1. Januar des Anspruchsjahres und der Solidaritätszuschlag. Kirchensteuer wird nicht abgezogen. Gerechnet wird in Tagessätzen: Jahreswerte ÷ 365 (§§ 151, 153 SGB III), Tagessatz auf Cent gerundet, ein voller Monat wird mit 30 Tagessätzen gezahlt (§ 154 SGB III).</p>
      <p>Modellrechnung: Die Lohnsteuer kommt aus unserer PAP-2026-Engine, die Agentur nutzt die amtliche Lohnsteuertabelle — kleine Abweichungen sind möglich. 2027 ist eine Vorschau.</p>
    </>}
    beispiel={<ol className="list-decimal space-y-2 pl-5">
      <li>Früheres Brutto: 3.500 € im Monat, Steuerklasse I, kein Kind, Anspruch 2026.</li>
      <li>Bemessungsentgelt pro Tag: 3.500 × 12 ÷ 365 = {fmtEUR(B.bemessungTag)} € (unter der BBG, kein Deckel).</li>
      <li>Abzüge pro Tag: 20 % SV-Pauschale = {fmtEUR(B.svPauschaleTag)} €, Lohnsteuer + Soli pauschal = {fmtEUR(B.steuerTag)} €.</li>
      <li>Leistungsentgelt pro Tag: {fmtEUR(B.bemessungTag)} − {fmtEUR(B.svPauschaleTag)} − {fmtEUR(B.steuerTag)} = {fmtEUR(B.leistungsentgeltTag)} €.</li>
      <li>Arbeitslosengeld: 60 % davon, auf Cent gerundet = <strong>{fmtEUR(B.algTag)} € pro Tag</strong>, voller Monat 30 Tagessätze = <strong>{fmtEUR(B.algMonat)} €</strong>. Mit Kind wären es 67 % = {fmtEUR(BK.algTag)} € pro Tag, {fmtEUR(BK.algMonat)} € im Monat.</li>
      <li>Kontrollfall 3.000 €, Steuerklasse I: Leistungsentgelt {fmtEUR(K.leistungsentgeltTag)} € pro Tag, davon 60 % = <strong>{fmtEUR(K.algTag)} € pro Tag</strong>, × 30 = <strong>{fmtEUR(K.algMonat)} € im Monat</strong>.</li>
    </ol>}
    faq={[
      { q: "Wie viel Arbeitslosengeld bekomme ich?", a: "60 % des pauschalierten Leistungsentgelts, mit mindestens einem Kind im Sinne des § 32 EStG 67 %. Grundlage ist Ihr beitragspflichtiges Brutto der letzten 12 Monate vor der Arbeitslosigkeit." },
      { q: "Warum ist das Leistungsentgelt nicht mein altes Netto?", a: "Die Agentur rechnet pauschal: 20 % Sozialversicherungspauschale plus pauschalierte Lohnsteuer und Soli nach § 153 SGB III. Ihr tatsächliches Netto auf der Lohnabrechnung kann davon abweichen." },
      { q: "Welche Steuerklasse zählt?", a: "Die Steuerklasse, die zu Beginn des Jahres eingetragen war, in dem Ihr Anspruch entstanden ist (§ 153 Abs. 2 SGB III). Ein späterer Klassenwechsel wirkt nur unter Bedingungen." },
      { q: "Gibt es eine Obergrenze?", a: "Ja. Das Bemessungsentgelt ist an der Beitragsbemessungsgrenze der Arbeitslosenversicherung gedeckelt: 8.450 € im Monat 2026 und 8.850 € ab 2027." },
      { q: "Ist Arbeitslosengeld steuerpflichtig?", a: "Nein, es ist steuerfrei, unterliegt aber dem Progressionsvorbehalt: Es erhöht den Steuersatz auf Ihre übrigen Einkünfte, eine Steuererklärung ist Pflicht." },
    ]}
    sources={[
      { label: "§ 153 SGB III — Leistungsentgelt (gesetze-im-internet.de)", href: "https://www.gesetze-im-internet.de/sgb_3/__153.html" },
      { label: "§ 149 SGB III — Leistungssatz 60/67 %; § 154 SGB III — 30-Tage-Monat" },
      { label: "BMF — Programmablaufplan 2026 (Lohnsteuer-Pauschalierung)" },
    ]}
    reviewerNote={`Autor: ${SITE.autor}. Geprüft am 21.12.2026. Unverbindliche Berechnung, keine Steuer- oder Rechtsberatung.`}
    related={["brutto-netto-rechner", "teilzeitrechner", "rentenrechner", "stundenlohnrechner"]} />;
}
