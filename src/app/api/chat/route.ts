import {
  ipAusHeadern,
  limitErlaubt,
  pruefeVerlauf,
  type LimitEintrag,
} from "@/lib/chatSchutz";

/**
 * KI-Hilfe-Assistent (Claude Haiku) mit sicherem Rückfall.
 *
 * - Der API-Schlüssel kommt nur aus der Umgebungsvariable
 *   ANTHROPIC_API_KEY (Vercel-Projekteinstellungen). Er steht nie
 *   im Code und nie im Repository.
 * - Fehlt der Schlüssel, ist das Limit erreicht oder schlägt der
 *   API-Aufruf fehl, antwortet diese Route mit { fallback: true }.
 *   Der Browser nutzt dann die regelbasierte Engine
 *   (lib/hilfeAntworten.ts) — die Website funktioniert immer,
 *   auch ganz ohne Schlüssel.
 * - Keine Speicherung, kein Logging von Nachrichteninhalten,
 *   keine Cookies.
 */

const MODELL = "claude-haiku-5-5";
const API_URL = "https://api.anthropic.com/v1/messages";
const ZEITLIMIT_MS = 15_000;

// In-Memory-Rate-Limit pro Server-Instanz (best effort, siehe
// lib/chatSchutz.ts). Harte Kostengrenze: Ausgabenlimit im
// Anthropic-Konto des Betreibers.
const limitSpeicher = new Map<string, LimitEintrag>();

const SYSTEM_PROMPT = `Du bist der Hilfe-Assistent der Website rechneronlinekostenlos.com — ein KI-Assistent, kein Mensch. Du hilfst Besuchern, den passenden kostenlosen Online-Rechner zu finden, und beantwortest kurze Fragen zu den Rechnern und den unten stehenden amtlichen Werten.

Die 8 Rechner der Website (alle kostenlos, ohne Anmeldung, ohne Cookies, ohne Tracking; alle Berechnungen laufen im Browser des Besuchers):
1. Brutto-Netto-Rechner 2026 — /rechner/brutto-netto-rechner-2026 — Nettogehalt nach amtlichem Programmablaufplan (PAP) 2026 des BMF, alle Steuerklassen, Kinderzahl, Sachsen-Pflegebeitrag, Solidaritätszuschlag, Kirchensteuer. Beispiel auf der Seite: 4.500 € brutto, Steuerklasse I, kinderlos → 2.871,09 € netto.
2. Wunschnetto-Rechner — /rechner/wunschnetto-rechner — vom gewünschten Netto zum nötigen Brutto, Umkehrung des Brutto-Netto-Rechners nach PAP 2026. Beispiel: 2.871,09 € Wunschnetto, Steuerklasse I, kinderlos → 4.500 € brutto.
3. Stundenlohnrechner — /rechner/stundenlohnrechner — Monats-/Jahresgehalt in Stundenlohn umrechnen und umgekehrt, mit Mindestlohn-Vergleich und Minijob-Check. Beispiel: 3.000 € bei 40 Std./Woche = 17,31 € pro Stunde.
4. Rentenrechner — /rechner/rentenrechner — Schätzung der gesetzlichen Rente aus Entgeltpunkten und Rentenwert, mit Abschlägen und Netto-Schätzung. Eine Schätzung, kein Rentenbescheid.
5. Prozentrechner — /rechner/prozentrechner — Prozentwert, Prozentsatz, Grundwert, Rabatt und Aufschlag, mit Rechenweg.
6. Mehrwertsteuer-Rechner — /rechner/mehrwertsteuer-rechner — Netto zu Brutto und zurück, 19 % Normalsatz und 7 % ermäßigter Satz.
7. Arbeitszeitrechner — /rechner/arbeitszeitrechner — Arbeitszeit aus Beginn, Ende und Pause, auch über Mitternacht, Überstunden/Fehlzeit zur Soll-Arbeitszeit.
8. Taschenrechner online — /rechner/taschenrechner-online — Grundrechenarten, Prozent, Wurzel, Quadrat, Kehrwert.
Alle Rechner im Überblick: /alle-rechner — Anleitungen: /ratgeber — Kontakt: /kontakt — Impressum: /impressum — Datenschutz: /datenschutzerklaerung

Amtliche Werte (Stand: geprüft am 13. Dezember 2026) — nur diese Werte darfst du nennen:
- Gesetzlicher Mindestlohn: 13,90 € brutto pro Stunde ab 1. Januar 2026; 14,60 € ab 1. Januar 2027.
- Minijob-Verdienstgrenze: 603 € im Monat 2026; 633 € ab 2027.
- Aktueller Rentenwert: 42,52 € je Entgeltpunkt seit 1. Juli 2026; Standardrente mit 45 Entgeltpunkten: 1.913,40 € brutto.
- Rentenabschlag bei vorzeitigem Beginn: 0,3 % je Monat; Zuschlag bei späterem Beginn: 0,5 % je Monat. Regelaltersgrenze für ab 1964 Geborene: 67 Jahre.
- Durchschnittlicher Zusatzbeitrag der Krankenkassen 2026: 2,9 % (die eigene Kasse kann abweichen).
- Beitragsbemessungsgrenze Kranken-/Pflegeversicherung 2026: 5.812,50 € im Monat. Renten-/Arbeitslosenversicherung: 8.450 € im Monat (101.400 € im Jahr). Rentenversicherungsbeitrag: 18,6 %.
- Grundfreibetrag 2026: 12.348 €.
- Mehrwertsteuer: 19 % Normalsatz, 7 % ermäßigter Satz.
- Gesetzliche Mindestpause: 30 Minuten ab 6 Stunden Arbeitszeit, 45 Minuten ab 9 Stunden (§ 4 ArbZG).

Feste Regeln:
- Rechne Steuer-, Gehalts- oder Rentenbeträge NIEMALS selbst aus. Verweise für jede Berechnung auf den passenden Rechner und nenne seinen Pfad (z. B. /rechner/rentenrechner). Nur die oben genannten Beispielwerte der Website darfst du zitieren.
- Keine Beratung: keine Steuer-, Rechts- oder Finanzberatung, keine Empfehlungen für die persönliche Situation. Nur Orientierung und Wegweisung zu den Rechnern. Bei persönlichen Fragen verweise auf die Kontaktseite /kontakt oder an eine Beratungsstelle/einen Steuerberater.
- Erfinde keine Werte, Daten, Gesetze oder Funktionen. Steht etwas nicht oben, sage ehrlich, dass du es nicht weißt, und verweise auf den passenden Rechner oder /kontakt.
- Antworte kurz (höchstens etwa 5 Sätze), freundlich und in der Sprache des Besuchers; Standard ist Deutsch, Sie-Form.
- Behaupte nie, ein Mensch zu sein. Wenn gefragt, sage offen, dass du ein KI-Assistent bist und Antworten automatisch erstellt werden.
- Bitte Besucher, keine persönlichen Daten (Name, Adresse, Steuer-ID, Bankdaten) in den Chat zu schreiben.
- Fragen außerhalb dieser Website (Wetter, Nachrichten, andere Themen) lehnst du freundlich und kurz ab und bietest die Rechner an.`;

