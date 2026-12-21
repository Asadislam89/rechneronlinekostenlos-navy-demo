import type { Metadata } from "next";
import Tool from "./tool";
import { GatedCalcPage } from "@/components/GatedCalcShell";
import { SITE, socialMeta } from "@/lib/data";
import { einkommensteuer, fmtEUR } from "@/lib/calc";

export const metadata: Metadata = {
  title: { absolute: "Einkommensteuerrechner 2027 – Steuer berechnen" },
  description: "Einkommensteuer 2026 berechnen: Tarif nach § 32a EStG, Grund- und Splittingtarif, Solidaritätszuschlag und Kirchensteuer. Kostenlos, ohne Anmeldung.",
  alternates: { canonical: `${SITE.url}/rechner/einkommensteuerrechner` },
  robots: { index: false, follow: true },
  ...socialMeta("/rechner/einkommensteuerrechner", "Einkommensteuerrechner — Steuer berechnen", "Einkommensteuer nach § 32a EStG mit Splitting, Soli und Kirchensteuer."),
};
const B = einkommensteuer(60000, false, 0);
const BS = einkommensteuer(60000, true, 0);
export default function Page() {
  return <GatedCalcPage slug="einkommensteuerrechner" category="Steuern & MwSt" h1="Einkommensteuerrechner"
    kurz="Dieser Rechner ermittelt Ihre Einkommensteuer aus dem zu versteuernden Einkommen — also dem Betrag, der nach allen Abzügen übrig bleibt. Er nutzt den Tarif 2026 nach § 32a EStG, wahlweise den Splittingtarif für Ehepaare, und zeigt Solidaritätszuschlag, Kirchensteuer, Durchschnitts- und Grenzsteuersatz."
    tool={<Tool />}
    formel={<>
      <p><strong>Steuer = Tarifformel § 32a EStG auf das zu versteuernde Einkommen (zvE), abgerundet auf volle Euro.</strong> Bis zum Grundfreibetrag 12.348 € (2026) fällt keine Steuer an, danach steigt der Satz von 14 % progressiv auf 42 % ab 69.879 € und 45 % ab 277.826 €.</p>
      <p>Beim <strong>Splittingtarif</strong> (§ 32a Abs. 5 EStG) wird das gemeinsame Einkommen halbiert, die Steuer auf die Hälfte berechnet und verdoppelt. Der <strong>Solidaritätszuschlag</strong> beträgt 5,5 % der Steuer, aber erst oberhalb der Freigrenze 20.350 € (Splitting 40.700 €), mit Milderung von 11,9 % des Überschusses. Kirchensteuer: 8 % in Bayern und Baden-Württemberg, sonst 9 % der Einkommensteuer.</p>
      <p>Für 2027 ist der amtliche Tarif noch nicht bekannt gegeben — der Rechner zeigt 2027 als Vorschau mit dem Tarif 2026, ohne Entwurfswerte.</p>
    </>}
    beispiel={<ol className="list-decimal space-y-2 pl-5">
      <li>Zu versteuerndes Einkommen: 60.000 €, Einzelveranlagung, keine Kirchensteuer.</li>
      <li>Tarif § 32a EStG 2026 auf 60.000 € = <strong>{fmtEUR(B.steuer)} €</strong> Einkommensteuer.</li>
      <li>Soli: Steuer unter der Freigrenze 20.350 €, also {fmtEUR(B.soli)} €.</li>
      <li>Durchschnittssatz: {fmtEUR(B.steuer)} ÷ 60.000 = 23,72 %. Grenzsteuersatz ca. 38 % — der nächste Euro wird höher besteuert als der Durchschnitt.</li>
      <li>Zum Vergleich Splittingtarif bei 60.000 € gemeinsam: nur {fmtEUR(BS.steuer)} € Steuer.</li>
    </ol>}
    faq={[
      { q: "Was ist das zu versteuernde Einkommen?", a: "Das zvE ist Ihr Einkommen nach Abzug von Werbungskosten, Sonderausgaben, Vorsorgeaufwendungen und Freibeträgen. Es steht in Ihrem Steuerbescheid und ist deutlich niedriger als Ihr Bruttogehalt." },
      { q: "Wie hoch ist der Grundfreibetrag 2026?", a: "12.348 € bei Einzelveranlagung und 24.696 € beim Splittingtarif. Bis zu diesem zu versteuernden Einkommen fällt keine Einkommensteuer an." },
      { q: "Was ist der Unterschied zwischen Grenz- und Durchschnittssatz?", a: "Der Durchschnittssatz ist Steuer geteilt durch Einkommen. Der Grenzsteuersatz gilt für den nächsten zusätzlichen Euro und ist bei progressivem Tarif immer höher als der Durchschnitt." },
      { q: "Muss ich noch Solidaritätszuschlag zahlen?", a: "Nur wenn Ihre Einkommensteuer über 20.350 € liegt (Splitting 40.700 €). Darüber greift zuerst die Milderungszone mit 11,9 % des Überschusses, die vollen 5,5 % erst deutlich später." },
      { q: "Gilt der Rechner auch für 2027?", a: "Als Vorschau ja: Der amtliche Tarif 2027 ist noch nicht bekannt gegeben, deshalb rechnet die 2027-Ansicht mit dem Tarif 2026. Entwurfszahlen werden nicht verwendet." },
    ]}
    sources={[
      { label: "§ 32a EStG — Einkommensteuertarif (gesetze-im-internet.de)", href: "https://www.gesetze-im-internet.de/estg/__32a.html" },
      { label: "Solidaritätszuschlaggesetz — Freigrenze und Milderung (§ 3, § 4 SolZG)" },
    ]}
    reviewerNote={`Autor: ${SITE.autor}. Geprüft am 21.12.2026. Unverbindliche Berechnung, keine Steuer- oder Rechtsberatung.`}
    related={["brutto-netto-rechner", "wunschnetto-rechner", "mehrwertsteuer-rechner", "teilzeitrechner"]} />;
}
