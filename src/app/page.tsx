import Link from "next/link";
import type { Metadata } from "next";
import { CALCULATORS, CATEGORIES, SITE, categorySlug, socialMeta } from "@/lib/data";
import { calcUrl } from "@/lib/data";
import { SearchBox } from "@/components/Header";
import { AllCalculatorsGrid } from "@/components/CalcShell";
import { CalcIcon, CheckIcon } from "@/components/Icons";
import { NewsSection } from "@/components/NewsSection";

export const metadata: Metadata = {
  title: "Kostenlose Online-Rechner für Deutschland",
  description:
    "Brutto-Netto-Rechner 2026, Stundenlohnrechner, Rentenrechner, Prozentrechner, Mehrwertsteuer-Rechner, Arbeitszeitrechner und Taschenrechner — kostenlos, ohne Anmeldung, direkt im Browser.",
  alternates: { canonical: SITE.url },
  ...socialMeta("", "Kostenlose Online-Rechner für Deutschland", "Brutto-Netto-Rechner 2026, Stundenlohnrechner, Rentenrechner, Prozentrechner, Mehrwertsteuer-Rechner, Arbeitszeitrechner und Taschenrechner — kostenlos, ohne Anmeldung, direkt im Browser."),
};

/** Organization + WebSite JSON-LD für die Startseite. */
function HomeJsonLd() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: SITE.name,
        url: SITE.url,
        logo: `${SITE.url}/og-image.png`,
      },
      {
        "@type": "WebSite",
        name: SITE.name,
        url: SITE.url,
        inLanguage: "de",
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
    />
  );
}

const POPULAR_PILLS = [
  { label: "Brutto-Netto-Rechner 2026", href: "/rechner/brutto-netto-rechner-2026", icon: "€" },
  { label: "Stundenlohnrechner", href: "/rechner/stundenlohnrechner", icon: "€" },
  { label: "Prozentrechner", href: "/rechner/prozentrechner", icon: "%" },
  { label: "Mehrwertsteuer-Rechner", href: "/rechner/mehrwertsteuer-rechner", icon: "§" },
];

