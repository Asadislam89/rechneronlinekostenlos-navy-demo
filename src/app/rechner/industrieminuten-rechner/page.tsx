import type { Metadata } from "next";
import Tool from "./tool";
import { GatedCalcPage } from "@/components/GatedCalcShell";
import { SITE, socialMeta } from "@/lib/data";
import { fmtNum, industrieminuten } from "@/lib/calc";

export const metadata: Metadata = {
  title: { absolute: "Industrieminuten-Rechner – Minuten umrechnen" },
  description: "Industrieminuten umrechnen: echte Minuten in Industrieminuten und zurück, mit Dezimalstunden. 100 Industrieminuten sind 60 Minuten. Kostenlos.",
  alternates: { canonical: `${SITE.url}/rechner/industrieminuten-rechner` },
  robots: { index: false, follow: true },
  ...socialMeta("/rechner/industrieminuten-rechner", "Industrieminuten-Rechner — umrechnen", "Minuten und Industrieminuten ineinander umrechnen."),
};
export default function Page() {
  return <GatedCalcPage slug="industrieminuten-rechner" category="Arbeit & Gehalt" h1="Industrieminuten-Rechner"
    kurz="Der Industrieminuten-Rechner übersetzt zwischen echter Zeit und der Dezimalzeit aus Zeiterfassung und Produktion: Eine Stunde hat 100 Industrieminuten statt 60 Minuten. So werden aus 90 echten Minuten 150 Industrieminuten und aus der Stempelkarte wieder verständliche Stunden und echte Minuten."
    tool={<Tool />}
    formel={<>
      <p><strong>Industrieminuten = echte Minuten × 100 ÷ 60</strong> (also × 1,6667). Umgekehrt gilt <strong>echte Minuten = Industrieminuten × 60 ÷ 100</strong> (also × 0,6).</p>
      <p>Der Grund: Dezimalzeit lässt sich leichter addieren und mit Stundensätzen multiplizieren. 7,50 Stunden auf der Abrechnung sind 7 Stunden und 30 Minuten, nicht 7 Stunden 50 Minuten. Eine Industrieminute dauert 36 Sekunden.</p>
      <p>Merksatz: 15 Minuten = 25, 30 Minuten = 50, 45 Minuten = 75 und 60 Minuten = 100 Industrieminuten.</p>
    </>}
    beispiel={<>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Arbeitszeit: 20 echte Minuten. Umrechnung: 20 × 100 ÷ 60 = <strong>33,33 Industrieminuten</strong> (zwei Nachkommastellen).</li>
        <li>90 echte Minuten (1 Stunde 30 Minuten): 90 × 100 ÷ 60 = <strong>150,00 Industrieminuten</strong> = 1,50 Stunden.</li>
        <li>Rückwärts: 150,00 Industrieminuten × 0,6 = <strong>90,00 echte Minuten</strong>.</li>
        <li>Stempelkarte 7,75 Stunden: 0,75 × 60 = 45 Minuten, also 7 Stunden 45 Minuten.</li>
      </ol>
      <h3 className="mt-6 font-bold">Tabelle: 1 bis 60 Minuten in Industrieminuten</h3>
      <div className="mt-3 grid grid-cols-3 gap-x-4 gap-y-1 text-sm sm:grid-cols-4">
        {Array.from({ length: 60 }, (_, i) => i + 1).map((m) => (
          <p key={m} className="num">{m} Min. = {fmtNum(industrieminuten(m).industrie)}</p>
        ))}
      </div>
    </>}
    faq={[
      { q: "Was sind Industrieminuten?", a: "Eine Dezimalschreibweise der Zeit: Die Stunde wird in 100 Industrieminuten geteilt statt in 60 Minuten. Das erleichtert Addieren und Abrechnen in Produktion und Zeiterfassung." },
      { q: "Wie viele Industrieminuten sind 30 Minuten?", a: "50 Industrieminuten, also eine halbe Stunde. 15 Minuten sind 25, 45 Minuten sind 75 und 60 Minuten sind 100 Industrieminuten." },
      { q: "Wie rechne ich Industrieminuten in Minuten um?", a: "Multiplizieren Sie mit 0,6: 150 Industrieminuten × 0,6 = 90 echte Minuten. Umgekehrt multiplizieren Sie echte Minuten mit 1,6667." },
      { q: "Was bedeutet 7,50 Stunden auf der Abrechnung?", a: "7 Stunden und 30 Minuten. Die Nachkommastelle ist ein Stundenbruchteil: 0,50 × 60 = 30 Minuten, nicht 50 Minuten." },
    ]}
    sources={[
      { label: "Dezimalzeit-Definition: 1 Stunde = 100 Industrieminuten, keine amtlichen Werte nötig" },
    ]}
    reviewerNote={`Autor: ${SITE.autor}. Geprüft am 21.12.2026. Unverbindliche Berechnung, keine Steuer- oder Rechtsberatung.`}
    related={["arbeitszeitrechner", "stundenlohnrechner", "teilzeitrechner", "taschenrechner-online"]} />;
}
