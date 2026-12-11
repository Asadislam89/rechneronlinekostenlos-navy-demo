/**
 * Alle Berechnungen laufen clientseitig im Browser (kein Server, kein Tracking).
 *
 * QUELLEN (geprüft am 10. Dezember 2026):
 * - Einkommensteuertarif 2026: § 32a EStG (Veranlagungszeitraum 2026),
 *   gesetze-im-internet.de/estg/__32a.html
 * - Beitragsbemessungsgrenzen 2026: Sozialversicherungsrechengrößen-
 *   Verordnung 2026 — RV/AV 8.450 €/Monat, KV/PV 5.812,50 €/Monat
 * - Durchschnittlicher Zusatzbeitrag GKV 2026: 2,9 %
 *   (Bekanntmachung des BMG, BAnz AT 10.11.2025 B7)
 * - Solidaritätszuschlag Freigrenze 2026: 20.350 € (Einzelveranlagung),
 *   § 3 SolZG; Gleitzone 11,9 %
 * - MwSt-Sätze: § 12 UStG (19 % Normalsatz, 7 % ermäßigt)
 * - Arbeitszeit: § 3 ArbZG (max. 8 Std./Tag), § 4 ArbZG
 *   (Pause 30 Min. ab 6 Std., 45 Min. ab 9 Std.)
 * - Mindestlohn / Minijob (geprüft am 11. Dezember 2026):
 *   Fünfte Mindestlohnanpassungsverordnung (MiLoV5), BGBl. 2025 I Nr. 268 —
 *   13,90 € ab 01.01.2026, 14,60 € ab 01.01.2027 (BMAS);
 *   Minijob-Grenze 603 €/Monat (2026), 633 €/Monat (ab 01.01.2027),
 *   Minijob-Zentrale (13,90 € × 130 ÷ 3 = 603 €)
 *
 * HINWEIS: Die Brutto-Netto-Berechnung ist eine vereinfachte
 * Lohnsteuer-Schätzung (kein amtlicher Programmablaufplan des BMF).
 * Sie ersetzt keine Lohnabrechnung und keine Steuerberatung.
 */

/** Deutsche Zahl parsen: "3.500,50" -> 3500.5 ; "3500,50" -> 3500.5 */
export function parseDE(value: string): number {
  const cleaned = value.replace(/\s/g, "").replace(/\./g, "").replace(",", ".");
  const n = parseFloat(cleaned);
  return Number.isFinite(n) ? n : 0;
}