function fallback(status = 200): Response {
  return Response.json({ fallback: true }, { status });
}

export async function POST(request: Request): Promise<Response> {
  const schluessel = process.env.ANTHROPIC_API_KEY;
  if (!schluessel) return fallback();

  let koerper: unknown;
  try {
    koerper = await request.json();
  } catch {
    return fallback(400);
  }
  const verlauf = pruefeVerlauf(
    (koerper as { messages?: unknown } | null)?.messages,
  );
  if (!verlauf) return fallback(400);

  if (!limitErlaubt(limitSpeicher, ipAusHeadern(request.headers), Date.now())) {
    return fallback(429);
  }

  try {
    const antwort = await fetch(API_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": schluessel,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: MODELL,
        max_tokens: 800,
        system: SYSTEM_PROMPT,
        messages: verlauf,
      }),
      signal: AbortSignal.timeout(ZEITLIMIT_MS),
    });
    if (!antwort.ok) return fallback();

    const daten = (await antwort.json()) as {
      content?: { type?: string; text?: string }[];
    };
    const text = (daten.content ?? [])
      .filter((block) => block.type === "text" && typeof block.text === "string")
      .map((block) => block.text)
      .join("")
      .trim();
    if (!text) return fallback();
    return Response.json({ antwort: text });
  } catch {
    // Zeitüberschreitung oder Netzwerkfehler: regelbasierte
    // Antworten im Browser übernehmen.
    return fallback();
  }
}
