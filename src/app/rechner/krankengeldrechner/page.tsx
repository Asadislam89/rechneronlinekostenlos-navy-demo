import type { Metadata } from "next";
import Tool from "./tool";
import { GatedCalcPage } from "@/components/GatedCalcShell";
import { SITE, socialMeta } from "@/lib/data";
import { fmtEUR, krankengeld } from "@/lib/calc";

export const metadata: Metadata = {
  title: { absolute: "Krankengeldrechner 2027 – Höhe berechnen" },
  description: "Krankengeld berechnen: 70 % des Regelentgelts, höchstens 90 % des Netto nach § 47 SGB V, mit Abzügen für Rente, Arbeitslosen- und Pflegeversicherung.",
  alternates: { canonical: `${SITE.url}/rechner/krankengeldrechner` },
  robots: { index: false, follow: true },
  ...socialMeta("/rechner/krankengeldrechner", "Krankengeldrechner — Höhe berechnen", "Krankengeld nach § 47 SGB V mit Auszahlung nach Abzügen."),
};
const B = krankengeld(3500, 2800, true, 0, 2026);
export default function Page() {
  return <GatedCalcPage slug="krankengeldrechner" category="Arbeit & Gehalt" h1="Krankengeldrechner"
    kurz="Der Krankengeldrechner zeigt, was Ihre Krankenkasse nach der Entgeltfortzahlung zahlt: 70 Prozent Ihres Regelentgelts, aber höchstens 90 Prozent Ihres Netto. Abgezogen werden noch Beiträge für Rente, Arbeitslosen- und Pflegeversicherung. Brutto und Netto Ihres bisherigen Gehalts genügen für eine erste Schätzung."
    tool={<Tool />}
    formel={<>
      <p><strong>Krankengeld = 70 % des Regelentgelts, höchstens 90 % des Nettoarbeitsentgelts</strong> und höchstens das kalendertägliche Netto (§ 47 Abs. 1 SGB V). Das Regelentgelt ist Ihr regelmäßiges beitragspflichtiges Entgelt, gedeckelt an der kalendertäglichen Beitragsbemessungsgrenze: 193,75 € pro Tag 2026 (5.812,50 € ÷ 30), 212,50 € ab 2027.</p>
      <p>Vom Brutto-Krankengeld gehen Ihre Anteile ab: Rentenversicherung 9,3 %, Arbeitslosenversicherung 1,3 % und Pflegeversicherung 1,8 % (Abschlag 0,25 Punkte je Kind ab dem zweiten). Kinderlose ab 23 zahlen den Zuschlag 0,6 % (2027: 0,9 %, gebilligt) aus 80 % des begrenzten Regelentgelts. Krankenversicherungsbeitrag fällt nicht an (§ 224 SGB V). Ein Monat zählt 30 Kalendertage.</p>
      <p>Modell für festes Monatsgehalt ohne Einmalzahlungen. Verbindlich rechnet Ihre Krankenkasse aus dem Bemessungszeitraum.</p>
    </>}
    beispiel={<ol className="list-decimal space-y-2 pl-5">
      <li>Gehalt: 3.500 € brutto, 2.800 € netto, kinderlos, 2026.</li>
      <li>Regelentgelt pro Tag: 3.500 ÷ 30 = {fmtEUR(B.regelentgeltTag)} €. Davon 70 % = {fmtEUR(B.regelentgeltTag * 0.7)} €.</li>
      <li>Netto-Grenze: 2.800 ÷ 30 = {fmtEUR(B.nettoTag)} €, davon 90 % = {fmtEUR(B.nettoTag * 0.9)} €. Die 70-%-Regel ist niedriger und gilt.</li>
      <li>Brutto-Krankengeld: {fmtEUR(B.bruttoTag)} € pro Tag = {fmtEUR(B.bruttoMonat)} € im 30-Tage-Monat.</li>
      <li>Abzüge pro Tag: Rente {fmtEUR(B.rvTag)} €, Arbeitslosen {fmtEUR(B.avTag)} €, Pflege {fmtEUR(B.pvTag)} €.</li>
      <li>Auszahlung: <strong>{fmtEUR(B.auszahlungTag)} € pro Tag, {fmtEUR(B.auszahlungMonat)} € im Monat</strong>.</li>
    </ol>}
    faq={[
      { q: "Wie hoch ist das Krankengeld?", a: "70 % Ihres Regelentgelts, aber höchstens 90 % Ihres Nettoarbeitsentgelts (§ 47 SGB V). Nach Abzug von Renten-, Arbeitslosen- und Pflegeversicherung bleibt die Auszahlung etwas darunter." },
      { q: "Ab wann zahlt die Krankenkasse?", a: "In der Regel nach 6 Wochen Entgeltfortzahlung durch den Arbeitgeber, wenn Sie wegen derselben Krankheit arbeitsunfähig sind. Krankengeld gibt es höchstens 78 Wochen innerhalb von 3 Jahren für dieselbe Krankheit." },
      { q: "Warum ist die Auszahlung niedriger als 70 %?", a: "Weil aus dem Krankengeld noch Ihre Anteile zur Renten-, Arbeitslosen- und Pflegeversicherung abgehen. Nur der Krankenversicherungsbeitrag entfällt (§ 224 SGB V)." },
      { q: "Gibt es ein Höchstkrankengeld?", a: "Ja. Das Regelentgelt wird nur bis zur kalendertäglichen Beitragsbemessungsgrenze berücksichtigt: 193,75 € pro Tag 2026, also höchstens 135,63 € Brutto-Krankengeld pro Tag." },
      { q: "Ist Krankengeld steuerpflichtig?", a: "Es ist steuerfrei, unterliegt aber dem Progressionsvorbehalt und erhöht den Steuersatz auf andere Einkünfte. Eine Steuererklärung ist dann Pflicht." },
    ]}
    sources={[
      { label: "§ 47 SGB V — Höhe und Berechnung des Krankengeldes (gesetze-im-internet.de)", href: "https://www.gesetze-im-internet.de/sgb_5/__47.html" },
      { label: "§ 224 SGB V — Beitragsfreiheit bei Krankengeld; BBG KV 5.812,50 € (2026)" },
    ]}
    reviewerNote={`Autor: ${SITE.autor}. Geprüft am 21.12.2026. Unverbindliche Berechnung, keine Steuer- oder Rechtsberatung.`}
    related={["brutto-netto-rechner", "teilzeitrechner", "rentenrechner", "urlaubsanspruch-teilzeit"]} />;
}
