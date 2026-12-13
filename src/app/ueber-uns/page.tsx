import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/CalcShell";
import { CALCULATORS, SITE, socialMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Über RechnerOnlineKostenlos — kostenlose Online-Rechner für den Alltag, direkt im Browser, ohne Anmeldung.",
  alternates: { canonical: `${SITE.url}/ueber-uns` },
  ...socialMeta("/ueber-uns", "Über uns", "Über RechnerOnlineKostenlos — kostenlose Online-Rechner für den Alltag, direkt im Browser, ohne Anmeldung."),
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[{ label: "Startseite", href: "/" }, { label: "Über uns" }]}
      />
      <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">Über uns</h1>
      <p className="mt-4 text-base leading-relaxed text-navy-900/80 dark:text-white/80">
        RechnerOnlineKostenlos ist eine Sammlung kostenloser Online-Rechner für
        den Alltag: vom Brutto-Netto-Rechner über den Prozentrechner bis zum
        Taschenrechner. Alle Rechner funktionieren direkt im Browser — ohne
        Anmeldung, ohne App und ohne Installation.
      </p>

      <h2 className="mt-8 text-2xl font-bold">Was wir anbieten</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-navy-900/80 dark:text-white/80">
        {CALCULATORS.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/rechner/${c.slug}`}
              className="font-semibold underline hover:text-gold-600 dark:hover:text-gold-300"
            >
              {c.title}
            </Link>{" "}
            — {c.description}
          </li>
        ))}
      </ul>

      <h2 className="mt-8 text-2xl font-bold">Unsere Grundsätze</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-navy-900/80 dark:text-white/80">
        <p>
          <strong>Kostenlos:</strong> Alle Rechner auf dieser Website sind
          gratis und ohne Anmeldung nutzbar.
        </p>
        <p>
          <strong>Privatsphäre:</strong> Alle Berechnungen laufen in Ihrem
          Browser ab. Eingegebene Werte — zum Beispiel Ihr Gehalt — werden
          nicht an unsere Server gesendet oder gespeichert. Details finden Sie
          in unserer{" "}
          <Link href="/datenschutzerklaerung" className="underline hover:text-gold-600 dark:hover:text-gold-300">
            Datenschutzerklärung
          </Link>
          .
        </p>
        <p>
          <strong>Transparent:</strong> Jeder Rechner erklärt seine Formeln und
          Annahmen und zeigt ein durchgerechnetes Beispiel. So können Sie jedes
          Ergebnis nachvollziehen.
        </p>
        <p>
          <strong>Aktuell:</strong> Steuersätze, Beitragssätze und Freibeträge
          prüfen wir regelmäßig und passen die Rechner an neue Werte an.
        </p>
      </div>

      <h2 className="mt-8 text-2xl font-bold">Hinweis zu den Ergebnissen</h2>
      <p className="mt-3 text-sm leading-relaxed text-navy-900/80 dark:text-white/80">
        Alle Ergebnisse auf dieser Website sind unverbindliche Richtwerte. Sie
        ersetzen keine Steuerberatung und keine Lohnabrechnung. Für verbindliche
        Auskünfte wenden Sie sich bitte an Ihren Steuerberater, Ihre
        Lohnabrechnung oder die zuständigen Behörden.
      </p>

      <h2 className="mt-8 text-2xl font-bold">Kontakt</h2>
      <p className="mt-3 text-sm leading-relaxed text-navy-900/80 dark:text-white/80">
        Fragen, Anregungen oder einen Fehler gefunden? Schreiben Sie uns über
        unsere{" "}
        <Link href="/kontakt" className="underline hover:text-gold-600 dark:hover:text-gold-300">
          Kontaktseite
        </Link>{" "}
        oder per E-Mail an{" "}
        <a
          href={`mailto:${SITE.email}`}
          className="underline hover:text-gold-600 dark:hover:text-gold-300"
        >
          {SITE.email}
        </a>
        .
      </p>
    </div>
  );
}
