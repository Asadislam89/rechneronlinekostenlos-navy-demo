import type { Metadata } from "next";
import { Breadcrumb } from "@/components/CalcShell";
import { SITE, socialMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontakt zu RechnerOnlineKostenlos — Fragen zu einem Rechner, Fehler melden oder einen neuen Rechner vorschlagen.",
  alternates: { canonical: `${SITE.url}/kontakt` },
  ...socialMeta("/kontakt", "Kontakt", "Kontakt zu RechnerOnlineKostenlos — Fragen zu einem Rechner, Fehler melden oder einen neuen Rechner vorschlagen."),
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[{ label: "Startseite", href: "/" }, { label: "Kontakt" }]}
      />
      <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">Kontakt</h1>
      <p className="mt-4 text-base leading-relaxed text-navy-900/80 dark:text-white/80">
        Sie haben eine Frage zu einem Rechner, haben einen Fehler gefunden oder
        wünschen sich einen neuen Rechner? Schreiben Sie uns — wir freuen uns
        über Ihre Nachricht.
      </p>

      <section className="mt-8" aria-labelledby="erreichen">
        <h2 id="erreichen" className="text-2xl font-bold">So erreichen Sie uns</h2>
        <p className="mt-3 text-sm leading-relaxed text-navy-900/80 dark:text-white/80">
          E-Mail:{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="font-semibold underline hover:text-gold-600 dark:hover:text-gold-300"
          >
            {SITE.email}
          </a>
          <br />
          Postanschrift: {SITE.inhaber}, {SITE.adresse}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-navy-900/80 dark:text-white/80">
          Wir bemühen uns, Ihre Anfrage innerhalb weniger Werktage zu beantworten.
        </p>
      </section>

      <section className="mt-8" aria-labelledby="formular">
        <h2 id="formular" className="text-2xl font-bold">Kontaktformular</h2>
        <p className="mt-2 text-sm text-navy-900/70 dark:text-white/70">
          Mit diesem Formular öffnen Sie eine E-Mail an uns in Ihrem
          E-Mail-Programm:
        </p>
        <form
          action={`mailto:${SITE.email}`}
          method="post"
          encType="text/plain"
          className="mt-4 space-y-4 rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-navy-850"
        >
          <label className="block">
            <span className="text-sm font-semibold">Ihr Name</span>
            <input
              type="text"
              name="Name"
              autoComplete="name"
              required
              className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold">Ihre E-Mail-Adresse</span>
            <input
              type="email"
              name="E-Mail"
              autoComplete="email"
              required
              className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold">Betreff</span>
            <select
              name="Betreff"
              className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900"
            >
              <option>Frage zu einem Rechner</option>
              <option>Fehler melden</option>
              <option>Neuen Rechner vorschlagen</option>
              <option>Sonstiges</option>
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-semibold">Ihre Nachricht</span>
            <textarea
              name="Nachricht"
              rows={5}
              required
              className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 dark:border-white/20 dark:bg-navy-900"
            />
          </label>
          <button
            type="submit"
            className="min-h-11 rounded-full bg-navy-850 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-navy-800"
          >
            E-Mail senden
          </button>
          <p className="text-xs leading-relaxed text-navy-900/75 dark:text-white/75">
            Hinweis: Das Formular sendet Ihre Nachricht über Ihr eigenes
            E-Mail-Programm. Ihre Angaben werden nicht auf dieser Website
            gespeichert.
          </p>
        </form>
      </section>

      <section className="mt-8" aria-labelledby="themen">
        <h2 id="themen" className="text-2xl font-bold">Was Sie uns schreiben können</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-navy-900/80 dark:text-white/80">
          <li>
            <strong>Fehler melden:</strong> Ein Rechner liefert ein falsches
            Ergebnis? Teilen Sie uns die eingegebenen Werte und das Ergebnis mit.
          </li>
          <li>
            <strong>Neuen Rechner vorschlagen:</strong> Welcher Rechner fehlt
            Ihnen? Wir prüfen jeden Vorschlag.
          </li>
          <li>
            <strong>Fragen:</strong> Fragen zu Formeln, Steuersätzen oder zur
            Nutzung der Rechner beantworten wir gern.
          </li>
        </ul>
      </section>
    </div>
  );
}
