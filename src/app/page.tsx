import Link from "next/link";
import type { Metadata } from "next";
import { CALCULATORS, CATEGORIES, SITE, categorySlug, socialMeta } from "@/lib/data";
import { calcUrl } from "@/lib/data";
import { SearchBox } from "@/components/Header";
import { AllCalculatorsGrid } from "@/components/CalcShell";
import { CalcIcon, CheckIcon } from "@/components/Icons";
import { NewsSection } from "@/components/NewsSection";
import { bruttoNetto, fmtEUR } from "@/lib/calc";

export const metadata: Metadata = {
  title: "Kostenlose Online-Rechner für Deutschland",
  description:
    "Brutto-Netto-Rechner 2026, Wunschnetto-Rechner, Stundenlohnrechner, Rentenrechner, Prozentrechner, Mehrwertsteuer-Rechner, Arbeitszeitrechner und Taschenrechner — kostenlos, ohne Anmeldung, direkt im Browser.",
  alternates: { canonical: SITE.url },
  ...socialMeta("", "Kostenlose Online-Rechner für Deutschland", "Brutto-Netto-Rechner 2026, Wunschnetto-Rechner, Stundenlohnrechner, Rentenrechner, Prozentrechner, Mehrwertsteuer-Rechner, Arbeitszeitrechner und Taschenrechner — kostenlos, ohne Anmeldung, direkt im Browser."),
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
  { label: "Brutto-Netto-Rechner", href: "/rechner/brutto-netto-rechner-2026" },
  { label: "Prozentrechner", href: "/rechner/prozentrechner" },
  { label: "MwSt-Rechner", href: "/rechner/mehrwertsteuer-rechner" },
  { label: "Arbeitszeitrechner", href: "/rechner/arbeitszeitrechner" },
];

/** Hero-Beispiel aus der echten Funktion: 4.500 €, Steuerklasse I, kinderlos. */
const HERO_BEISPIEL = bruttoNetto({ brutto: 4500, steuerklasse: "1", kirchensteuer: 0, kinderlos: true });

export default function Home() {
  return (
    <>
      <HomeJsonLd />
      {/* HERO — Look 1 „Großer Hero" (Demo, 14.12.2026): großer Verlauf,
          linke Spalte mit Suche, rechte Glas-Karte mit Live-Beispiel.
          Die Rechner-Karten überlappen den Hero unten. */}
      <section className="hero-look1 relative overflow-hidden text-white">
        <div className="hero-dots absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 pb-28 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-36">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <p className="text-sm font-bold tracking-wide text-[#B3CFE5]">
                Kostenlos · Ohne Anmeldung · Kein Tracking
              </p>
              <h1 className="hero-3d mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[56px]">
                Rechnen Sie Ihr Geld — einfach und genau.
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#B3CFE5]">
                {CALCULATORS.length === 8 ? "Acht" : CALCULATORS.length} kostenlose Rechner für Gehalt,
                Steuern, Rente und Alltag. Mit den amtlichen Werten für 2026.
              </p>
              <div className="mt-7 max-w-xl">
                <SearchBox large showButton placeholder="Rechner suchen …" />
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5" aria-label="Rechner-Schnellwahl">
                {POPULAR_PILLS.map((pill) => (
                  <Link
                    key={pill.label}
                    href={pill.href}
                    className="flex min-h-11 items-center rounded-full border border-[#B3CFE5]/55 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    {pill.label}
                  </Link>
                ))}
              </div>
            </div>
            {/* Glas-Beispielkarte: Werte aus der echten Rechenfunktion */}
            <div className="rounded-3xl border border-[#B3CFE5]/40 bg-white/10 p-6 shadow-2xl backdrop-blur sm:p-7">
              <p className="text-[13px] font-extrabold uppercase tracking-[0.09em] text-[#B3CFE5]">
                Beispiel · Brutto-Netto 2026
              </p>
              <dl className="num mt-5 space-y-2.5 text-base">
                <div className="flex items-baseline justify-between gap-4">
                  <dt>Brutto</dt>
                  <dd className="shrink-0 whitespace-nowrap font-bold">{fmtEUR(HERO_BEISPIEL.brutto)} €</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 text-[#B3CFE5]">
                  <dt className="min-w-0 leading-snug">Steuern &amp; Sozialabgaben</dt>
                  <dd className="shrink-0 whitespace-nowrap">− {fmtEUR(HERO_BEISPIEL.brutto - HERO_BEISPIEL.netto)} €</dd>
                </div>
              </dl>
              <div className="num mt-5 flex flex-wrap items-baseline justify-between gap-2 border-t border-[#B3CFE5]/40 pt-5">
                <span className="font-bold">Ihr Netto</span>
                <span className="text-4xl font-extrabold tracking-tight">{fmtEUR(HERO_BEISPIEL.netto)} €</span>
              </div>
              <svg viewBox="0 0 320 70" className="mt-4 w-full" aria-hidden="true">
                <polyline points="0,58 50,48 100,52 150,34 200,38 250,20 312,12" fill="none" stroke="#B3CFE5" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="312" cy="12" r="5" fill="#fff" />
              </svg>
              <p className="mt-2 text-[13px] leading-relaxed text-[#B3CFE5]">
                Steuerklasse I, kinderlos — amtlicher Programmablaufplan 2026.
              </p>
              <Link href="/rechner/brutto-netto-rechner-2026" className="mt-3 inline-block text-sm font-bold text-white underline decoration-[#B3CFE5]/60 underline-offset-4 hover:decoration-white">
                Eigenes Netto berechnen →
              </Link>
            </div>
          </div>

          {/* Überschrift der Karten-Sektion (im Hero, Karten überlappen) */}
          <div className="mt-14 lg:mt-16">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#B3CFE5]">Rechner</p>
            <h2 id="beliebt-titel" className="hero-3d mt-1 text-2xl font-bold sm:text-3xl">
              Alle Rechner im Überblick
            </h2>
            <p className="mt-2 text-sm text-white/80">
              Alle {CALCULATORS.length} Rechner · kostenlos · ohne Anmeldung · Stand: {SITE.updated}
            </p>
          </div>
        </div>
      </section>

      {/* RECHNER-KARTEN — News-Card-Stil, überlappen den Hero (Look 1) */}
      <section className="relative z-10 mx-auto -mt-16 max-w-7xl px-4 pb-12 sm:px-6 lg:-mt-24 lg:px-8" aria-labelledby="beliebt-titel">
        <AllCalculatorsGrid newsStyle />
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
