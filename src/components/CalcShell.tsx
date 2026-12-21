import Link from "next/link";
import type { ReactNode } from "react";
import { arbeitszeit, bruttoNetto, evalExpr, fmtEUR, fmtNum, mwst, prozentwert, rentenSchaetzung, stundenlohn, teilzeit, urlaubTeilzeit, wunschnetto } from "@/lib/calc";

/** Live-Beispiele für die Startseiten-Karten — aus den echten Rechenfunktionen
    berechnet (keine hartcodierten Zahlen), Standardeingaben der Tools. */
function liveExample(slug: string): { main: string; sub?: string } | null {
  switch (slug) {
    case "brutto-netto-rechner": {
      const netto = bruttoNetto({ brutto: 3500, steuerklasse: "1", kirchensteuer: 0, kinderlos: false }).netto;
      return { main: `3.500 € brutto → ${fmtEUR(netto)} € netto`, sub: "Steuerklasse I · amtlicher Programmablaufplan 2026" };
    }
    case "wunschnetto-rechner": {
      const r = wunschnetto({ netto: 2500, steuerklasse: "1", kirchensteuer: 0, kinderlos: false });
      return { main: `2.500 € Wunschnetto → ${fmtEUR(r.brutto)} € brutto nötig`, sub: "Steuerklasse I · amtlicher Programmablaufplan 2026" };
    }
    case "teilzeitrechner": {
      const r = teilzeit({ vollBrutto: 4500, vollStunden: 40, teilStunden: 30, steuerklasse: "1", kirchensteuer: 0, kinderlos: true, jahr: 2026 });
      return { main: `40 → 30 Std.: ${fmtEUR(r.teil.brutto)} € brutto, ${fmtEUR(r.teil.netto)} € netto`, sub: "Aus 4.500 € Vollzeit, Steuerklasse I" };
    }
    case "urlaubsanspruch-teilzeit": {
      const r = urlaubTeilzeit({ vollTage: 5, teilTage: 3, vollAnspruch: 30, monate: 12 });
      return { main: `30 Tage Vollzeit → ${fmtNum(r.anspruchJahr, 0)} Tage bei 3 Tagen/Woche`, sub: "Gleiche 6 Wochen wie in Vollzeit" };
    }
    case "prozentrechner":
      return { main: `20 % von 250 € = ${fmtEUR(prozentwert(20, 250))} €`, sub: "Prozentwert, Prozentsatz, Rabatt & Aufschlag" };
    case "mehrwertsteuer-rechner":
      return { main: `19 % MwSt. auf 100 € = ${fmtEUR(mwst(100, 19, "netto").brutto)} € brutto`, sub: "Auch 7 % und Brutto → Netto" };
    case "arbeitszeitrechner": {
      const r = arbeitszeit("08:30", "17:00", 30, 8);
      return { main: `08:30 – 17:00 mit 30 min Pause = ${fmtNum(r.arbeitDezimal, 1)} h`, sub: `${r.arbeit} Minuten reine Arbeitszeit` };
    }
    case "stundenlohnrechner": {
      const r = stundenlohn({ monatsbrutto: 3000, wochenstunden: 40, urlaubstage: 30 });
      return { main: `3.000 € brutto → ${fmtEUR(r.stundenlohn)} €/Std.`, sub: "Bei 40 Std./Woche, 173,33 Std./Monat" };
    }
    case "rentenrechner": {
      const r = rentenSchaetzung({ geburtsjahr: 1986, bisherigeBeitragsjahre: 15, monatsbrutto: 3500, wunschalter: 67, kinderlos: false, heuteJahr: 2026 });
      return { main: `3.500 € brutto → ca. ${fmtEUR(r.bruttoWunsch)} € Rente`, sub: "Schätzung mit 67, Rentenwert 42,52 €" };
    }
    case "taschenrechner-online": {
      const v = evalExpr("1234+567-90") ?? 0;
      return { main: `1.234 + 567 − 90 = ${fmtEUR(v, 0)}`, sub: "Grundrechenarten & Prozent, direkt im Browser" };
    }
    default:
      return null;
  }
}
import { CALCULATORS, SITE, type CalculatorMeta, type FaqItem } from "@/lib/data";
import { calcBySlug, calcUrl, relatedCalculators } from "@/lib/data";
import { BookIcon, CalcIcon, CheckIcon, ChevronIcon, FormulaIcon, ShieldIcon } from "./Icons";