/** Deutsche Zahl formatieren: 2364.42 -> "2.364,42" */
export function fmtEUR(n: number, digits = 2): string {
  return n.toLocaleString("de-DE", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

/** Deutsche Zahl ohne Währungszeichen: 50 -> "50,00" */
export function fmtNum(n: number, digits = 2): string {
  return n.toLocaleString("de-DE", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

/* ------------------------------------------------------------------ */
/* Brutto-Netto-Rechner 2026                                           */
/* ------------------------------------------------------------------ */

export const TAX_2026 = {
  grundfreibetrag: 12348,
  bbgRV: 8450, // Beitragsbemessungsgrenze Renten-/Arbeitslosenversicherung (€/Monat)
  bbgKV: 5812.5, // Beitragsbemessungsgrenze Kranken-/Pflegeversicherung (€/Monat)
  rvAN: 0.093, // Rentenversicherung Arbeitnehmeranteil (18,6 % / 2)
  avAN: 0.013, // Arbeitslosenversicherung Arbeitnehmeranteil (2,6 % / 2)
  kvAN: 0.0875, // Krankenversicherung AN: (14,6 % + 2,9 % Zusatzbeitrag) / 2
  pvAN: 0.018, // Pflegeversicherung AN (3,6 % / 2)
  pvKinderlos: 0.006, // Zuschlag kinderlos ab 23 Jahre (0,6 %)
  werbungskostenpauschale: 1230,
  sonderausgabenpauschale: 36,
  entlastungKlasse2: 4260, // Entlastungsbetrag Alleinerziehende (§ 24b EStG)
  soliFreigrenze: 20350,
  soliGleitzone: 0.119,
} as const;

/** Tarifliche Einkommensteuer 2026 nach § 32a EStG (auf volle Euro abgerundet). */
export function est2026(zve: number): number {
  const x = Math.max(0, Math.floor(zve));
  if (x <= 12348) return 0;
  if (x <= 17799) {
    const y = (x - 12348) / 10000;
    return Math.floor((914.51 * y + 1400) * y);
  }
  if (x <= 69878) {
    const z = (x - 17799) / 10000;
    return Math.floor((173.1 * z + 2397) * z + 1034.87);
  }
  if (x <= 277825) return Math.floor(0.42 * x - 11135.63);
  return Math.floor(0.45 * x - 19470.38);
}

export type Steuerklasse = "1" | "2" | "3" | "4" | "5" | "6";

export interface BruttoNettoInput {
  brutto: number; // €/Monat
  steuerklasse: Steuerklasse;
  kirchensteuer: 0 | 8 | 9; // % der Lohnsteuer
  kinderlos: boolean; // kinderlos und über 23 (Pflegezuschlag)
}

export interface BruttoNettoResult {
  brutto: number;
  rv: number;
  av: number;
  kv: number;
  pv: number;
  sv: number;
  zve: number;
  steuerJahr: number;
  steuerMonat: number;
  soliMonat: number;
  kistMonat: number;
  netto: number;
  nettoJahr: number;
  abgabenProzent: number;
}

export function bruttoNetto(inp: BruttoNettoInput): BruttoNettoResult {
  const b = inp.brutto;
  const bbgRV = Math.min(b, TAX_2026.bbgRV);
  const bbgKV = Math.min(b, TAX_2026.bbgKV);
  const rv = bbgRV * TAX_2026.rvAN;
  const av = bbgRV * TAX_2026.avAN;
  const kv = bbgKV * TAX_2026.kvAN;
  const pv =
    bbgKV * TAX_2026.pvAN + (inp.kinderlos ? bbgKV * TAX_2026.pvKinderlos : 0);
  const sv = rv + av + kv + pv;

  let zve =
    b * 12 -
    sv * 12 -
    TAX_2026.werbungskostenpauschale -
    TAX_2026.sonderausgabenpauschale;
  if (inp.steuerklasse === "2") zve -= TAX_2026.entlastungKlasse2;

  let steuerJahr: number;
  if (inp.steuerklasse === "3") {
    // Splitting: doppelter Tarif auf das halbe zvE
    steuerJahr = 2 * est2026(Math.max(zve / 2, 0));
  } else if (inp.steuerklasse === "5" || inp.steuerklasse === "6") {
    // Vereinfachung (wie auf der bisherigen Website): Grundfreibetrag wird
    // für Klasse V/VI nicht abgezogen.
    steuerJahr = est2026(Math.max(zve + TAX_2026.grundfreibetrag, 0));
  } else {
    steuerJahr = est2026(Math.max(zve, 0));
  }

  const soli =
    steuerJahr > TAX_2026.soliFreigrenze
      ? Math.min(
          0.055 * steuerJahr,
          TAX_2026.soliGleitzone * (steuerJahr - TAX_2026.soliFreigrenze),
        )
      : 0;
  const kist = (steuerJahr * inp.kirchensteuer) / 100;

  const steuerMonat = steuerJahr / 12;
  const soliMonat = soli / 12;
  const kistMonat = kist / 12;
  const netto = b - sv - steuerMonat - soliMonat - kistMonat;

  return {
    brutto: b,
    rv,
    av,
    kv,
    pv,
    sv,
    zve: Math.max(0, zve),
    steuerJahr,
    steuerMonat,
    soliMonat,
    kistMonat,
    netto,
    nettoJahr: netto * 12,
    abgabenProzent: b > 0 ? ((b - netto) / b) * 100 : 0,
  };
}

/* ------------------------------------------------------------------ */
/* Prozentrechner                                                        */
/* ------------------------------------------------------------------ */

export const prozentwert = (p: number, g: number) => (g * p) / 100;
export const prozentsatz = (w: number, g: number) => (g === 0 ? 0 : (w / g) * 100);
export const grundwert = (w: number, p: number) => (p === 0 ? 0 : (w * 100) / p);
export const rabattPreis = (preis: number, r: number, art: "minus" | "plus") =>
  art === "minus" ? preis * (1 - r / 100) : preis * (1 + r / 100);

/* ------------------------------------------------------------------ */
/* Mehrwertsteuer-Rechner (§ 12 UStG: 19 % / 7 %)                       */
/* ------------------------------------------------------------------ */

export interface MwstResult {
  netto: number;
  mwst: number;
  brutto: number;
}

export function mwst(
  betrag: number,
  satz: number,
  typ: "netto" | "brutto",
): MwstResult {
  if (typ === "netto") {
    const mwstBetrag = (betrag * satz) / 100;
    return { netto: betrag, mwst: mwstBetrag, brutto: betrag + mwstBetrag };
  }
  const netto = betrag / (1 + satz / 100);
  return { netto, mwst: betrag - netto, brutto: betrag };
}

/* ------------------------------------------------------------------ */
/* Arbeitszeitrechner (§ 3, § 4 ArbZG)                                 */
/* ------------------------------------------------------------------ */

export function timeToMin(t: string): number {
  const [h = "0", m = "0"] = (t || "00:00").split(":");
  return (parseInt(h, 10) || 0) * 60 + (parseInt(m, 10) || 0);
}

export function minToHM(min: number): string {
  const m = Math.round(min);
  const h = Math.floor(m / 60);
  const rest = m % 60;
  return `${h} Std. ${String(rest).padStart(2, "0")} Min.`;
}

export interface ArbeitszeitResult {
  anwesenheit: number; // Minuten
  arbeit: number; // Minuten
  arbeitDezimal: number; // Stunden als Dezimalzahl
  soll: number; // Minuten
  diff: number; // Minuten (+ Überstunden / − Fehlzeit)
  fehler: string | null;
}

export function arbeitszeit(
  start: string,
  ende: string,
  pauseMin: number,
  sollStd: number,
): ArbeitszeitResult {
  const s = timeToMin(start);
  const e = timeToMin(ende);
  let anwesenheit = e - s;
  if (anwesenheit < 0) anwesenheit += 24 * 60; // Nachtschicht über Mitternacht
  const arbeit = anwesenheit - pauseMin;
  if (arbeit < 0) {
    return {
      anwesenheit,
      arbeit: 0,
      arbeitDezimal: 0,
      soll: sollStd * 60,
      diff: 0,
      fehler: "Die Pause ist länger als die Anwesenheitszeit. Bitte prüfen Sie Ihre Eingaben.",
    };
  }
  return {
    anwesenheit,
    arbeit,
    arbeitDezimal: arbeit / 60,
    soll: sollStd * 60,
    diff: arbeit - sollStd * 60,
    fehler: null,
  };
}

/** Gesetzliche Mindestpause nach § 4 ArbZG. */
export function mindestpause(arbeitsstunden: number): number {
  if (arbeitsstunden > 9) return 45;
  if (arbeitsstunden > 6) return 30;
  return 0;
}

/* ------------------------------------------------------------------ */
/* Taschenrechner (sicherer Ausdruck-Parser, kein eval/Function)        */
/* ------------------------------------------------------------------ */

/** Wertet einen Ausdruck mit + − * / % ( ) und Dezimalzahlen aus. */
export function evalExpr(expr: string): number | null {
  const matched = expr.match(/(\d+\.?\d*|\+|\-|\*|\/|%|\(|\))/g);
  if (!matched) return null;
  const tokens: string[] = matched;
  let pos = 0;

  function peek(): string | undefined {
    return tokens[pos];
  }
  function next(): string | undefined {
    return tokens[pos++];
  }

  function parsePrimary(): number | null {
    const t = next();
    if (t === undefined) return null;
    if (t === "(") {
      const v = parseAddSub();
      if (next() !== ")") return null;
      return v;
    }
    if (t === "-") {
      const v = parsePrimary();
      return v === null ? null : -v;
    }
    const n = parseFloat(t);
    return Number.isFinite(n) ? n : null;
  }

  function parseMulDiv(): number | null {
    let v = parsePrimary();
    if (v === null) return null;
    while (peek() === "*" || peek() === "/" || peek() === "%") {
      const op = next();
      const r = parsePrimary();
      if (r === null) return null;
      if (op === "*") v = v * r;
      else if (op === "/") {
        if (r === 0) return null;
        v = v / r;
      } else v = v % r;
    }
    return v;
  }

  function parseAddSub(): number | null {
    let v = parseMulDiv();
    if (v === null) return null;
    while (peek() === "+" || peek() === "-") {
      const op = next();
      const r = parseMulDiv();
      if (r === null) return null;
      v = op === "+" ? v + r : v - r;
    }
    return v;
  }

  const result = parseAddSub();
  if (result === null || pos !== tokens.length) return null;
  return Number.isFinite(result) ? result : null;
}

/* ------------------------------------------------------------------ */
/* Stundenlohnrechner (Mindestlohn / Minijob)                          */
/* ------------------------------------------------------------------ */

/**
 * Gesetzlicher Mindestlohn und Minijob-Grenze.
 * Geprüft am 11. Dezember 2026 (BMAS / Minijob-Zentrale, siehe Kopfkommentar).
 */
export const MINDESTLOHN = {
  jahr2026: 13.9, // €/Std. ab 01.01.2026
  jahr2027: 14.6, // €/Std. ab 01.01.2027
  minijobGrenze2026: 603, // €/Monat 2026
  minijobGrenze2027: 633, // €/Monat ab 01.01.2027
} as const;

/** Stunden im Monat bei Wochenstunden: Wochenstunden × 13 ÷ 3 (52 Wochen ÷ 12 Monate). */
export function monatsstunden(wochenstunden: number): number {
  return (wochenstunden * 13) / 3;
}

export interface StundenlohnInput {
  monatsbrutto: number; // €/Monat
  wochenstunden: number;
  urlaubstage: number; // pro Jahr; 0 = kein Urlaub abgezogen
  nettoMonat?: number; // optional: Netto-Monatsgehalt für Netto-Stundenlohn
}

export interface StundenlohnResult {
  stundenlohn: number; // Brutto-Stundenlohn
  monatsstunden: number;
  monatsbrutto: number;
  jahresbrutto: number;
  jahresstunden: number; // Wochenstunden × 52
  urlaubsstunden: number; // Urlaubstage × (Wochenstunden / 5) — Annahme: 5-Tage-Woche
  gearbeiteteStunden: number; // Jahresstunden − Urlaubsstunden
  effektiv: number; // effektiver Stundenlohn: Jahresbrutto ÷ gearbeitete Stunden
  nettoStundenlohn: number | null;
  abstand2026: number; // Stundenlohn − Mindestlohn 2026 (€/Std.)
  abstand2027: number; // Stundenlohn − Mindestlohn 2027 (€/Std.)
  minijob2026: boolean; // Monatsbrutto ≤ 603 €
  minijobMaxStunden: number; // 603 € ÷ 13,90 € = max. Stunden/Monat zum Mindestlohn
}

export function stundenlohn(inp: StundenlohnInput): StundenlohnResult {
  const ms = monatsstunden(inp.wochenstunden);
  const stundenlohnWert = ms > 0 ? inp.monatsbrutto / ms : 0;
  const jahresbrutto = inp.monatsbrutto * 12;
  const jahresstunden = inp.wochenstunden * 52;
  const tagesstunden = inp.wochenstunden / 5; // Annahme: 5-Tage-Woche
  const urlaubsstunden = inp.urlaubstage * tagesstunden;
  const gearbeitet = Math.max(0, jahresstunden - urlaubsstunden);
  const effektiv = gearbeitet > 0 ? jahresbrutto / gearbeitet : 0;
  return {
    stundenlohn: stundenlohnWert,
    monatsstunden: ms,
    monatsbrutto: inp.monatsbrutto,
    jahresbrutto,
    jahresstunden,
    urlaubsstunden,
    gearbeiteteStunden: gearbeitet,
    effektiv,
    nettoStundenlohn:
      inp.nettoMonat != null && inp.nettoMonat > 0 && ms > 0
        ? inp.nettoMonat / ms
        : null,
    abstand2026: stundenlohnWert - MINDESTLOHN.jahr2026,
    abstand2027: stundenlohnWert - MINDESTLOHN.jahr2027,
    minijob2026:
      inp.monatsbrutto > 0 && inp.monatsbrutto <= MINDESTLOHN.minijobGrenze2026,
    minijobMaxStunden:
      MINDESTLOHN.minijobGrenze2026 / MINDESTLOHN.jahr2026,
  };
}

/** Monats- und Jahresgehalt aus einem Stundenlohn (Umkehrung). */
export function gehaltAusStundenlohn(stundenlohnWert: number, wochenstunden: number) {
  const ms = monatsstunden(wochenstunden);
  const monatsbrutto = stundenlohnWert * ms;
  return { monatsstunden: ms, monatsbrutto, jahresbrutto: monatsbrutto * 12 };
}
