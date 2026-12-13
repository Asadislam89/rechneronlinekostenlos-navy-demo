import type { Metadata } from "next";
import { Breadcrumb } from "@/components/CalcShell";
import { AllCalculatorsGrid } from "@/components/CalcShell";
import { CALCULATORS, CATEGORIES, SITE, calcUrl, socialMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Alle Rechner im Überblick",
  description:
    "Alle kostenlosen Online-Rechner von RechnerOnlineKostenlos auf einen Blick — ohne Anmeldung, direkt im Browser.",
  alternates: { canonical: `${SITE.url}/alle-rechner` },
  ...socialMeta("/alle-rechner", "Alle Rechner im Überblick", "Alle kostenlosen Online-Rechner von RechnerOnlineKostenlos auf einen Blick — ohne Anmeldung, direkt im Browser."),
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
        <AllCalculatorsGrid hideAllLink />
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
            {CALCULATORS.map((c) => (
              <tr key={c.slug} className="border-b border-navy-900/10 dark:border-white/10">
                <td className="py-2 pr-3 font-semibold"><a href={calcUrl(c.slug)} className="underline hover:text-gold-600 dark:hover:text-gold-300">{c.title}</a></td>
                <td className="py-2 pr-3">{c.purpose}</td>
                <td className="py-2">{c.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-8 text-center text-xs leading-relaxed text-navy-900/75 dark:text-white/75">
        Stand: {SITE.updated}. Alle Ergebnisse sind unverbindliche Richtwerte.
      </p>
      <p className="mt-4 text-xs">
        Kategorien:{" "}
        {CATEGORIES.map((c) => c.name).join(" · ")}
      </p>
    </div>
  );
}
