/**
 * Schutz-Logik für die KI-Chat-Route (/api/chat).
 *
 * Bewusst als reine Funktionen ohne Next.js-Abhängigkeit, damit sie
 * per Node-Test prüfbar ist. Keine Speicherung von Nachrichteninhalten,
 * keine Cookies, kein Logging von Inhalten.
 *
 * Ehrliche Grenze: Das Rate-Limit ist ein In-Memory-Zähler pro
 * Server-Instanz (best effort). Auf serverlosen Plattformen kann jede
 * Instanz eigene Zähler haben — es bremst Missbrauch und Kosten,
 * ist aber keine harte globale Grenze. Die harte Kostengrenze setzt
 * der Betreiber im Anthropic-Konto (Ausgabenlimit).
 */

export const MAX_EINGABE_ZEICHEN = 500;
export const MAX_VERLAUF = 6;
export const LIMIT_PRO_MINUTE = 10;
export const LIMIT_PRO_TAG = 60;

export interface ChatNachricht {
  role: "user" | "assistant";
  content: string;
}

/**
 * Prüft und bereinigt den vom Client gesendeten Verlauf.
 * Rückgabe: bereinigte Nachrichten (max. letzte MAX_VERLAUF) oder
 * null, wenn die Eingabe ungültig ist (leer, zu lang, falsche Form).
 */
export function pruefeVerlauf(eingabe: unknown): ChatNachricht[] | null {
  if (!Array.isArray(eingabe) || eingabe.length === 0) return null;
  const sauber: ChatNachricht[] = [];
  for (const eintrag of eingabe) {
    if (typeof eintrag !== "object" || eintrag === null) return null;
    const { role, content } = eintrag as Record<string, unknown>;
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string") return null;
    const text = content.trim();
    if (!text) return null;
    if (role === "user" && text.length > MAX_EINGABE_ZEICHEN) return null;
    // Assistenten-Antworten dürfen länger sein, werden aber gedeckelt,
    // damit niemand fremde Riesentexte als "Verlauf" einschleust.
    sauber.push({ role, content: text.slice(0, 2000) });
  }
  const letzte = sauber[sauber.length - 1];
  if (letzte.role !== "user") return null;
  return sauber.slice(-MAX_VERLAUF);
}

export interface LimitEintrag {
  minutenFenster: number;
  minutenZaehler: number;
  tagesFenster: number;
  tagesZaehler: number;
}

/**
 * Zählt einen Aufruf für eine IP und sagt, ob er erlaubt ist.
 * `speicher` wird vom Aufrufer gehalten (In-Memory-Map der Route).
 */
export function limitErlaubt(
  speicher: Map<string, LimitEintrag>,
  ip: string,
  jetzt: number,
): boolean {
  const minute = Math.floor(jetzt / 60_000);
  const tag = Math.floor(jetzt / 86_400_000);
  let eintrag = speicher.get(ip);
  if (!eintrag) {
    eintrag = {
      minutenFenster: minute,
      minutenZaehler: 0,
      tagesFenster: tag,
      tagesZaehler: 0,
    };
    speicher.set(ip, eintrag);
  }
  if (eintrag.minutenFenster !== minute) {
    eintrag.minutenFenster = minute;
    eintrag.minutenZaehler = 0;
  }
  if (eintrag.tagesFenster !== tag) {
    eintrag.tagesFenster = tag;
    eintrag.tagesZaehler = 0;
  }
  if (eintrag.minutenZaehler >= LIMIT_PRO_MINUTE) return false;
  if (eintrag.tagesZaehler >= LIMIT_PRO_TAG) return false;
  eintrag.minutenZaehler += 1;
  eintrag.tagesZaehler += 1;
  // Speicher klein halten: alte Einträge gelegentlich entfernen.
  if (speicher.size > 5000) {
    for (const [schluessel, wert] of speicher) {
      if (wert.tagesFenster !== tag) speicher.delete(schluessel);
    }
  }
  return true;
}

/** IP aus den Proxy-Headern (Vercel setzt x-forwarded-for). */
export function ipAusHeadern(header: Headers): string {
  const weitergeleitet = header.get("x-forwarded-for");
  if (weitergeleitet) return weitergeleitet.split(",")[0].trim();
  return header.get("x-real-ip") ?? "unbekannt";
}
