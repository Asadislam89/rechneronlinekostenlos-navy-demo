/**
 * NEWS-SECTION — DUMMY / BEISPIELANSICHT (14.12.2026, nur Demo).
 * Alle Einträge sind Beispiel-Daten, KEINE echten Nachrichten.
 * Bilder sind eigene SVG-Grafiken (keine fremden Fotos).
 * Vor einem echten Start: eigene Zusammenfassungen + Quellenlinks
 * zu amtlichen Stellen, redaktionelle Prüfung vor Veröffentlichung.
 */

type NewsItem = {
  rubrik: string;
  titel: string;
  text: string;
  quelle: string;
  quelleUrl: string;
  datum: string;
  rechner: { label: string; href: string };
  icon: "euro" | "rente" | "steuer" | "sozial";
};

const BEISPIELE: NewsItem[] = [
  {
    rubrik: "Mindestlohn",
    titel: "Mindestlohn 2026: 13,90 € pro Stunde — was das für Ihren Lohn bedeutet",
    text: "Seit dem 1. Januar 2026 gilt der gesetzliche Mindestlohn von 13,90 €. Prüfen Sie mit unserem Stundenlohnrechner, ob Ihr Gehalt darüber liegt.",
    quelle: "BMAS (Beispiel)",
    quelleUrl: "https://www.bmas.de",
    datum: "Beispiel-Datum",
    rechner: { label: "Stundenlohnrechner öffnen", href: "/rechner/stundenlohnrechner" },
    icon: "euro",
  },
  {
    rubrik: "Rente",
    titel: "Rentenwert steigt auf 42,52 € — Standardrente bei 1.913,40 €",
    text: "Zum 1. Juli 2026 wurde der Rentenwert angepasst. Wie sich das auf Ihre geschätzte Rente auswirkt, zeigt unser Rentenrechner.",
    quelle: "Deutsche Rentenversicherung (Beispiel)",
    quelleUrl: "https://www.deutsche-rentenversicherung.de",
    datum: "Beispiel-Datum",
    rechner: { label: "Rentenrechner öffnen", href: "/rechner/rentenrechner" },
    icon: "rente",
  },
  {
    rubrik: "Steuern",
    titel: "Lohnsteuer 2026: Neuer Programmablaufplan — Netto neu berechnen",
    text: "Das BMF hat den amtlichen Programmablaufplan für 2026 veröffentlicht. Unser Brutto-Netto-Rechner rechnet bereits mit den neuen Werten.",
    quelle: "BMF (Beispiel)",
    quelleUrl: "https://www.bundesfinanzministerium.de",
    datum: "Beispiel-Datum",
    rechner: { label: "Brutto-Netto-Rechner öffnen", href: "/rechner/brutto-netto-rechner-2026" },
    icon: "steuer",
  },
  {
    rubrik: "Sozialversicherung",
    titel: "Beitragsbemessungsgrenzen 2026: Diese Werte gelten jetzt",
    text: "Für Renten- und Krankenversicherung gelten 2026 neue Obergrenzen. Was das für Ihre Abzüge heißt, sehen Sie in der Ergebnis-Tabelle.",
    quelle: "BMAS (Beispiel)",
    quelleUrl: "https://www.bmas.de",
    datum: "Beispiel-Datum",
    rechner: { label: "Brutto-Netto-Rechner öffnen", href: "/rechner/brutto-netto-rechner-2026" },
    icon: "sozial",
  },
];

function NewsIcon({ kind }: { kind: NewsItem["icon"] }) {
  const common = "h-16 w-16 text-[#B3CFE5]";
  if (kind === "euro")
    return (
      <svg viewBox="0 0 64 64" className={common} fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
        <circle cx="32" cy="32" r="24" />
        <path d="M42 22c-2.5-3-6-4.5-10-4.5-7 0-12 6.5-12 14.5S25 46.5 32 46.5c4 0 7.5-1.5 10-4.5M17 28h13M17 36h13" strokeLinecap="round" />
      </svg>
    );
  if (kind === "rente")
    return (
      <svg viewBox="0 0 64 64" className={common} fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
        <path d="M10 52h44M16 52V34M28 52V26M40 52V18M52 52V12" strokeLinecap="round" />
        <path d="M14 30l14-8 12 4 12-10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (kind === "steuer")
    return (
      <svg viewBox="0 0 64 64" className={common} fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
        <rect x="14" y="8" width="36" height="48" rx="4" />
        <path d="M22 22h20M22 32h20M22 42h12" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 64 64" className={common} fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
      <path d="M32 8l18 6v14c0 12-7.5 21-18 26C21.5 49 14 40 14 28V14z" strokeLinejoin="round" />
      <path d="M23 32l6 6 12-12" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function NewsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8" aria-labelledby="news-titel">
      <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-gold-600 dark:text-gold-400">
        Änderungen &amp; Termine
      </p>
      <div className="mt-1 flex flex-wrap items-center gap-3">
        <h2 id="news-titel" className="text-2xl font-bold sm:text-3xl">
          Aktuelles zu Lohn, Rente &amp; Steuern
        </h2>
        <span className="rounded-full bg-[#E3EDF7] px-2.5 py-1 text-xs font-bold text-navy-900 dark:bg-white/10 dark:text-white">
          Beispielansicht
        </span>
      </div>
      <div className="tick-line mt-3 w-40" aria-hidden="true" />
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
        Hier erscheinen künftig kurze Hinweise, wenn sich Werte ändern — zum Beispiel
        Mindestlohn, Rentenwert oder Beitragssätze. Jede Meldung mit eigener
        Zusammenfassung und Link zur amtlichen Quelle.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {BEISPIELE.map((n) => (
          <article
            key={n.titel}
            className="flex flex-col overflow-hidden rounded-[20px] border border-navy-900/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-navy-850"
          >
            <div className="news-visual relative flex h-36 items-center justify-center">
              <NewsIcon kind={n.icon} />
              <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-navy-900">
                {n.rubrik}
              </span>
              <span className="absolute bottom-3 right-3 rounded bg-[#101D3C]/85 px-2 py-0.5 text-[11px] font-bold text-white">
                Beispiel
              </span>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="text-[15px] font-bold leading-snug">{n.titel}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
                {n.text}
              </p>
              <p className="mt-3 text-xs text-navy-900/60 dark:text-white/60">
                {n.datum} · Quelle:{" "}
                <a
                  href={n.quelleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline hover:text-gold-600 dark:hover:text-gold-300"
                >
                  {n.quelle}
                </a>
              </p>
              <a
                href={n.rechner.href}
                className="mt-3 text-sm font-bold text-gold-600 hover:underline dark:text-gold-400"
              >
                {n.rechner.label} →
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
