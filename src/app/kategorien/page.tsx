import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, CalculatorCard } from "@/components/CalcShell";
import { CALCULATORS, CATEGORIES, SITE, categorySlug, socialMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Rechner nach Kategorien",
  description:
    "Alle Rechner nach Kategorien sortiert: Arbeit & Gehalt, Prozent & Rabatt, Steuern & MwSt, Mathe & Alltag.",
  alternates: { canonical: `${SITE.url}/kategorien` },
  ...socialMeta("/kategorien", "Rechner nach Kategorien", "Alle Rechner nach Kategorien sortiert: Arbeit & Gehalt, Prozent & Rabatt, Steuern & MwSt, Mathe & Alltag."),
};

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[{ label: "Startseite", href: "/" }, { label: "Kategorien" }]}
      />
      <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">Rechner nach Kategorien</h1>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-navy-900/75 dark:text-white/75">
        Unsere Rechner sind nach Themen sortiert — vom Gehalt über Steuern bis
        zur Alltagsmathematik. Manche Rechner stehen in zwei Kategorien.
      </p>

      <div className="mt-8 space-y-12">
        {CATEGORIES.map((cat) => {
          const calcs = CALCULATORS.filter((c) => c.categories.includes(cat.name));
          return (
            <section key={cat.name} id={categorySlug(cat.name)} aria-labelledby={`kat-${categorySlug(cat.name)}`} className="scroll-mt-24">
              <h2 id={`kat-${categorySlug(cat.name)}`} className="text-2xl font-bold">
                {cat.name}{" "}
                <span className="text-base font-semibold text-gold-600 dark:text-gold-400">
                  ({calcs.length} Rechner)
                </span>
              </h2>
              <p className="mt-1 text-sm text-navy-900/75 dark:text-white/75">{cat.description}</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {calcs.map((c) => (
                  <CalculatorCard key={c.slug} calc={c} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <p className="mt-12 text-center text-sm">
        <Link href="/alle-rechner" className="font-bold text-gold-600 hover:underline dark:text-gold-400">
          Alle Rechner im Überblick →
        </Link>
      </p>
    </div>
  );
}
