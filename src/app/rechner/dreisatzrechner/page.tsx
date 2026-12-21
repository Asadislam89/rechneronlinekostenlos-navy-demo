import type { Metadata } from "next";
import Tool from "./tool";
import { GatedCalcPage } from "@/components/GatedCalcShell";
import { SITE, socialMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Dreisatzrechner – Dreisatz online berechnen" },
  description: "Dreisatz berechnen: proportional und umgekehrt proportional, mit Formel und Schritt-für-Schritt-Beispiel. Kostenlos, ohne Anmeldung, direkt im Browser.",
  alternates: { canonical: `${SITE.url}/rechner/dreisatzrechner` },
  robots: { index: false, follow: true },
  ...socialMeta("/rechner/dreisatzrechner", "Dreisatzrechner — online berechnen", "Proportionalen und umgekehrten Dreisatz mit Formel berechnen."),
};
export default function Page() {
  return <GatedCalcPage slug="dreisatzrechner" category="Mathe & Alltag" h1="Dreisatzrechner"
    kurz="Der Dreisatzrechner löst die klassische Verhältnisrechnung: Wenn A zu B gehört, welcher Wert X gehört dann zu C? Das geht proportional, wenn mehr auch mehr bedeutet, und umgekehrt proportional, wenn mehr weniger bedeutet — zum Beispiel bei Arbeitern und Dauer. Mit Formel und Beispiel."
    tool={<Tool />}
    formel={<>
      <p><strong>Proportional: X = B × C ÷ A.</strong> Beispiel Preis pro Menge: Doppelte Menge, doppelter Preis. Zuerst auf 1 Einheit herunterrechnen (B ÷ A), dann mit der neuen Menge C multiplizieren.</p>
      <p><strong>Umgekehrt proportional: X = A × B ÷ C.</strong> Beispiel Arbeiter und Zeit: Doppelt so viele Arbeiter brauchen halb so lange. Hier bleibt das Produkt A × B gleich.</p>
      <p>Entscheidend ist die Frage: Wird das Ergebnis größer oder kleiner, wenn C wächst? Größer heißt proportional, kleiner heißt umgekehrt proportional.</p>
    </>}
    beispiel={<ol className="list-decimal space-y-2 pl-5">
      <li>Gegeben: 5 kg Äpfel kosten 12,50 €. Gesucht: Preis für 8 kg.</li>
      <li>Preis pro Kilo: 12,50 € ÷ 5 = 2,50 €.</li>
      <li>Für 8 kg: 2,50 € × 8 = <strong>20,00 €</strong>. Formel: X = 12,50 × 8 ÷ 5 = 20,00.</li>
      <li>Umgekehrt: 4 Arbeiter brauchen 6 Stunden, 8 Arbeiter brauchen 4 × 6 ÷ 8 = <strong>3 Stunden</strong>.</li>
    </ol>}
    faq={[
      { q: "Was ist ein Dreisatz?", a: "Eine Verhältnisrechnung in drei Schritten: bekanntes Verhältnis aufschreiben, auf eine Einheit herunterrechnen und auf die gesuchte Menge hochrechnen. Er löst Aufgaben der Form: A entspricht B, was entspricht C?" },
      { q: "Wann ist der Dreisatz umgekehrt proportional?", a: "Wenn mehr von der einen Größe weniger von der anderen bedeutet, zum Beispiel mehr Arbeiter und weniger Zeit oder höhere Geschwindigkeit und kürzere Fahrzeit. Dann gilt X = A × B ÷ C." },
      { q: "Wie erkenne ich die richtige Art?", a: "Fragen Sie: Wird das Ergebnis größer, wenn die neue Menge C größer wird? Ja bedeutet proportional, nein bedeutet umgekehrt proportional." },
      { q: "Geht der Dreisatz auch mit Prozent?", a: "Ja, Prozent ist ein Verhältnis zu 100. Für reine Prozentaufgaben ist unser Prozentrechner bequemer, der Dreisatz funktioniert aber genauso." },
    ]}
    sources={[
      { label: "Verhältnisrechnung (Dreisatz) — mathematische Grundregel, keine amtlichen Werte nötig" },
    ]}
    reviewerNote={`Autor: ${SITE.autor}. Geprüft am 21.12.2026. Unverbindliche Berechnung, keine Steuer- oder Rechtsberatung.`}
    related={["prozentrechner", "taschenrechner-online", "mehrwertsteuer-rechner", "arbeitszeitrechner"]} />;
}
