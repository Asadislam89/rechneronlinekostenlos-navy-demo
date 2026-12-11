import type { Metadata } from "next";
import { Breadcrumb } from "@/components/CalcShell";
import { AllCalculatorsGrid } from "@/components/CalcShell";
import { CATEGORIES, SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Alle Rechner im Überblick",
  description:
    "Alle kostenlosen Online-Rechner von RechnerOnlineKostenlos auf einen Blick — ohne Anmeldung, direkt im Browser.",
  alternates: { canonical: `${SITE.url}/alle-rechner` },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[{ label: "Startseite", href: "/" }, { label: "Alle Rechner" }]}
      />
      <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">Alle Rechner im Überblick</h1>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-navy-900/75 dark:text-white/75">
        Alle kostenlosen Online-Rechner von RechnerOnlineKostenlos auf einen
        Blick — ohne Anmeldung, direkt im Browser.
      </p>

      <div className="mt-8">
        <AllCalculatorsGrid />
      </div>

      <h2 className="mt-12 text-2xl font-bold">Alle Rechner auf einen Blick</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-navy-900/15 text-left dark:border-white/15">
              <th className="py-2 pr-3">Rechner</th>
              <th className="py-2 pr-3">Wofür?</th>
              <th className="py-2">Kategorie</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-navy-900/10 dark:border-white/10">
              <td className="py-2 pr-3 font-semibold"><a href="/rechner/brutto-netto-rechner-2026" className="underline hover:text-gold-600 dark:hover:text-gold-300">Brutto-Netto-Rechner 2026</a></td>
              <td className="py-2 pr-3">Gehalt</td>
              <td className="py-2">Arbeit & Gehalt</td>
            </tr>
            <tr className="border-b border-navy-900/10 dark:border-white/10">
              <td className="py-2 pr-3 font-semibold"><a href="/rechner/prozentrechner" className="underline hover:text-gold-600 dark:hover:text-gold-300">Prozentrechner</a></td>
              <td className="py-2 pr-3">Prozent & Rabatt</td>
              <td className="py-2">Prozent & Rabatt</td>
            </tr>
            <tr className="border-b border-navy-900/10 dark:border-white/10">
              <td className="py-2 pr-3 font-semibold"><a href="/rechner/mehrwertsteuer-rechner" className="underline hover:text-gold-600 dark:hover:text-gold-300">Mehrwertsteuer-Rechner</a></td>
              <td className="py-2 pr-3">MwSt 19 % / 7 %</td>
              <td className="py-2">Steuern & MwSt</td>
            </tr>
            <tr className="border-b border-navy-900/10 dark:border-white/10">
              <td className="py-2 pr-3 font-semibold"><a href="/rechner/arbeitszeitrechner" className="underline hover:text-gold-600 dark:hover:text-gold-300">Arbeitszeitrechner</a></td>
              <td className="py-2 pr-3">Arbeitszeit</td>
              <td className="py-2">Arbeit & Gehalt</td>
            </tr>
            <tr className="border-b border-navy-900/10 dark:border-white/10">
              <td className="py-2 pr-3 font-semibold"><a href="/rechner/stundenlohnrechner" className="underline hover:text-gold-600 dark:hover:text-gold-300">Stundenlohnrechner</a></td>
              <td className="py-2 pr-3">Stundenlohn</td>
              <td className="py-2">Arbeit & Gehalt</td>
            </tr>
            <tr className="border-b border-navy-900/10 dark:border-white/10">
              <td className="py-2 pr-3 font-semibold"><a href="/rechner/taschenrechner-online" className="underline hover:text-gold-600 dark:hover:text-gold-300">Taschenrechner online</a></td>
              <td className="py-2 pr-3">Mathe</td>
              <td className="py-2">Mathe & Alltag</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mt-8 text-center text-xs leading-relaxed text-navy-900/55 dark:text-white/55">
        Stand: {SITE.updated}. Alle Ergebnisse sind unverbindliche Richtwerte.
      </p>
      <p className="mt-4 text-xs">
        Kategorien:{" "}
        {CATEGORIES.map((c) => c.name).join(" · ")}
      </p>
    </div>
  );
}
