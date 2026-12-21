import type { Metadata } from "next";
import Tool from "./tool";
import { GatedCalcPage } from "@/components/GatedCalcShell";
import { SITE, socialMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Tagerechner – Tage zwischen Daten berechnen" },
  description: "Tagerechner: Tage zwischen zwei Daten, Datum plus/minus Tage und Alter in Jahren, Monaten und Tagen berechnen. Kostenlos, ohne Anmeldung.",
  alternates: { canonical: `${SITE.url}/rechner/tagerechner` },
  robots: { index: false, follow: true },
  ...socialMeta("/rechner/tagerechner", "Tagerechner — Tage berechnen", "Tage zwischen zwei Daten inklusive Werktagen berechnen."),
};
export default function Page() {
  return <GatedCalcPage slug="tagerechner" category="Mathe & Alltag" h1="Tagerechner"
    kurz="Der Tagerechner hat drei Modi: Tage zwischen zwei Daten zählen, ein Datum plus oder minus eine Anzahl Tage verschieben und das Alter am Stichtag in Jahren, Monaten und Tagen berechnen. Schaltjahre und Monatslängen werden automatisch berücksichtigt, Werktage zählen Montag bis Freitag ohne Feiertage."
    tool={<Tool />}
    formel={<>
      <p><strong>Differenz = Enddatum − Startdatum</strong> in Kalendertagen, Schaltjahre werden automatisch berücksichtigt. Das ist die übliche Zählung für Fristen: Vom 1. bis zum 31. Januar sind es 30 Tage Differenz.</p>
      <p><strong>Inklusiv</strong> zählt beide Tage mit, also Differenz + 1 — wichtig zum Beispiel bei Urlaubszeiträumen oder Mietdauern. <strong>Werktage</strong> sind hier Montag bis Freitag inklusive beider Daten; Feiertage werden nicht abgezogen, weil sie je Bundesland verschieden sind.</p>
    </>}
    beispiel={<ol className="list-decimal space-y-2 pl-5">
      <li>Differenz: Start 1. Januar 2026, Ende 31. Januar 2026 = <strong>30 Tage</strong> = 4 Wochen und 2 Tage, inklusiv <strong>31 Tage</strong>, Werktage Mo–Fr <strong>22 Tage</strong>.</li>
      <li>Datum plus Tage: 21.12.2026 plus 30 Tage = <strong>20.01.2027</strong>. Datum minus Tage: 21.12.2026 minus 30 Tage = <strong>21.11.2026</strong>.</li>
      <li>Alter: geboren am 15.03.1990, Stichtag 21.12.2026 = <strong>36 Jahre, 9 Monate und 6 Tage</strong>.</li>
    </ol>}
    faq={[
      { q: "Wie viele Tage sind es zwischen zwei Daten?", a: "Enddatum minus Startdatum ergibt die Differenz in Kalendertagen. Wählen Sie beide Daten oben, der Rechner berücksichtigt Schaltjahre und Monatslängen automatisch." },
      { q: "Was bedeutet inklusive Zählung?", a: "Beide Tage werden mitgezählt: Vom 1. bis 31. Januar sind es inklusiv 31 Tage statt 30 Tage Differenz. Das ist bei Urlaub und Zeiträumen oft die gemeinte Zahl." },
      { q: "Werden Feiertage abgezogen?", a: "Nein. Die Werktage sind Montag bis Freitag ohne Feiertagsabzug, weil Feiertage je Bundesland verschieden sind. Für Fristen mit Feiertagen prüfen Sie zusätzlich Ihren Landeskalender." },
      { q: "Wie berechne ich ein Datum plus oder minus Tage?", a: "Modus Datum plus/minus Tage wählen, Ausgangsdatum und Tageszahl eingeben. Beispiel: 21.12.2026 plus 30 Tage ergibt den 20.01.2027, minus 30 Tage den 21.11.2026." },
      { q: "Wie alt bin ich am Stichtag?", a: "Modus Alter berechnen wählen und Geburtsdatum plus Stichtag eingeben. Beispiel: geboren 15.03.1990, Stichtag 21.12.2026 ergibt 36 Jahre, 9 Monate und 6 Tage." },
      { q: "Was passiert bei Enddatum vor Startdatum?", a: "Die Differenz wird negativ angezeigt, inklusive Zahl und Werktage bleiben positiv. So sehen Sie sofort, dass die Daten vertauscht sind." },
    ]}
    sources={[
      { label: "Kalenderrechnung nach gregorianischem Kalender (Schaltjahr-Regel), keine amtlichen Werte nötig" },
    ]}
    reviewerNote={`Autor: ${SITE.autor}. Geprüft am 21.12.2026. Unverbindliche Berechnung, keine Steuer- oder Rechtsberatung.`}
    related={["arbeitszeitrechner", "urlaubsanspruch-teilzeit", "stundenlohnrechner", "taschenrechner-online"]} />;
}
