import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/CalcShell";
import { CALCULATORS, SITE, socialMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Ratgeber — Anleitungen zu allen Rechnern",
  description:
    "Ratgeber und Anleitungen: Brutto-Netto, Stundenlohn, Rente, Prozent, Mehrwertsteuer, Arbeitszeit und Taschenrechner — Formeln, Beispiele und häufige Fragen.",
  alternates: { canonical: `${SITE.url}/ratgeber` },
  ...socialMeta("/ratgeber", "Ratgeber — Anleitungen zu allen Rechnern", "Ratgeber und Anleitungen: Brutto-Netto, Stundenlohn, Rente, Prozent, Mehrwertsteuer, Arbeitszeit und Taschenrechner — Formeln, Beispiele und häufige Fragen."),
};

const GUIDES = [
  {
    slug: "brutto-netto-rechner-2026",
    title: "Brutto-Netto verstehen: Was bleibt vom Gehalt?",
    text: "Lohnsteuer nach § 32a EStG, Sozialabgaben 2026, Solidaritätszuschlag und Kirchensteuer — Schritt für Schritt erklärt, mit einem durchgerechneten Beispiel (4.500 € brutto, Steuerklasse I, kinderlos → 2.871,09 € netto).",
    anchor: "#so-funktioniert",
  },
  {
    slug: "prozentrechner",
    title: "Prozentrechnen leicht gemacht",
    text: "Grundwert, Prozentsatz und Prozentwert — die drei Formeln, eine Prozenttabelle und Beispiele für Rabatt und Aufschlag.",
    anchor: "#so-funktioniert",
  },
  {
    slug: "mehrwertsteuer-rechner",
    title: "Mehrwertsteuer: Netto, Brutto und der Steuersatz",
    text: "19 % oder 7 %? Wann gilt welcher Satz, wie rechnet man Netto zu Brutto und zurück — mit Vergleichstabelle.",
    anchor: "#so-funktioniert",
  },
  {
    slug: "arbeitszeitrechner",
    title: "Arbeitszeit, Pausen und Überstunden",
    text: "Was das Arbeitszeitgesetz vorschreibt: Höchstarbeitszeit, Mindestpausen und wie man Stunden in Dezimalstunden umrechnet.",
    anchor: "#so-funktioniert",
  },
  {
    slug: "stundenlohnrechner",
    title: "Stundenlohn aus dem Gehalt berechnen",
    text: "Monatsgehalt in Stundenlohn umrechnen — mit Mindestlohn-Vergleich 2026/2027 (13,90 € / 14,60 €) und Minijob-Grenze (603 €).",
    anchor: "#so-funktioniert",
  },
  {
    slug: "rentenrechner",
    title: "Gesetzliche Rente schätzen: Entgeltpunkte und Rentenwert",
    text: "Wie die Rentenformel funktioniert, was ein Entgeltpunkt 2026 wert ist (42,52 €) und wie Abschläge bei vorzeitigem Beginn wirken.",
    anchor: "#so-funktioniert",
  },
  {
    slug: "taschenrechner-online",
    title: "Schnell rechnen — mit Tastatur oder Klick",
    text: "Alle Funktionen des Taschenrechners im Überblick: Prozent, Wurzel, Quadrat, Kehrwert — und wie man mit der Tastatur rechnet.",
    anchor: "#so-funktioniert",
  },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[{ label: "Startseite", href: "/" }, { label: "Ratgeber" }]}
      />
      <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">Ratgeber</h1>
      <p className="mt-3 text-base leading-relaxed text-navy-900/75 dark:text-white/75">
        Anleitungen, Formeln und Beispiele zu allen Rechnern — damit Sie jedes
        Ergebnis nachvollziehen können. Jede Anleitung steht direkt auf der
        Seite des jeweiligen Rechners.
      </p>

      <div className="mt-8 space-y-4">
        {GUIDES.map((g) => {
          const calc = CALCULATORS.find((c) => c.slug === g.slug)!;
          return (
            <article
              key={g.slug}
              className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-navy-850"
            >
              <h2 className="text-lg font-bold">
                <Link
                  href={`/rechner/${g.slug}${g.anchor}`}
                  className="hover:text-gold-600 dark:hover:text-gold-300"
                >
                  {g.title}
                </Link>
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-900/70 dark:text-white/70">
                {g.text}
              </p>
              <p className="mt-3 text-sm font-bold">
                <Link
                  href={`/rechner/${g.slug}${g.anchor}`}
                  className="text-gold-600 hover:underline dark:text-gold-400"
                >
                  Zum {calc.title} →
                </Link>
              </p>
            </article>
          );
        })}
      </div>

      <p className="mt-8 text-center text-xs leading-relaxed text-navy-900/75 dark:text-white/75">
        Stand: {SITE.updated}. Alle Angaben ohne Gewähr.
      </p>
    </div>
  );
}
