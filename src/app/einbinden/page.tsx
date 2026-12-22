import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/CalcShell";
import { SITE, socialMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Rechner einbinden",
  description:
    "Kostenlose Rechner von RechnerOnlineKostenlos per iframe auf der eigenen Website einbinden — Code kopieren und einfügen.",
  alternates: { canonical: `${SITE.url}/einbinden` },
  robots: { index: true, follow: true },
  ...socialMeta("/einbinden", "Rechner einbinden", "Kostenlose Rechner per iframe auf der eigenen Website einbinden."),
};

const EMBEDS = [
  { name: "Brutto-Netto-Rechner", slug: "brutto-netto-rechner", height: 900 },
  { name: "Prozentrechner", slug: "prozentrechner", height: 700 },
  { name: "Mehrwertsteuer-Rechner", slug: "mehrwertsteuer-rechner", height: 700 },
];

function embedCode(slug: string, name: string, height: number) {
  return `<iframe src="${SITE.url}/rechner/${slug}" title="${name} von RechnerOnlineKostenlos" width="100%" height="${height}" style="border:0;max-width:800px" loading="lazy"></iframe>
<p style="font-size:12px;margin:4px 0 0"><a href="${SITE.url}/rechner/${slug}" target="_blank" rel="noopener">${name} von RechnerOnlineKostenlos</a></p>`;
}

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "Startseite", href: "/" }, { label: "Rechner einbinden" }]} />
      <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">Rechner auf Ihrer Website einbinden</h1>
      <p className="mt-4 text-base leading-relaxed text-navy-900/80 dark:text-white/80">
        Sie können ausgewählte Rechner von RechnerOnlineKostenlos kostenlos auf
        Ihrer eigenen Website einbinden. Kopieren Sie dazu den Code unter dem
        gewünschten Rechner und fügen Sie ihn an der Stelle in Ihr HTML ein, an
        der der Rechner erscheinen soll. Eine Anmeldung ist nicht nötig.
      </p>
      <h2 className="mt-8 text-2xl font-bold">So geht es</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-navy-900/80 dark:text-white/80">
        <li>Rechner unten auswählen und den Code kopieren.</li>
        <li>Code in den HTML-Bereich Ihrer Seite einfügen (z. B. in WordPress als „Individuelles HTML“).</li>
        <li>Seite speichern und prüfen, ob der Rechner vollständig sichtbar ist. Die Höhe können Sie im Code anpassen.</li>
      </ol>
      {EMBEDS.map((e) => (
        <section key={e.slug} className="mt-8">
          <h2 className="text-2xl font-bold">{e.name} einbinden</h2>
          <p className="mt-2 text-sm leading-relaxed text-navy-900/80 dark:text-white/80">
            Direkt ansehen:{" "}
            <Link href={`/rechner/${e.slug}`} className="font-semibold underline hover:text-gold-600 dark:hover:text-gold-300">
              {e.name} öffnen
            </Link>
          </p>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-navy-900 p-4 text-xs leading-relaxed text-white">
            <code>{embedCode(e.slug, e.name, e.height)}</code>
          </pre>
        </section>
      ))}
      <h2 className="mt-8 text-2xl font-bold">Hinweise</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-navy-900/80 dark:text-white/80">
        <li>Bitte lassen Sie den Code unverändert, damit der Rechner korrekt geladen wird. Die Quellenangabe unter dem Rechner gehört dazu und darf nicht entfernt werden.</li>
        <li>Die Ergebnisse sind unverbindlich und ersetzen keine Steuer- oder Rechtsberatung.</li>
        <li>Fragen zur Einbindung: siehe <Link href="/kontakt" className="font-semibold underline">Kontakt</Link>.</li>
      </ul>
    </div>
  );
}