export default function Home() {
  return (
    <>
      <HomeJsonLd />
      {/* HERO — Navy-Verlauf (Demo), kompakt, damit die erste Karte auf der ersten Bildschirmseite erscheint */}
      <section className="hero-navy text-white">
        <div className="hero-dots">
          <div className="mx-auto max-w-4xl px-4 py-5 text-center sm:px-6 sm:py-10 lg:py-12">
            <span className="inline-block rounded-full border border-gold-400/60 bg-gold-500/15 px-3 py-1 text-xs font-bold text-gold-400 sm:px-4 sm:py-1.5 sm:text-sm">
              {CALCULATORS.length} kostenlose Rechner · ohne Anmeldung
            </span>
            <h1 className="mt-3 text-[25px] font-extrabold leading-snug sm:text-5xl sm:mt-4 tracking-tight sm:text-5xl">
              Der richtige Rechner für jede Frage.
            </h1>
            <p className="mx-auto mt-2 max-w-2xl text-[12.5px] leading-snug sm:mt-3 sm:leading-relaxed sm:text-lg text-white/85 sm:text-lg">
              Schnell, kostenlos und ohne Anmeldung. Finden Sie den passenden
              Rechner für Lohn, Rente, Prozent, Mehrwertsteuer und Zeit.
            </p>
            <div className="mx-auto mt-4 max-w-2xl sm:mt-5">
              <SearchBox showButton placeholder="Rechner suchen … z. B. Brutto-Netto, Prozent, MwSt." />
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-1.5 sm:mt-4 sm:gap-2" aria-label="Rechner-Schnellwahl">
              {POPULAR_PILLS.map((p) => (
                <Link
                  key={p.label}
                  href={p.href}
                  className="flex min-h-11 items-center gap-1.5 rounded-full bg-white px-3 py-2 text-[13px] font-medium sm:px-3.5 sm:py-2.5 sm:text-sm text-navy-900 shadow-sm transition hover:bg-navy-850/10"
                >
                  <span className="font-bold text-gold-600" aria-hidden="true">{p.icon}</span>
                  {p.label}
                </Link>
              ))}
            </div>
            <dl className="mx-auto mt-4 grid max-w-lg grid-cols-3 divide-x divide-white/20 sm:mt-7" aria-label="Auf einen Blick">
              {[
                { v: String(CALCULATORS.length), l: "Rechner" },
                { v: "0 €", l: "Kosten" },
                { v: "100 %", l: "im Browser" },
              ].map((x) => (
                <div key={x.l} className="flex flex-col px-2">
                  <dt className="order-2 mt-0.5 block text-[11px] font-semibold uppercase tracking-wider text-[#A3B8D5]">{x.l}</dt>
                  <dd className="num order-1 text-xl font-extrabold sm:text-2xl">{x.v}</dd>
                </div>
              ))}
            </dl>
            <div className="tick-line-light mx-auto mt-4 max-w-lg sm:mt-7" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* TRUST-LEISTE (eine Zeile, Blueprint) */}
      <section className="bg-[#E3EDF7] dark:bg-navy-950">
        <p className="mx-auto max-w-7xl py-2.5 pl-4 pr-32 text-left text-[13px] sm:px-6 sm:text-center lg:px-8 font-bold sm:py-3 sm:text-sm text-navy-900 sm:px-6 lg:px-8 dark:text-white">
          Kostenlos · <span className="hidden sm:inline">Ohne Anmeldung · Kein Tracking · </span>Stand: <span className="sm:hidden">{SITE.updatedShort}</span><span className="hidden sm:inline">{SITE.updated}</span>
        </p>
      </section>

      {/* BELIEBTE RECHNER */}
      <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8" aria-labelledby="beliebt-titel">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-gold-600 dark:text-gold-400">Rechner</p>
        <h2 id="beliebt-titel" className="mt-1 text-[22px] font-bold sm:text-3xl">
          Alle Rechner im Überblick
        </h2>
        <div className="tick-line mt-3 w-40" aria-hidden="true" />
        <p className="mt-2 text-sm text-navy-900/75 dark:text-white/75">
          Alle {CALCULATORS.length} Rechner · kostenlos · ohne Anmeldung
        </p>
        <div className="mt-4 sm:mt-6">
          <AllCalculatorsGrid />
        </div>
      </section>

      {/* KATEGORIEN */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8" aria-labelledby="kategorien-titel">
        <h2 id="kategorien-titel" className="text-2xl font-bold sm:text-3xl">
          Kategorien entdecken
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={`/kategorien#${categorySlug(cat.name)}`}
              className="group rounded-[20px] border border-navy-900/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-navy-850"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-500/15 text-gold-600 dark:text-gold-400">
                <CalcIcon slug={CALCULATORS.find((c) => c.categories.includes(cat.name))?.slug ?? "taschenrechner-online"} className="h-7 w-7" />
              </span>
              <span className="mt-3 block text-lg font-bold group-hover:text-gold-600 dark:group-hover:text-gold-300">
                {cat.name}
              </span>
              <span className="mt-1 block text-sm text-navy-900/75 dark:text-white/75">
                {cat.description}
              </span>
              <span className="mt-2 block text-sm font-bold text-gold-600 dark:text-gold-400">
                {CALCULATORS.filter((c) => c.categories.includes(cat.name)).length} Rechner
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* NEWS — Dummy/Beispielansicht (V2) */}
      <NewsSection />

      {/* TRUST STRIP — Verlässliche Datenquellen */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8" aria-labelledby="quellen-titel">
        <h2 id="quellen-titel" className="text-center text-lg font-bold">
          Verlässliche Datenquellen
        </h2>
        <div className="mt-4 flex flex-col items-center justify-center gap-3 rounded-[20px] border border-navy-900/10 bg-white px-6 py-5 text-center shadow-sm sm:flex-row sm:flex-wrap sm:gap-8 dark:border-white/10 dark:bg-navy-850">
          <span className="flex items-center gap-2 text-sm">
            <CheckIcon className="h-5 w-5 text-gold-600 dark:text-gold-400" />
            <strong>BMF</strong>&nbsp;Bundesfinanzministerium
          </span>
          <span className="flex items-center gap-2 text-sm">
            <CheckIcon className="h-5 w-5 text-gold-600 dark:text-gold-400" />
            <strong>BMAS</strong>&nbsp;Bundesministerium für Arbeit und Soziales
          </span>
          <span className="flex items-center gap-2 text-sm">
            <CheckIcon className="h-5 w-5 text-gold-600 dark:text-gold-400" />
            <strong>DRV</strong>&nbsp;Deutsche Rentenversicherung
          </span>
          <span className="flex items-center gap-2 text-sm">
            <CheckIcon className="h-5 w-5 text-gold-600 dark:text-gold-400" />
            <strong>Destatis</strong>&nbsp;Statistisches Bundesamt
          </span>
        </div>
        <p className="mt-3 text-center text-xs text-navy-900/75 dark:text-white/75">
          Berechnung lokal in Ihrem Browser · kein Tracking · Aktualisiert für 2026
        </p>
      </section>

      {/* WARUM */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8" aria-labelledby="warum-titel">
        <h2 id="warum-titel" className="text-2xl font-bold sm:text-3xl">
          Warum RechnerOnlineKostenlos?
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Kostenlos", d: "Alle Rechner sind gratis und ohne Anmeldung nutzbar." },
            { t: "Sofort", d: "Ergebnisse erscheinen direkt im Browser — ohne App und ohne Installation." },
            { t: "Transparent", d: "Jede Berechnung wird Schritt für Schritt erklärt, mit Beispiel und FAQ." },
            { t: "Aktuell", d: "Steuersätze und Beitragssätze werden regelmäßig geprüft und aktualisiert." },
          ].map((x) => (
            <div key={x.t} className="rounded-[20px] border border-navy-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-navy-850">
              <h3 className="font-bold">{x.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs leading-relaxed text-navy-900/75 dark:text-white/75">
          Stand: {SITE.updated}. Alle Ergebnisse sind unverbindliche Richtwerte. Für
          verbindliche Auskünfte wenden Sie sich bitte an Ihren Steuerberater oder
          Ihre Krankenkasse. Mehr über uns:{" "}
          <Link href="/ueber-uns" className="underline hover:text-gold-600 dark:hover:text-gold-300">
            Über uns
          </Link>
          .
        </p>
        <p className="mt-2 text-center text-xs">
          <Link href={calcUrl("brutto-netto-rechner-2026")} className="underline hover:text-gold-600 dark:hover:text-gold-300">
            Brutto-Netto-Rechner 2026
          </Link>
          {" · "}
          <Link href={calcUrl("stundenlohnrechner")} className="underline hover:text-gold-600 dark:hover:text-gold-300">
            Stundenlohnrechner
          </Link>
          {" · "}
          <Link href={calcUrl("prozentrechner")} className="underline hover:text-gold-600 dark:hover:text-gold-300">
            Prozentrechner
          </Link>
          {" · "}
          <Link href={calcUrl("mehrwertsteuer-rechner")} className="underline hover:text-gold-600 dark:hover:text-gold-300">
            Mehrwertsteuer-Rechner
          </Link>
        </p>
      </section>
    </>
  );
}
