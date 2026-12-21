import type { Metadata } from "next";
import Link from "next/link";
import UrlaubTool from "./tool";
import { Breadcrumb, RelatedCalculators, SourcesBlock } from "@/components/CalcShell";
import { FAQ_URLAUB_TEILZEIT, SITE, socialMeta } from "@/lib/data";
import { fmtNum, urlaubTeilzeit } from "@/lib/calc";

export const metadata: Metadata = {
  title: { absolute: "Urlaubsanspruch Teilzeit Rechner – Urlaubstage berechnen" },
  description:
    "Urlaubsanspruch in Teilzeit berechnen: Urlaubstage anteilig nach Arbeitstagen pro Woche, mit gesetzlichem Mindesturlaub nach § 3 BUrlG und Teilurlaub nach § 5 BUrlG. Kostenlos, ohne Anmeldung.",
  keywords: ["urlaubsanspruch teilzeit", "urlaubstage teilzeit berechnen", "mindesturlaub teilzeit"],
  alternates: { canonical: `${SITE.url}/rechner/urlaubsanspruch-teilzeit` },
  ...socialMeta("/rechner/urlaubsanspruch-teilzeit", "Urlaubsanspruch Teilzeit — Urlaubstage berechnen", "Urlaubstage in Teilzeit anteilig berechnen, mit Mindesturlaub nach BUrlG."),
};