function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      ...(it.href ? { item: `${SITE.url}${it.href}` } : {}),
    })),
  };
  return (
    <>
      <JsonLd data={ld} />
      <nav aria-label="Brotkrumen" className="text-xs sm:text-sm">
        <ol className="flex flex-wrap items-center gap-1.5 text-navy-900/75 dark:text-white/75">
          {items.map((it, i) => (
            <li key={i} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden="true">›</span>}
              {it.href ? (
                <Link href={it.href} className="font-medium uppercase tracking-wide hover:text-gold-600 dark:hover:text-gold-300">
                  {it.label}
                </Link>
              ) : (
                <span className="font-medium uppercase tracking-wide text-navy-900 dark:text-white">
                  {it.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

export function Faq({ items, id = "faq" }: { items: FaqItem[]; id?: string }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section id={id} aria-labelledby={`${id}-titel`}>
      <JsonLd data={ld} />
      <h2 id={`${id}-titel`} className="text-2xl font-bold">
        Häufige Fragen (FAQ)
      </h2>
      <div className="mt-4 space-y-3">
        {items.map((f) => (
          <details
            key={f.q}
            className="group rounded-2xl border border-navy-900/10 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-navy-850"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold">
              {f.q}
              <span className="shrink-0 text-gold-600 transition-transform group-open:rotate-180 dark:text-gold-400">
                <ChevronIcon />
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function RelatedCalculators({ currentSlug, slugs }: { currentSlug: string; slugs?: string[] }) {
  const related = slugs
    ? slugs
        .map((s) => calcBySlug(s))
        .filter((c): c is CalculatorMeta => Boolean(c))
    : relatedCalculators(currentSlug);
  return (
    <section aria-labelledby="verwandte-titel">
      <h2 id="verwandte-titel" className="text-2xl font-bold">
        Verwandte Rechner
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {related.map((c: CalculatorMeta) => (
          <Link
            key={c.slug}
            href={calcUrl(c.slug)}
            className="group flex items-start gap-3 rounded-2xl border border-navy-900/10 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-navy-850"
          >
            <span className="text-gold-600 dark:text-gold-400">
              <CalcIcon slug={c.slug} className="h-8 w-8" />
            </span>
            <span>
              <span className="block font-semibold group-hover:text-gold-600 dark:group-hover:text-gold-300">
                {c.title}
              </span>
              <span className="mt-0.5 block text-xs leading-relaxed text-navy-900/75 dark:text-white/75">
                {c.description}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function SourcesBlock({
  sources,
  reviewerNote,
}: {
  sources: { label: string; href?: string }[];
  reviewerNote?: string;
}) {
  return (
    <section aria-labelledby="quellen-titel" className="rounded-2xl border border-navy-900/10 bg-white p-5 text-sm dark:border-white/10 dark:bg-navy-850">
      <h2 id="quellen-titel" className="text-base font-bold">
        Quellen & Prüfung
      </h2>
      <ul className="mt-3 space-y-1.5 text-navy-900/75 dark:text-white/75">
        {sources.map((s) => (
          <li key={s.label} className="flex items-start gap-2">
            <span className="mt-0.5 text-gold-600 dark:text-gold-400">
              <CheckIcon className="h-4 w-4" />
            </span>
            {s.href ? (
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline hover:text-gold-600 dark:hover:text-gold-300">
                {s.label}
              </a>
            ) : (
              <span>{s.label}</span>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs leading-relaxed text-navy-900/75 dark:text-white/75">
        Geprüft am {SITE.updated}. {reviewerNote ?? "Alle Angaben ohne Gewähr. Ergebnisse sind unverbindliche Richtwerte."}
      </p>
    </section>
  );
}

export function TrustPoints() {
  const points = [
    { icon: <ShieldIcon className="h-7 w-7" />, title: "Online-Rechner für Alltagsfragen" },
    { icon: <BookIcon className="h-7 w-7" />, title: "Anleitungen mit Beispielen" },
    { icon: <FormulaIcon className="h-7 w-7" />, title: "Rechenwege und Formeln inklusive" },
  ];
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {points.map((p) => (
        <div key={p.title} className="flex items-center gap-3">
          <span className="shrink-0 text-gold-600 dark:text-gold-400">{p.icon}</span>
          <span className="text-sm font-semibold leading-snug text-navy-900 sm:text-base dark:text-white">{p.title}</span>
        </div>
      ))}
    </div>
  );
}

export function CalculatorCard({ calc }: { calc: CalculatorMeta }) {
  const example = liveExample(calc.slug);
  const isBrutto = calc.slug === "brutto-netto-rechner";
  return (
    <Link
      href={calcUrl(calc.slug)}
      className="group relative flex flex-col overflow-hidden rounded-[20px] border border-navy-900/10 bg-white p-5 pt-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-navy-850"
    >
      <span className="tick-line absolute inset-x-0 top-0" aria-hidden="true" />
      <span className="flex items-start justify-between gap-3">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-500/15 text-gold-600 dark:text-gold-400">
          <CalcIcon slug={calc.slug} className="h-8 w-8" />
        </span>
        <span className="rounded-full bg-[#E3EDF7] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-navy-900 dark:bg-white/10 dark:text-white">
          {calc.category}
        </span>
      </span>
      <span className="mt-4 text-lg font-bold leading-snug group-hover:text-gold-600 dark:group-hover:text-gold-300">
        {calc.title}
      </span>
      <span className="mt-1.5 flex-1 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
        {calc.description}
      </span>
      {example && (
        <span className="num mt-4 block border-l-4 border-gold-500 bg-[#EAF2FA] px-3 py-2.5 text-sm font-bold text-navy-900 dark:bg-white/5 dark:text-white">
          <span className="mb-0.5 block text-[10px] font-extrabold uppercase tracking-[0.16em] text-gold-600 dark:text-gold-400">Beispiel</span>
          {example.main}
          {example.sub && (
            <span className="mt-0.5 block text-xs font-normal text-navy-900/75 dark:text-white/75">
              {example.sub}
            </span>
          )}
        </span>
      )}
      <span className="mt-4 rounded-full bg-navy-850 px-4 py-2.5 text-center text-sm font-bold text-white transition group-hover:bg-navy-800">
        {isBrutto ? "Jetzt berechnen →" : "Berechnen →"}
      </span>
    </Link>
  );
}

/** Badge oben links auf der News-Style-Karte (Startseite, Demo). */
const CARD_BADGE: Record<string, string> = {
  "brutto-netto-rechner": "2026",
  "wunschnetto-rechner": "Netto → Brutto",
  teilzeitrechner: "2026/2027",
  "urlaubsanspruch-teilzeit": "BUrlG",
  prozentrechner: "Kostenlos",
  "mehrwertsteuer-rechner": "19 % & 7 %",
  arbeitszeitrechner: "Kostenlos",
  stundenlohnrechner: "Mindestlohn 2026",
  rentenrechner: "Rentenwert 2026",
  "taschenrechner-online": "Kostenlos",
};

/** Rechner-Karte im News-Card-Stil: oben Navy-Fläche mit großem Icon +
    Badge, unten weiß mit Kategorie, Titel und Live-Beispiel. */
export function NewsStyleCard({ calc }: { calc: CalculatorMeta }) {
  const example = liveExample(calc.slug);
  return (
    <Link
      href={calcUrl(calc.slug)}
      className="group flex flex-col overflow-hidden rounded-[20px] border border-navy-900/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-navy-850"
    >
      <span className="news-visual relative flex h-36 items-center justify-center text-[#B3CFE5]">
        <CalcIcon slug={calc.slug} className="h-16 w-16" />
        <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-navy-900">
          {CARD_BADGE[calc.slug] ?? "Kostenlos"}
        </span>
        <span className="absolute bottom-3 right-3 rounded bg-[#101D3C]/85 px-2 py-0.5 text-[11px] font-bold text-white">
          Beispiel
        </span>
      </span>
      <span className="flex flex-1 flex-col p-4">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-gold-600 dark:text-gold-400">
          {calc.category}
        </span>
        <span className="mt-1 text-lg font-bold leading-snug group-hover:text-gold-600 dark:group-hover:text-gold-300">
          {calc.title}
        </span>
        <span className="mt-1.5 flex-1 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
          {calc.description}
        </span>
        {example && (
          <span className="num mt-3 block break-words border-l-4 border-gold-500 bg-[#EAF2FA] px-3 py-2.5 text-sm font-bold text-navy-900 dark:bg-white/5 dark:text-white">
            {example.main}
            {example.sub && (
              <span className="mt-0.5 block text-xs font-normal text-navy-900/75 dark:text-white/75">
                {example.sub}
              </span>
            )}
          </span>
        )}
        <span className="mt-3 text-sm font-bold text-gold-600 group-hover:underline dark:text-gold-400">
          Berechnen →
        </span>
      </span>
    </Link>
  );
}

export function AllCalculatorsGrid({ hideAllLink = false, newsStyle = false }: { hideAllLink?: boolean; newsStyle?: boolean }) {
  if (newsStyle) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CALCULATORS.map((c) => (
          <NewsStyleCard key={c.slug} calc={c} />
        ))}
        {!hideAllLink && (
          <Link
            href="/alle-rechner"
            className="group flex flex-col overflow-hidden rounded-[20px] border border-navy-900/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-navy-850"
          >
            <span className="news-visual relative flex h-36 items-center justify-center text-[#B3CFE5]">
              <svg viewBox="0 0 32 32" className="h-16 w-16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="5" y="5" width="9" height="9" rx="2" />
                <rect x="18" y="5" width="9" height="9" rx="2" />
                <rect x="5" y="18" width="9" height="9" rx="2" />
                <rect x="18" y="18" width="9" height="9" rx="2" />
              </svg>
              <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-navy-900">
                {CALCULATORS.length} Rechner
              </span>
              <span className="absolute bottom-3 right-3 rounded bg-[#101D3C]/85 px-2 py-0.5 text-[11px] font-bold text-white">
                Übersicht
              </span>
            </span>
            <span className="flex flex-1 flex-col p-4">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-gold-600 dark:text-gold-400">
                Alle Kategorien
              </span>
              <span className="mt-1 text-lg font-bold leading-snug group-hover:text-gold-600 dark:group-hover:text-gold-300">
                Alle Rechner ansehen
              </span>
              <span className="mt-1.5 flex-1 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
                Alle {CALCULATORS.length} kostenlosen Rechner auf einen Blick — kostenlos, ohne Anmeldung, direkt im Browser.
              </span>
              <span className="mt-3 text-sm font-bold text-gold-600 group-hover:underline dark:text-gold-400">
                Zur Übersicht →
              </span>
            </span>
          </Link>
        )}
      </div>
    );
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {CALCULATORS.map((c) => (
        <CalculatorCard key={c.slug} calc={c} />
      ))}
      {!hideAllLink && (
      <Link
        href="/alle-rechner"
        className="flex flex-col items-start justify-center rounded-2xl border-2 border-dashed border-gold-500/50 bg-gold-500/5 p-5 transition hover:bg-gold-500/10"
      >
        <span className="text-lg font-bold text-gold-600 dark:text-gold-400">Alle Rechner ansehen →</span>
        <span className="mt-1.5 text-sm text-navy-900/75 dark:text-white/75">
          Alle {CALCULATORS.length} kostenlosen Rechner auf einen Blick.
        </span>
      </Link>
      )}
    </div>
  );
}

export type { ReactNode };
