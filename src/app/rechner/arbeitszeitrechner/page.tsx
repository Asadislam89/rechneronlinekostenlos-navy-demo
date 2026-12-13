import type { Metadata } from "next";
import ArbeitszeitTool from "./tool";
import { Breadcrumb, Faq, RelatedCalculators, SourcesBlock } from "@/components/CalcShell";
import { FAQ_ARBEITSZEIT, SITE, socialMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Arbeitszeitrechner — Arbeitszeit & Überstunden berechnen",
  description:
    "Kostenloser Arbeitszeitrechner: Arbeitszeit aus Arbeitsbeginn, Arbeitsende und Pause berechnen — inklusive Überstunden und Dezimalstunden. Sofort, ohne Anmeldung.",
  keywords: ["arbeitszeitrechner", "arbeitszeit berechnen", "überstunden berechnen", "dezimalstunden"],
  alternates: { canonical: `${SITE.url}/rechner/arbeitszeitrechner` },
  ...socialMeta("/rechner/arbeitszeitrechner", "Arbeitszeitrechner — Arbeitszeit & Überstunden berechnen", "Arbeitszeit aus Start, Ende und Pause — in Stunden und Minuten, auf die Minute genau. Kostenlos, sofort, ohne Anmeldung."),
};

const TABLE: [string, string, string][] = [
  ["7,5 Stunden", "37,5 Stunden", "45 Stunden"],
  ["8 Stunden", "40 Stunden", "48 Stunden"],
  ["8,5 Stunden", "42,5 Stunden", "51 Stunden"],
  ["9 Stunden", "45 Stunden", "54 Stunden"],
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: "Startseite", href: "/" },
          { label: "Arbeit & Gehalt", href: "/kategorien" },
          { label: "Arbeitszeitrechner" },
        ]}
      />

      <div className="mt-4">
        <span className="inline-block rounded-full bg-gold-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold-600 dark:text-gold-400">
          Arbeit & Gehalt
        </span>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
          Arbeitszeitrechner
        </h1>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Aktualisiert 10.12.2026", "Daten bleiben lokal", "Kostenlos", "Keine Anmeldung"].map((b) => (
            <span
              key={b}
              className="rounded-full border border-navy-900/15 px-3 py-1 text-xs font-semibold text-navy-900/70 dark:border-white/15 dark:text-white/70"
            >
              {b}
            </span>
          ))}
        </div>
        <p className="mt-4 text-base leading-relaxed text-navy-900/75 dark:text-white/75">
          Mit dem kostenlosen Arbeitszeitrechner berechnen Sie Ihre tägliche
          Arbeitszeit aus Arbeitsbeginn, Arbeitsende und Pause — inklusive
          Überstunden und Dezimalstunden. Einfach Zeiten eingeben und sofort das
          Ergebnis sehen.
        </p>
      </div>

      <div className="mt-6">
        <ArbeitszeitTool />
      </div>

      <div className="mt-10 space-y-10">
        <section aria-labelledby="so-funktioniert">
          <h2 id="so-funktioniert" className="text-2xl font-bold">
            So funktioniert der Arbeitszeitrechner
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Die Arbeitszeit ist die Anwesenheitszeit (Arbeitsende minus
            Arbeitsbeginn) abzüglich der Pause. Bei Nachtschichten — wenn das
            Arbeitsende vor dem Arbeitsbeginn liegt — rechnet der Rechner
            automatisch über Mitternacht weiter. Das Ergebnis wird in Stunden und
            Minuten sowie als Dezimalzahl (z. B. 8,50 Std.) angezeigt. Der
            Vergleich mit Ihrer Soll-Arbeitszeit zeigt sofort, ob Überstunden
            oder Fehlzeit entstanden sind.
          </p>
          <h3 className="mt-5 text-lg font-bold">Arbeitszeit pro Woche: Tabelle</h3>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-navy-900/15 text-left dark:border-white/15">
                  <th className="py-2 pr-3">Tägliche Arbeitszeit</th>
                  <th className="py-2 pr-3">5 Tage pro Woche</th>
                  <th className="py-2">6 Tage pro Woche</th>
                </tr>
              </thead>
              <tbody>
                {TABLE.map(([a, b, c]) => (
                  <tr key={a} className="border-b border-navy-900/10 dark:border-white/10">
                    <td className="py-2 pr-3 font-semibold">{a}</td>
                    <td className="py-2 pr-3">{b}</td>
                    <td className="py-2">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Die gesetzliche Höchstarbeitszeit beträgt 8 Stunden pro Werktag und
            darf nur ausnahmsweise auf 10 Stunden verlängert werden, wenn der
            Durchschnitt von 8 Stunden innerhalb von sechs Monaten eingehalten wird.
          </p>
        </section>

        <section aria-labelledby="beispiel">
          <h2 id="beispiel" className="text-2xl font-bold">
            Beispiel: 08:00 bis 16:30 Uhr mit 30 Minuten Pause
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            Von 08:00 bis 16:30 Uhr sind Sie 8 Stunden und 30 Minuten anwesend.
            Abzüglich 30 Minuten Pause ergibt das eine Arbeitszeit von{" "}
            <strong>8 Stunden (8,00 Std.)</strong>. Bei einer Soll-Arbeitszeit von
            8 Stunden entstehen keine Überstunden.
          </p>
        </section>

        <Faq items={FAQ_ARBEITSZEIT} />

        <SourcesBlock
          sources={[
            { label: "§ 3 ArbZG — Arbeitszeit der Arbeitnehmer (max. 8 Std./Werktag)", href: "https://www.gesetze-im-internet.de/arbzg/__3.html" },
            { label: "§ 4 ArbZG — Ruhepausen (30 Min. ab 6 Std., 45 Min. ab 9 Std.)", href: "https://www.gesetze-im-internet.de/arbzg/__4.html" },
          ]}
        />

        <RelatedCalculators currentSlug="arbeitszeitrechner" />
      </div>
    </div>
  );
}
