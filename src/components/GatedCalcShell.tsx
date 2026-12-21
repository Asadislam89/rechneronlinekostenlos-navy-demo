import type { ReactNode } from "react";
import { Breadcrumb, RelatedCalculators, SourcesBlock } from "@/components/CalcShell";
import { SITE, type FaqItem } from "@/lib/data";

/**
 * Gemeinsame Hülle für die neuen Rechner 3–8 (Demo 21.12.2026).
 * Approval-Gate: Seiten sind noindex,follow (Metadata der Seite),
 * nicht in Sitemap/Menü/Startseite — bis Claude Green.
 * Schema: nur BreadcrumbList (aus Breadcrumb), FAQ ohne FAQPage-Schema.
 */
export const inputCls =
  "mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 text-lg font-semibold outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900";

/** Deutsche Fehlermeldung statt Ergebnis 0 bei ungültiger Eingabe. */
export function FehlerBox({ fehler }: { fehler: string }) {
  return (
    <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-200">
      {fehler}
    </p>
  );
}

export function ToolBox({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm sm:p-6 dark:border-white/10 dark:bg-navy-850">
      {children}
    </div>
  );
}

export function ResultBox({ label, main, sub }: { label: string; main: string; sub?: string }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-navy-900 px-5 pb-5 pt-6 text-white dark:bg-navy-950">
      <span className="tick-line-light -mx-5 -mt-6 mb-4 block" aria-hidden="true" />
      <h2 className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#A3B8D5]">{label}</h2>
      <p className="num mt-2 text-3xl font-extrabold sm:text-4xl">{main}</p>
      {sub ? <p className="num mt-1 text-sm text-[#B3CFE5]">{sub}</p> : null}
    </div>
  );
}

export function Rows({ rows }: { rows: [string, string, boolean?][] }) {
  return (
    <table className="num mt-4 w-full text-sm">
      <tbody>
        {rows.map(([k, v, bold]) => (
          <tr key={k} className={bold ? "font-bold" : ""}>
            <td className="py-1.5 pr-2">{k}</td>
            <td className="py-1.5 text-right font-semibold">{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export interface GatedPageProps {
  slug: string;
  category: string;
  h1: string;
  kurz: string;
  tool: ReactNode;
  formel: ReactNode;
  beispiel: ReactNode;
  faq: FaqItem[];
  sources: { label: string; href?: string }[];
  reviewerNote: string;
  related: string[];
}

export function GatedCalcPage(p: GatedPageProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <Breadcrumb items={[
        { label: "Startseite", href: "/" },
        { label: p.category, href: "/kategorien" },
        { label: p.h1 },
      ]} />
      <div className="mt-4">
        <span className="inline-block rounded-full bg-gold-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold-600 dark:text-gold-400">{p.category}</span>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">{p.h1}</h1>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Aktualisiert 21.12.2026", "Kostenlos", "Ohne Anmeldung", `Autor: ${SITE.autor}`].map((b) => (
            <span key={b} className="rounded-full border border-navy-900/15 px-3 py-1 text-xs font-semibold text-navy-900/70 dark:border-white/15 dark:text-white/70">{b}</span>
          ))}
        </div>
      </div>

      <h2 className="mt-6 text-xl font-bold">Kurz erklärt</h2>
      <p className="mt-2 text-base leading-relaxed text-navy-900/75 dark:text-white/75">{p.kurz}</p>

      <div className="mt-5">{p.tool}</div>

      <div className="mt-10 space-y-10">
        <section aria-labelledby="so-wird-gerechnet">
          <h2 id="so-wird-gerechnet" className="text-2xl font-bold">So wird gerechnet</h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">{p.formel}</div>
        </section>
        <section aria-labelledby="beispiel">
          <h2 id="beispiel" className="text-2xl font-bold">Rechenbeispiel Schritt für Schritt</h2>
          <div className="num mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">{p.beispiel}</div>
        </section>
        <section aria-labelledby="faq-titel">
          <h2 id="faq-titel" className="text-2xl font-bold">Häufige Fragen (FAQ)</h2>
          <div className="mt-4 space-y-5">
            {p.faq.map((f) => (
              <div key={f.q}>
                <h3 className="font-bold">{f.q}</h3>
                <p className="mt-1 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
        <SourcesBlock sources={p.sources} reviewerNote={p.reviewerNote} />
        <RelatedCalculators currentSlug={p.slug} slugs={p.related} />
      </div>
    </div>
  );
}
