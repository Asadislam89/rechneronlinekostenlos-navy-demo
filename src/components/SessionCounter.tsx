"use client";

import { useSession } from "./Providers";

/**
 * Ehrlicher Sitzungs-Zähler: zählt nur die Berechnungen, die der Besucher
 * in dieser Sitzung auf dieser Website durchgeführt hat. Kein erfundener
 * Gesamtzähler (anders als der Live-Counter der Konkurrenz).
 */
export default function SessionCounterLine() {
  const { count } = useSession();
  return (
    <p className="text-center text-sm font-medium text-navy-900 sm:text-base dark:text-white/90">
      <span className="mr-2 text-gold-600 dark:text-gold-400" aria-hidden="true">
        ✦
      </span>
      Anzahl der Berechnungen in dieser Sitzung:{" "}
      <span className="font-mono font-bold text-gold-600 dark:text-gold-400">
        {count.toLocaleString("de-DE")}
      </span>
    </p>
  );
}
