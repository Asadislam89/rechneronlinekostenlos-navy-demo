import Link from "next/link";
import { SITE } from "@/lib/data";
import { LogoIcon } from "./Icons";

/** Kompakte Fußzeile im Navy-Blue-Demo:
    Marken-Zeile + Urheberrecht. Rechtliche Links nur Impressum,
    Datenschutz, Kontakt. */
export default function Footer() {
  return (
    <footer className="bg-[#0a1931] text-white/80 dark:bg-navy-950 dark:text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <Link href="/" className="flex items-center gap-2.5">
            <LogoIcon className="h-8 w-8" />
            <span className="text-base font-bold text-white">
              RechnerOnlineKostenlos<span className="text-[#b3cfe5]">.com</span>
            </span>
          </Link>
          <p className="max-w-xl text-center text-sm leading-relaxed text-white/70 sm:text-right">
            Kostenlose Online-Rechner für Deutschland. Alle Berechnungen laufen
            lokal in Ihrem Browser — Ihre Daten werden nie gesendet.
          </p>
        </div>
        <p className="mt-4 text-center text-xs text-white/50 sm:text-left">
          Datenquellen: BMF · EStG · Destatis · SGB V/VI · UStG · ArbZG
        </p>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs leading-relaxed text-white/50 sm:flex-row">
          <p>
            © 2026 {SITE.name} — Alle Rechte vorbehalten. Alle Angaben und
            Berechnungen ohne Gewähr. Ergebnisse sind unverbindliche Richtwerte.
          </p>
          <p className="flex items-center gap-4 text-sm font-semibold">
            <Link href="/impressum" className="hover:text-[#b3cfe5]">Impressum</Link>
            <Link href="/datenschutzerklaerung" className="hover:text-[#b3cfe5]">Datenschutz</Link>
            <Link href="/kontakt" className="hover:text-[#b3cfe5]">Kontakt</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