const BEISPIEL = urlaubTeilzeit({ vollTage: 5, teilTage: 3, vollAnspruch: 30, monate: 12 });
const TEIL_BEISPIEL = urlaubTeilzeit({ vollTage: 5, teilTage: 3, vollAnspruch: 30, monate: 7 });

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <Breadcrumb items={[
        { label: "Startseite", href: "/" },
        { label: "Arbeit & Gehalt", href: "/kategorien" },
        { label: "Urlaubsanspruch Teilzeit" },
      ]} />
      <div className="mt-4">
        <span className="inline-block rounded-full bg-gold-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold-600 dark:text-gold-400">Arbeit & Gehalt</span>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">Urlaubsanspruch Teilzeit Rechner</h1>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Aktualisiert 21.12.2026", "Kostenlos", "Ohne Anmeldung", `Autor: ${SITE.autor}`].map((b) => (
            <span key={b} className="rounded-full border border-navy-900/15 px-3 py-1 text-xs font-semibold text-navy-900/70 dark:border-white/15 dark:text-white/70">{b}</span>
          ))}
        </div>
      </div>

      <h2 className="mt-6 text-xl font-bold">Kurz erklärt</h2>
      <p className="mt-2 text-base leading-relaxed text-navy-900/75 dark:text-white/75">
        Dieser Rechner ermittelt Ihren Urlaubsanspruch in Teilzeit anteilig nach Ihren
        Arbeitstagen pro Woche. Entscheidend: Die Zahl der Urlaubswochen bleibt gleich wie in
        Vollzeit, nur die Urlaubstage werden weniger. Zusätzlich sehen Sie den gesetzlichen
        Mindesturlaub nach Bundesurlaubsgesetz und den Teilurlaub für ein angefangenes Jahr.
      </p>

      <div className="mt-5"><UrlaubTool /></div>

      <div className="mt-10 space-y-10">
        <section aria-labelledby="so-wird-gerechnet">
          <h2 id="so-wird-gerechnet" className="text-2xl font-bold">So wird gerechnet</h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            <p><strong>Urlaubstage Teilzeit = Urlaubstage Vollzeit × Ihre Arbeitstage ÷ Vollzeit-Arbeitstage.</strong> Entscheidend sind die Tage pro Woche, nicht die Stunden pro Tag: Wer an 3 Tagen je 8 Stunden arbeitet, hat denselben Tagesanspruch wie jemand mit 3 Tagen je 4 Stunden.</p>
            <p>Gesetzlich gilt nach <strong>§ 3 Bundesurlaubsgesetz (BUrlG)</strong> ein Mindesturlaub von 24 Werktagen bei einer 6-Tage-Woche, also 4 Wochen. Umgerechnet sind das 20 Tage bei 5 Tagen, 16 bei 4, 12 bei 3 und 8 bei 2 Arbeitstagen pro Woche. Vertrag oder Tarif dürfen mehr geben, aber nicht weniger.</p>
            <p><strong>Niemals abrunden:</strong> Der Jahresanspruch wird exakt gezeigt, auch mit Bruchteilen — zum Beispiel ergeben 24 Tage bei 5 Tagen Vollzeit und 4 Tagen Teilzeit exakt <strong>19,20 Tage</strong>, nicht 19 Tage. Bruchteile dürfen nicht einfach gestrichen werden.</p>
            <p>Beim <strong>Teilurlaub nach § 5 BUrlG</strong> — etwa Eintritt nach dem 1. Juli oder Ausscheiden in der ersten Jahreshälfte — gibt es ein Zwölftel des Jahresurlaubs je vollem Beschäftigungsmonat. Bruchteile ab einem halben Tag werden auf volle Tage aufgerundet. § 5 Abs. 2 BUrlG wörtlich: „Bruchteile von Urlaubstagen, die mindestens einen halben Tag ergeben, sind auf volle Urlaubstage aufzurunden.“ Diese Rundung gilt nur für den Teilurlaub, niemals als Abrundung des Jahresanspruchs. Der volle Anspruch entsteht erstmalig nach sechs Monaten Wartezeit (§ 4 BUrlG).</p>
            <p>Verwandte Rechner: <Link href="/rechner/teilzeitrechner" className="font-semibold underline">Teilzeitrechner</Link>, <Link href="/rechner/arbeitszeitrechner" className="font-semibold underline">Arbeitszeitrechner</Link> und <Link href="/rechner/stundenlohnrechner" className="font-semibold underline">Stundenlohnrechner</Link>.</p>
          </div>
        </section>

        <section aria-labelledby="beispiel">
          <h2 id="beispiel" className="text-2xl font-bold">Rechenbeispiel Schritt für Schritt</h2>
          <ol className="num mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
            <li>Vollzeit-Anspruch: 30 Urlaubstage bei 5 Arbeitstagen pro Woche (= 6 Wochen).</li>
            <li>Ihre Teilzeit: 3 Arbeitstage pro Woche, Anteil 3 ÷ 5 = 60 %.</li>
            <li>Ihr Anspruch: 30 × 60 % = <strong>{fmtNum(BEISPIEL.anspruchJahr, 0)} Urlaubstage</strong> pro Jahr.</li>
            <li>Kontrolle in Wochen: {fmtNum(BEISPIEL.anspruchJahr, 0)} Tage ÷ 3 Tage/Woche = {fmtNum(BEISPIEL.wochen, 0)} Wochen — gleich viele wie in Vollzeit.</li>
            <li>Gesetzliches Minimum bei 3 Tagen: 24 × 3 ÷ 6 = {fmtNum(BEISPIEL.gesetzlichMindestens, 0)} Tage (4 Wochen).</li>
            <li>Teilurlaub-Beispiel: Eintritt mit 7 vollen Monaten im Jahr → {fmtNum(BEISPIEL.anspruchJahr, 0)} × 7 ÷ 12 = {fmtNum(TEIL_BEISPIEL.teilurlaubExakt, 2)} Tage, gerundet nach § 5 Abs. 2 BUrlG <strong>{TEIL_BEISPIEL.teilurlaubGerundet} Tage</strong>.</li>
          </ol>
          <div className="mt-4 overflow-x-auto">
            <table className="num w-full min-w-[420px] text-sm">
              <thead><tr className="border-b border-navy-900/15 text-left dark:border-white/15">
                <th className="py-2 pr-3 font-bold">Arbeitstage / Woche</th>
                <th className="py-2 pr-3 font-bold">Mindesturlaub (§ 3 BUrlG)</th>
                <th className="py-2 font-bold">Bei 30 Tagen Vollzeit</th>
              </tr></thead>
              <tbody>
                {[6, 5, 4, 3, 2, 1].map((t) => {
                  const r = urlaubTeilzeit({ vollTage: 5, teilTage: t, vollAnspruch: 30, monate: 12 });
                  return (
                    <tr key={t} className="border-b border-navy-900/10 dark:border-white/10">
                      <td className="py-2 pr-3">{t}</td>
                      <td className="py-2 pr-3">{fmtNum(r.gesetzlichMindestens, r.gesetzlichMindestens % 1 === 0 ? 0 : 2)} Tage</td>
                      <td className="py-2">{fmtNum(r.anspruchJahr, r.anspruchJahr % 1 === 0 ? 0 : 2)} Tage</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="faq-titel">
          <h2 id="faq-titel" className="text-2xl font-bold">Häufige Fragen (FAQ)</h2>
          <div className="mt-4 space-y-5">
            {FAQ_URLAUB_TEILZEIT.map((f) => (
              <div key={f.q}>
                <h3 className="font-bold">{f.q}</h3>
                <p className="mt-1 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <SourcesBlock
          sources={[
            { label: "Bundesurlaubsgesetz (BUrlG) — § 3 Dauer, § 4 Wartezeit, § 5 Teilurlaub (gesetze-im-internet.de)", href: "https://www.gesetze-im-internet.de/burlg/BUrlG.pdf" },
          ]}
          reviewerNote={`Autor: ${SITE.autor}. Geprüft am 21.12.2026. Unverbindliche Berechnung, keine Steuer- oder Rechtsberatung.`}
        />
        <RelatedCalculators currentSlug="urlaubsanspruch-teilzeit" slugs={["teilzeitrechner", "arbeitszeitrechner", "stundenlohnrechner", "brutto-netto-rechner"]} />
      </div>
    </div>
  );
}
