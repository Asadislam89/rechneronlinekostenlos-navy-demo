import Link from "next/link";
import { CALCULATORS, calcUrl } from "@/lib/data";
import { SearchBox } from "@/components/Header";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6">
      <p className="font-mono text-sm font-bold tracking-wide text-gold-600 dark:text-gold-400">
        Fehler 404
      </p>
      <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
        Diese Seite wurde nicht gefunden
      </h1>
      <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-navy-900/75 dark:text-white/75">
        Die aufgerufene Adresse existiert nicht oder wurde verschoben.
        Suchen Sie den passenden Rechner oder wählen Sie einen aus der Liste:
      </p>
      <div className="mx-auto mt-6 max-w-md text-left">
        <SearchBox placeholder="Rechner suchen…" />
      </div>
      <ul className="mx-auto mt-8 grid max-w-xl gap-2 text-left sm:grid-cols-2">
        {CALCULATORS.map((c) => (
          <li key={c.slug}>
            <Link
              href={calcUrl(c.slug)}
              className="flex min-h-11 items-center rounded-xl border border-navy-900/10 bg-white px-4 py-2.5 font-semibold shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-navy-850"
            >
              {c.title}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8">
        <Link href="/" className="font-bold text-gold-600 hover:underline dark:text-gold-400">
          Zur Startseite →
        </Link>
      </p>
    </div>
  );
}
