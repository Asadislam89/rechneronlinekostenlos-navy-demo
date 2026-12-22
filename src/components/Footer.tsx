import Link from "next/link";
import { SITE } from "@/lib/data";
import { LogoIcon, SiteName } from "./Icons";
import { ResetSettingsButton } from "./CookieBar";

/** Kompakte Fußzeile (Navy-Demo: tiefes Navy):
    Marken-Zeile + Urheberrecht. Rechtliche Links nur Impressum,
    Datenschutz, Kontakt. */
export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white/80 dark:bg-navy-950">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <Link href="/" className="flex items-center gap-2.5">
            <LogoIcon className="h-8 w-8" />
            <SiteName className="text-base text-white" />
          </Link>
          <p className="max-w-xl text-center text-sm leading-relaxed text-white/70 sm:text-right">
            Kostenlose Online-Rechner für Deutschland. Alle Berechnungen laufen
            lokal in Ihrem Browser — Ihre Daten werden nie gesendet.
          </p>
        </div>
        <p className="mt-4 text-center text-xs text-white/70 sm:text-left">
          Datenquellen je Rechner auf der jeweiligen Seite (u. a. BMF, EStG, SGB V/VI, UStG, ArbZG)
        </p>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs leading-relaxed text-white/70 sm:flex-row">
          <p>
            © 2026 {SITE.name} — Alle Rechte vorbehalten. Alle Angaben und
            Berechnungen ohne Gewähr. Ergebnisse sind unverbindliche Richtwerte.
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-4 text-sm font-semibold">
            <Link href="/impressum" className="inline-flex min-h-11 items-center hover:text-gold-300">Impressum</Link>
            <Link href="/datenschutzerklaerung" className="inline-flex min-h-11 items-center hover:text-gold-300">Datenschutz</Link>
            <Link href="/kontakt" className="inline-flex min-h-11 items-center hover:text-gold-300">Kontakt</Link>
            <Link href="/einbinden" className="inline-flex min-h-11 items-center hover:text-gold-300">Rechner einbinden</Link>
            <ResetSettingsButton />
          </p>
        </div>
      </div>
    </footer>
  );
}
