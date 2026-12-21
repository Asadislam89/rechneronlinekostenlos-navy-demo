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
 * Die Lohnsteuer folgt dem amtlichen Programmablaufplan (PAP) 2026 des
 * BMF (Anlage 1, Stand 12.11.2025) inkl. Vorsorgepauschale in der ab
 * 2026 geltenden Fassung (BMF-Schreiben v. 14.08.2025, IV C 5 -
 * S 2367/00012/004/033): Mindestvorsorgepauschale abgeschafft, neuer
 * Teilbetrag Arbeitslosenversicherung mit 1.900-€-Höchstbetrag in der
 * Günstigerprüfung. Annahmen: gesetzlich versichert in allen Zweigen,
 * Zusatzbeitrag = Durchschnitt 2,9 %, keine ELStAM-Freibeträge, keine
 * Versorgungsbezüge. Sie ersetzt keine Lohnabrechnung/Steuerberatung.
 */

/**
 * Zahl parsen — deutsches Format UND Punkt-Dezimal werden akzeptiert:
 *   "3.500,50" -> 3500.5   (Tausenderpunkt + Dezimalkomma)
 *   "3500,50"  -> 3500.5   (Dezimalkomma)
 *   "3500.50"  -> 3500.5   (Dezimalpunkt, z. B. Handy-Tastatur)
 *   "7.5"      -> 7.5      (Dezimalpunkt)
 *   "0.5"      -> 0.5
 *   "1.234"    -> 1234     (MEHRDEUTIG: Punkt + genau 3 Endziffern ohne
 *                           Komma wird deutsch als Tausenderpunkt gelesen;
 *                           wer 1,234 meint, schreibt "1,234")
 *   "1.234.567,89" -> 1234567.89
 * Regel: Komma vorhanden -> Punkte sind Tausendertrenner, Komma ist
 * Dezimaltrenner. Kein Komma, aber ein Punkt mit 1–2 (oder mehr als 3)
 * Endziffern -> Dezimalpunkt. Punkt mit genau 3 Endziffern (und ggf.
 * weiteren 3er-Gruppen) -> Tausendertrenner.
 */
export function parseDE(value: string): number {
  const s = value.replace(/\s/g, "").replace(/€/g, "");
  if (!s) return 0;
  let normalized: string;
  if (s.includes(",")) {
    // Deutsches Format: Punkte = Tausender, Komma = Dezimal
    normalized = s.replace(/\./g, "").replace(",", ".");
  } else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) {
    // Nur 3er-Gruppen nach Punkten: Tausendertrenner (deutsche Lesart)
    normalized = s.replace(/\./g, "");
  } else {
    // Dezimalpunkt (oder ganze Zahl)
    normalized = s;
  }
  const n = parseFloat(normalized);
  return Number.isFinite(n) ? n : 0;
}

/**
 * Strenge Eingabe-Prüfung für alle Rechner (Claude-Verdict 21.12.2026):
 * "abc" oder negative Werte geben eine deutsche Fehlermeldung statt
 * still 0 als Ergebnis zu zeigen. Erlaubt: deutsches Format
 * (3.500,50 / 3500,50 / 1.234) und Dezimalpunkt (3500.50).
 */
export interface ZahlPruefung { wert: number | null; fehler: string | null; }
export function parseZahl(value: string, feld: string): ZahlPruefung {
  const s = value.trim().replace(/\s/g, "").replace(/€/g, "");
  if (!s) return { wert: null, fehler: `Bitte ${feld} eingeben.` };
  const gueltig =
    /^-?(\d{1,3}(\.\d{3})+|\d+)(,\d+)?$/.test(s) || /^-?\d+\.\d{1,2}$/.test(s);
  if (!gueltig)
    return { wert: null, fehler: `Bitte für ${feld} eine gültige Zahl eingeben, zum Beispiel 3.500,50.` };
  const n = parseDE(s);
  if (!Number.isFinite(n))
    return { wert: null, fehler: `Bitte für ${feld} eine gültige Zahl eingeben, zum Beispiel 3.500,50.` };
  if (n < 0)
    return { wert: null, fehler: `${feld} darf nicht negativ sein. Bitte einen Wert ab 0 eingeben.` };
  return { wert: n, fehler: null };
}
/** Erster Fehler aus mehreren Prüfungen oder null. */
export function ersterFehler(...pruefungen: ZahlPruefung[]): string | null {
  for (const p of pruefungen) if (p.fehler) return p.fehler;
  return null;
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
  pvSachsenAN: 0.023, // PV Arbeitnehmeranteil Sachsen (§ 58 Abs. 3 SGB XI)
  pvAbschlagProKind: 0.0025, // PV-Abschlag je Kind ab dem 2. Kind (max. 4)
  kvVorsorgeAN: 0.0845, // Vorsorgepauschale KV: ermäßigter Satz 14,0 %/2 + Zusatzbeitrag 2,9 %/2
  kinderfreibetrag: 4878, // je Elternteil und Kind 2026 (nur Soli/KiSt-Basis)
  vorsorgeHoechstbetrag: 1900, // Deckel KV/PV + AV in der Günstigerprüfung (PAP 2026)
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
export type Rechenjahr = 2026 | 2027;

/**
 * Sozialversicherungswerte 2027 (Demo RLK-02, geprüft 21.12.2026):
 * BBG RV/AV 8.850 €, KV/PV 6.375 € (BGBl. 2026 I Nr. 387, verkündet);
 * Pflege 3,6 %, Kinderlosenzuschlag 0,9 % (gesamt 4,5 %), Sachsen
 * AN-Anteil 2,3 % (kinderlos 3,2 %), Kinderabschlag 0,25 % je Kind
 * ab dem 2. — Bundesrat 18.12.2026 gebilligt, Verkündung noch
 * ausstehend (AOK/TK Beitragstabellen 2027). Zusatzbeitrag 2,9 %
 * (BMG 30.10.2026). Mindestlohn 14,60 €, Minijob-Grenze 633 €
 * (MiLoV5 / Minijob-Zentrale). Lohnsteuer: PAP 2027 amtlich noch
 * nicht bekannt — Übergangsregelung BMF 04.12.2026, daher PAP 2026
 * (Vorschau), keine Entwurfswerte.
 */
export const TAX_2027 = {
  ...TAX_2026,
  bbgRV: 8850,
  bbgKV: 6375,
  pvKinderlos: 0.009,
} as const;

export interface BruttoNettoInput {
  brutto: number; // €/Monat
  steuerklasse: Steuerklasse;
  kirchensteuer: 0 | 8 | 9; // % der Lohnsteuer (Bemessung: JBMG)
  kinderlos: boolean; // kinderlos und über 23 (PV-Zuschlag; nur ohne Kinder)
  kinder?: number; // Kinderzahl (PV-Abschlag ab 2. Kind, Kinderfreibetrag)
  sachsen?: boolean; // Arbeitsort Sachsen (höherer PV-Arbeitnehmeranteil)
  jahr?: Rechenjahr; // 2026 (Standard) oder 2027 (Vorschau Lohnsteuer PAP 2026)
}

export interface BruttoNettoResult {
  brutto: number;
  rv: number;
  av: number;
  kv: number;
  pv: number;
  pvSatzAN: number; // angewandter PV-Arbeitnehmersatz (z. B. 0,024)
  sv: number;
  vorsorgepauschaleJahr: number; // amtliche Vorsorgepauschale (PAP 2026)
  vorsorgeRV: number; // Teilbetrag Rentenversicherung / Jahr
  vorsorgeKVPV: number; // Teilbetrag Kranken-/Pflegeversicherung / Jahr
  vorsorgeAVWirksam: boolean; // AV-Teilbetrag hat die Günstigerprüfung gewonnen
  kinderfreibetragJahr: number; // nur für Soli/Kirchensteuer
  zve: number;
  steuerJahr: number;
  steuerMonat: number;
  soliMonat: number;
  kistMonat: number;
  netto: number;
  nettoJahr: number;
  abgabenProzent: number;
}

/** Lohnsteuer Klasse V/VI nach § 39b Abs. 2 Satz 7 EStG (PAP UP5-6). */
function steuerKlasse56(zve: number): number {
  const W1 = 14071;
  const W2 = 34939;
  const W3 = 222260;
  const up56 = (zx: number) =>
    Math.max(
      2 * (est2026(Math.floor(1.25 * zx)) - est2026(Math.floor(0.75 * zx))),
      Math.floor(0.14 * zx),
    );
  const zzx = Math.max(0, Math.floor(zve));
  let st = up56(Math.min(zzx, W2));
  if (zzx > W1) {
    let vergl = st;
    if (zzx > W3) vergl = Math.floor(Math.floor(st + (W3 - W2) * 0.42) + (zzx - W3) * 0.45);
    else if (zzx > W2) vergl = Math.floor(st + (zzx - W2) * 0.42);
    const hoch = Math.floor(up56(W1) + (zzx - W1) * 0.42);
    st = Math.min(vergl, hoch);
  }
  return st;
}

/** Jahreslohnsteuer aus dem zvE, je Steuerklasse (PAP MLSTJAHR). */
function jahresLohnsteuer(zve: number, klasse: Steuerklasse): number {
  if (klasse === "3") return 2 * est2026(Math.max(0, Math.floor(zve / 2)));
  if (klasse === "5" || klasse === "6") return steuerKlasse56(zve);
  return est2026(Math.max(0, zve));
}

export function bruttoNetto(inp: BruttoNettoInput): BruttoNettoResult {
  const b = inp.brutto;
  const kinder = Math.max(0, Math.floor(inp.kinder ?? 0));
  const klasse = inp.steuerklasse;
  const T = inp.jahr === 2027 ? TAX_2027 : TAX_2026;

  // --- Pflegeversicherungssatz (Arbeitnehmeranteil) ---
  let pvSatzAN = inp.sachsen ? T.pvSachsenAN : T.pvAN;
  if (kinder === 0 && inp.kinderlos) {
    pvSatzAN += T.pvKinderlos;
  } else if (kinder >= 2) {
    // Abschlag 0,25 Prozentpunkte je Kind ab dem 2., höchstens 4-mal
    pvSatzAN -= Math.min(kinder - 1, 4) * T.pvAbschlagProKind;
  }

  // --- Tatsächliche Sozialabgaben (Monat) ---
  const bbgRV = Math.min(b, T.bbgRV);
  const bbgKV = Math.min(b, T.bbgKV);
  const rv = bbgRV * T.rvAN;
  const av = bbgRV * T.avAN;
  const kv = bbgKV * T.kvAN;
  const pv = bbgKV * pvSatzAN;
  const sv = rv + av + kv + pv;

  // --- Amtliche Vorsorgepauschale 2026 (PAP UPEVP/MVSPKVPV/MVSPHB) ---
  const jahreslohn = b * 12;
  const vorsorgeRV = Math.min(jahreslohn, T.bbgRV * 12) * T.rvAN;
  // KV in der Vorsorgepauschale mit ermäßigtem Satz (7,0 % + halber
  // Zusatzbeitrag = 8,45 %), NICHT mit dem vollen Abzugssatz 8,75 %.
  const vorsorgeKVPV =
    Math.min(jahreslohn, T.bbgKV * 12) * (T.kvVorsorgeAN + pvSatzAN);
  let vorsorgepauschaleJahr: number;
  let vorsorgeAVWirksam = false;
  if (klasse === "6") {
    // Klasse VI: kein AV-Teilbetrag in der Günstigerprüfung
    vorsorgepauschaleJahr = Math.ceil(vorsorgeRV + vorsorgeKVPV);
  } else {
    const vorsorgeAV = Math.min(jahreslohn, T.bbgRV * 12) * T.avAN;
    const mitAV = Math.min(vorsorgeKVPV + vorsorgeAV, T.vorsorgeHoechstbetrag);
    vorsorgeAVWirksam = mitAV > vorsorgeKVPV;
    vorsorgepauschaleJahr = Math.ceil(
      vorsorgeRV + Math.max(vorsorgeKVPV, mitAV),
    );
  }

  // --- Zu versteuerndes Einkommen (PAP MZTABFB) ---
  // Klasse VI: kein Arbeitnehmer-/Sonderausgaben-Pauschbetrag.
  const tabellenFreibetraege =
    klasse === "6"
      ? 0
      : Math.min(T.werbungskostenpauschale, jahreslohn) +
        T.sonderausgabenpauschale +
        (klasse === "2" ? T.entlastungKlasse2 : 0);
  const zve = jahreslohn - tabellenFreibetraege - vorsorgepauschaleJahr;

  const steuerJahr = jahresLohnsteuer(zve, klasse);
  // Monatslohnsteuer: auf Cent abrunden (PAP UPANTEIL)
  const steuerMonat = Math.floor((steuerJahr * 100) / 12) / 100;

  // --- Kinderfreibetrag: senkt NICHT die Lohnsteuer, nur Soli/KiSt ---
  // Annahme je Kind: Klasse I halber, II/III voller, IV halber
  // Freibetrag (beide Elternteile zusammen 9.756 €), V/VI keiner.
  const kfbFaktor =
    klasse === "1" || klasse === "4" ? 0.5 : klasse === "2" || klasse === "3" ? 1 : 0;
  const kinderfreibetragJahr = kinder * kfbFaktor * 2 * T.kinderfreibetrag;
  const jbmg = jahresLohnsteuer(zve - kinderfreibetragJahr, klasse);

  const soliFreigrenze = T.soliFreigrenze * (klasse === "3" ? 2 : 1);
  const soliJahr =
    jbmg > soliFreigrenze
      ? Math.min(
          Math.ceil(jbmg * 0.055 * 100) / 100,
          Math.ceil((jbmg - soliFreigrenze) * T.soliGleitzone * 100) / 100,
        )
      : 0;
  const soliMonat = Math.floor((soliJahr * 100) / 12) / 100;
  // Kirchensteuer auf die Monats-Bemessungsgrundlage (Kappung je nach
  // Bundesland hier nicht eingerechnet, siehe Hinweis auf der Seite).
  const kistMonat =
    (Math.floor((jbmg * 100) / 12) / 100) * (inp.kirchensteuer / 100);

  const netto = b - sv - steuerMonat - soliMonat - kistMonat;

  return {
    brutto: b,
    rv,
    av,
    kv,
    pv,
    pvSatzAN,
    sv,
    vorsorgepauschaleJahr,
    vorsorgeRV,
    vorsorgeKVPV,
    vorsorgeAVWirksam,
    kinderfreibetragJahr,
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
/* Wunschnetto-Rechner (Netto -> Brutto, Umkehrung von bruttoNetto)      */
/* ------------------------------------------------------------------ */

export interface WunschnettoInput {
  netto: number; // gewünschtes Nettogehalt €/Monat
  steuerklasse: Steuerklasse;
  kirchensteuer: 0 | 8 | 9;
  kinderlos: boolean;
  kinder?: number;
  sachsen?: boolean;
  jahr?: Rechenjahr;
}

export interface WunschnettoResult extends BruttoNettoResult {
  wunschnetto: number;
  /** erreichtes Netto minus Wunschnetto (Betrag unter einem halben
      Cent; auf den Cent gerundet gleich dem Wunschnetto) */
  differenz: number;
}

/**
 * Findet das Bruttogehalt (auf den Cent genau), mit dem das
 * gewünschte Netto auf den Cent genau erreicht wird. Keine eigene Steuerlogik: Die
 * verifizierte Funktion bruttoNetto() (amtlicher PAP 2026) wird per
 * binärer Suche über Cent-Beträge umgekehrt. Netto steigt monoton mit
 * dem Brutto, deshalb ist die Suche eindeutig.
 */
export function wunschnetto(inp: WunschnettoInput): WunschnettoResult {
  const ziel = inp.netto;
  const basis = {
    steuerklasse: inp.steuerklasse,
    kirchensteuer: inp.kirchensteuer,
    kinderlos: inp.kinderlos,
    kinder: inp.kinder,
    sachsen: inp.sachsen,
    jahr: inp.jahr,
  };
  const nettoBei = (bruttoCent: number) =>
    bruttoNetto({ brutto: bruttoCent / 100, ...basis }).netto;

  // Obergrenze verdoppeln, bis das Ziel erreicht ist (Sicherheitskappe
  // 100 Mio. € Brutto, weit über jedem realen Gehalt).
  let hiCent = Math.max(100, Math.ceil(ziel * 2 * 100));
  while (nettoBei(hiCent) < ziel && hiCent < 10_000_000_000) {
    hiCent *= 2;
  }
  // Binäre Suche: kleinstes Brutto in Cent mit Netto >= Ziel.
  let loCent = 0;
  while (loCent < hiCent) {
    const mid = Math.floor((loCent + hiCent) / 2);
    if (nettoBei(mid) >= ziel) hiCent = mid;
    else loCent = mid + 1;
  }
  // Die Monatslohnsteuer wird auf Cent abgerundet (PAP UPANTEIL),
  // deshalb ist das Netto nicht streng monoton: Knapp unter einer
  // glatten Bruttozahl kann das Netto schon das Ziel erreichen
  // (z. B. 4.499,90 € -> 2.871,09 € gerundet, exakt aber
  // 4.500,00 € -> 2.871,09 €). Darum im Fenster um das Suchergebnis
  // den Cent-Betrag wählen, dessen Netto dem Wunschnetto am
  // nächsten kommt und auf den Cent gerundet gleich ist.
  let bestCent = loCent;
  let bestDiff = Number.POSITIVE_INFINITY;
  const zielCent = Math.round(ziel * 100);
  for (let c = Math.max(0, loCent - 1000); c <= loCent + 1000; c++) {
    const n = nettoBei(c);
    if (Math.round(n * 100) !== zielCent) continue;
    const diff = Math.abs(n - ziel);
    if (diff < bestDiff - 1e-12) {
      bestDiff = diff;
      bestCent = c;
    }
  }
  const result = bruttoNetto({ brutto: bestCent / 100, ...basis });
  return { ...result, wunschnetto: ziel, differenz: result.netto - ziel };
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
  // Negative Pause/Soll sind keine gültigen Eingaben: auf 0 begrenzen
  // (die Oberfläche zeigt dazu einen Hinweis).
  const pause = Math.max(0, pauseMin);
  const sollStdClamped = Math.min(24, Math.max(0, sollStd));
  const arbeit = anwesenheit - pause;
  if (arbeit < 0) {
    return {
      anwesenheit,
      arbeit: 0,
      arbeitDezimal: 0,
      soll: sollStdClamped * 60,
      diff: 0,
      fehler: "Die Pause ist länger als die Anwesenheitszeit. Bitte prüfen Sie Ihre Eingaben.",
    };
  }
  return {
    anwesenheit,
    arbeit,
    arbeitDezimal: arbeit / 60,
    soll: sollStdClamped * 60,
    diff: arbeit - sollStdClamped * 60,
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

/* ------------------------------------------------------------------ */
/* Rentenrechner (gesetzliche Rente, Werte 2026)                       */
/* ------------------------------------------------------------------ */

/**
 * Amtliche Werte der gesetzlichen Rentenversicherung, geprüft am
 * 13. Dezember 2026:
 * - Aktueller Rentenwert: 42,52 € ab 01.07.2026 (vorher 40,79 €),
 *   Rentenanpassung +4,24 %, bundeseinheitlich seit 01.07.2023 —
 *   Rentenwertbestimmungsverordnung 2026 (BMAS / Deutsche
 *   Rentenversicherung). Standardrente (45 Entgeltpunkte) damit
 *   1.913,40 € brutto im Monat.
 * - Vorläufiges Durchschnittsentgelt 2026: 51.944 €/Jahr;
 *   Beitragsbemessungsgrenze RV 2026: 101.400 €/Jahr (8.450 €/Monat) —
 *   Sozialversicherungsrechengrößen-Verordnung 2026 vom 24.11.2025
 *   (BGBl. 2025 I Nr. 278), gesetze-im-internet.de.
 * - Beitragssatz Rentenversicherung: 18,6 % (je 9,3 % Arbeitnehmer /
 *   Arbeitgeber) — Deutsche Rentenversicherung.
 * - Rentenformel (§ 64 SGB VI): Monatsrente = Entgeltpunkte ×
 *   Zugangsfaktor × aktueller Rentenwert × Rentenartfaktor (Altersrente
 *   1,0). Entgeltpunkte je Jahr = beitragspflichtiges Jahresentgelt
 *   (höchstens BBG) ÷ Durchschnittsentgelt.
 * - Regelaltersgrenze (§ 35, § 235 SGB VI): Jahrgang 1958 = 66 Jahre,
 *   danach +2 Monate je Jahrgang, ab Jahrgang 1964 = 67 Jahre.
 * - Zugangsfaktor (§ 77 SGB VI): −0,3 % je Monat vorzeitigen Beginns
 *   (bei Beginn mit 63 und Regelaltersgrenze 67 höchstens −14,4 %),
 *   +0,5 % je Monat späteren Beginns.
 * - Abzüge aus der Rente (KVdR): Krankenversicherung Rentneranteil
 *   8,75 % (Hälfte von 14,6 % + durchschnittlichem Zusatzbeitrag
 *   2,9 % für 2026), Pflegeversicherung 3,6 % allein (kinderlos
 *   4,2 % mit Zuschlag 0,6 Prozentpunkte).
 *
 * HINWEIS: Vereinfachte Schätzung mit den Werten von heute — keine
 * amtliche Rentenberechnung, kein Rentenbescheid. Künftige
 * Rentenanpassungen, Lohnänderungen, Kindererziehungs-/Pflegezeiten
 * und Steuern sind nicht eingerechnet.
 */
export const RENTE_2026 = {
  rentenwert: 42.52, // € je Entgeltpunkt, ab 01.07.2026
  durchschnittsentgelt: 51944, // €/Jahr, vorläufig 2026
  bbgJahr: 101400, // Beitragsbemessungsgrenze RV 2026, €/Jahr
  beitragssatz: 0.186, // 18,6 % gesamt
  kvRentnerAnteil: 0.0875, // (14,6 % + 2,9 % Zusatzbeitrag) / 2
  pvSatz: 0.036, // Pflegeversicherung, allein vom Rentner
  pvKinderlos: 0.042, // mit Kinderlosenzuschlag 0,6 Prozentpunkte
  standardrenteEP: 45, // Entgeltpunkte der Standard-/Eckrente
} as const;

/**
 * Regelaltersgrenze in Monaten (§ 35, § 235 SGB VI):
 * bis Jahrgang 1946: 65 Jahre; 1947–1958: +1 Monat je Jahrgang;
 * 1959–1963: +2 Monate je Jahrgang; ab 1964: 67 Jahre.
 */
export function regelaltersgrenzeMonate(geburtsjahr: number): number {
  if (geburtsjahr <= 1946) return 65 * 12;
  if (geburtsjahr <= 1958) return 65 * 12 + (geburtsjahr - 1946);
  if (geburtsjahr <= 1963) return 66 * 12 + (geburtsjahr - 1958) * 2;
  return 67 * 12;
}

/** Entgeltpunkte für ein Beitragsjahr (Jahresbrutto, gedeckelt an der BBG). */
export function entgeltpunkteProJahr(jahresbrutto: number): number {
  const gedeckelt = Math.min(Math.max(jahresbrutto, 0), RENTE_2026.bbgJahr);
  return gedeckelt / RENTE_2026.durchschnittsentgelt;
}

export interface RentenInput {
  geburtsjahr: number;
  bisherigeBeitragsjahre: number; // bereits zurückgelegte Beitragsjahre
  monatsbrutto: number; // durchschnittliches Brutto, €/Monat
  wunschalter: number; // gewünschtes Renteneintrittsalter in Jahren
  vorhandeneEP?: number; // optional: Entgeltpunkte laut Renteninformation
  kinderlos: boolean; // Pflege-Zuschlag
  heuteJahr?: number; // für Tests; Standard: laufendes Jahr
}

export interface RentenResult {
  alterHeute: number;
  regelaltersgrenzeMonate: number;
  epProJahr: number;
  epBisher: number;
  jahreBisWunsch: number;
  epGesamtWunsch: number;
  zugangsfaktor: number;
  abschlagProzent: number; // negativ = Abschlag, positiv = Zuschlag
  monateDifferenz: number; // Wunschbeginn minus Regelaltersgrenze (Monate)
  bruttoWunsch: number; // €/Monat zum Wunschalter
  kvAbzug: number;
  pvAbzug: number;
  nettoWunsch: number; // nach KV/PV, vor Steuern (Schätzung)
  epGesamtRegel: number;
  bruttoRegel: number; // €/Monat zur Regelaltersgrenze
  standardrente: number; // 45 EP × Rentenwert
  ueberBBG: boolean; // Jahresbrutto über der Beitragsbemessungsgrenze
}

export function rentenSchaetzung(inp: RentenInput): RentenResult {
  const heuteJahr = inp.heuteJahr ?? new Date().getFullYear();
  const alterHeute = Math.max(0, heuteJahr - inp.geburtsjahr);
  const ragMonate = regelaltersgrenzeMonate(inp.geburtsjahr);
  const jahresbrutto = inp.monatsbrutto * 12;
  const epProJahr = entgeltpunkteProJahr(jahresbrutto);
  const epBisher =
    inp.vorhandeneEP != null && inp.vorhandeneEP > 0
      ? inp.vorhandeneEP
      : Math.max(0, inp.bisherigeBeitragsjahre) * epProJahr;

  const jahreBisWunsch = Math.max(0, inp.wunschalter - alterHeute);
  const epGesamtWunsch = epBisher + jahreBisWunsch * epProJahr;

  const monateDifferenz = inp.wunschalter * 12 - ragMonate;
  const zugangsfaktor =
    monateDifferenz < 0
      ? 1 - Math.min(-monateDifferenz, 48) * 0.003 // Abschlag, höchstens 14,4 %
      : 1 + monateDifferenz * 0.005; // Zuschlag, kein Maximum

  const bruttoWunsch = epGesamtWunsch * zugangsfaktor * RENTE_2026.rentenwert;
  const kvAbzug = bruttoWunsch * RENTE_2026.kvRentnerAnteil;
  const pvAbzug =
    bruttoWunsch * (inp.kinderlos ? RENTE_2026.pvKinderlos : RENTE_2026.pvSatz);

  const jahreBisRegel = Math.max(0, ragMonate / 12 - alterHeute);
  const epGesamtRegel = epBisher + jahreBisRegel * epProJahr;
  const bruttoRegel = epGesamtRegel * RENTE_2026.rentenwert;

  return {
    alterHeute,
    regelaltersgrenzeMonate: ragMonate,
    epProJahr,
    epBisher,
    jahreBisWunsch,
    epGesamtWunsch,
    zugangsfaktor,
    abschlagProzent: (zugangsfaktor - 1) * 100,
    monateDifferenz,
    bruttoWunsch,
    kvAbzug,
    pvAbzug,
    nettoWunsch: bruttoWunsch - kvAbzug - pvAbzug,
    epGesamtRegel,
    bruttoRegel,
    standardrente: RENTE_2026.standardrenteEP * RENTE_2026.rentenwert,
    ueberBBG: jahresbrutto > RENTE_2026.bbgJahr,
  };
}

/* ------------------------------------------------------------------ */
/* Teilzeitrechner (Demo 21.12.2026)                                   */
/* ------------------------------------------------------------------ */

/**
 * Übergangsbereich (Midijob), § 20 Abs. 2 und 2a SGB IV:
 * 2026: 603,01–2.000 €, Faktor F 0,6619 (Gesamtbeitragssatz 42,3 %,
 * BMAS-Bekanntmachung BAnz AT 18.12.2025 B5). 2027: 633,01–2.000 €,
 * Faktor F 2027 vorläufig 0,6619 als Vorschau (Wert 2026
 * fortgeschrieben) — amtliche Bekanntgabe durch das BMAS steht noch
 * aus, daher Vorschau, kein amtlicher Wert 2027. Minijob-Grenze 603 € (2026) / 633 € (2027),
 * Minijob-Zentrale. Lohnsteuer PAP 2026 (2027 Übergangsregelung).
 */
export const MIDIJOB = {
  2026: { grenze: 603, faktorF: 0.6619, vorschau: false },
  2027: { grenze: 633, faktorF: 0.6619, vorschau: true },
} as const;

export type Beschaeftigungsart = "minijob" | "midijob" | "normal";

export interface TeilzeitBetragResult {
  brutto: number;
  art: Beschaeftigungsart;
  beGesamt: number | null; // beitragspflichtige Einnahme gesamt (Midijob)
  beArbeitnehmer: number | null; // BE für den Arbeitnehmeranteil (Midijob)
  svArbeitnehmer: number;
  steuer: number; // Lohnsteuer + Soli + Kirchensteuer
  netto: number;
}

export interface TeilzeitInput {
  vollBrutto: number;
  vollStunden: number;
  teilStunden: number;
  steuerklasse: Steuerklasse;
  kirchensteuer: 0 | 8 | 9;
  kinderlos: boolean;
  jahr: Rechenjahr;
}

export interface TeilzeitResult {
  anteilProzent: number;
  voll: TeilzeitBetragResult;
  teil: TeilzeitBetragResult;
  differenzBrutto: number;
  differenzNetto: number;
}

function teilzeitBetrag(brutto: number, inp: TeilzeitInput): TeilzeitBetragResult {
  const { grenze: G, faktorF: F } = MIDIJOB[inp.jahr];
  const engine = bruttoNetto({
    brutto,
    steuerklasse: inp.steuerklasse,
    kirchensteuer: inp.kirchensteuer,
    kinderlos: inp.kinderlos,
    jahr: inp.jahr,
  });
  const steuer = engine.steuerMonat + engine.soliMonat + engine.kistMonat;
  if (brutto <= G) {
    // Minijob: keine normalen Arbeitnehmer-Abzüge; Arbeitgeber zahlt
    // Pauschalen an die Minijob-Zentrale. Optionaler RV-Eigenanteil
    // und pauschale Steuer sind hier nicht abgezogen (Hinweis Seite).
    return { brutto, art: "minijob", beGesamt: null, beArbeitnehmer: null, svArbeitnehmer: 0, steuer: 0, netto: brutto };
  }
  if (brutto <= 2000) {
    const beGesamt = F * G + (2000 / (2000 - G) - (G / (2000 - G)) * F) * (brutto - G);
    const beAN = (2000 / (2000 - G)) * (brutto - G);
    const T = inp.jahr === 2027 ? TAX_2027 : TAX_2026;
    const pvSatzAN = T.pvAN + (inp.kinderlos ? T.pvKinderlos : 0);
    const svAN = beAN * (T.rvAN + T.avAN + T.kvAN + pvSatzAN);
    return {
      brutto, art: "midijob", beGesamt, beArbeitnehmer: beAN,
      svArbeitnehmer: svAN, steuer, netto: brutto - svAN - steuer,
    };
  }
  return {
    brutto, art: "normal", beGesamt: null, beArbeitnehmer: null,
    svArbeitnehmer: engine.sv, steuer, netto: engine.netto,
  };
}

export function teilzeit(inp: TeilzeitInput): TeilzeitResult {
  const anteil = inp.vollStunden > 0 ? inp.teilStunden / inp.vollStunden : 0;
  const teilBrutto = inp.vollBrutto * anteil;
  const voll = teilzeitBetrag(inp.vollBrutto, inp);
  const teil = teilzeitBetrag(teilBrutto, inp);
  return {
    anteilProzent: anteil * 100,
    voll, teil,
    differenzBrutto: voll.brutto - teil.brutto,
    differenzNetto: voll.netto - teil.netto,
  };
}

/* ------------------------------------------------------------------ */
/* Urlaubsanspruch Teilzeit (Demo 21.12.2026)                          */
/* ------------------------------------------------------------------ */

/**
 * BUrlG § 3: mindestens 24 Werktage (6-Tage-Woche) = 20 Arbeitstage
 * bei 5-Tage-Woche. § 5 Abs. 1: Teilurlaub 1/12 je vollem Monat in
 * den dort genannten Fällen; § 5 Abs. 2: Bruchteile ab einem halben
 * Tag auf volle Tage aufrunden (nur Teilurlaub).
 */
export interface UrlaubInput {
  vollTage: number; // Arbeitstage/Woche Vollzeit
  teilTage: number; // Arbeitstage/Woche Teilzeit
  vollAnspruch: number; // Urlaubstage/Jahr Vollzeit
  monate: number; // volle Monate im Kalenderjahr (1–12)
}

export interface UrlaubResult {
  anspruchJahr: number; // exakter Jahresanspruch Teilzeit
  wochen: number; // = Urlaubswochen
  gesetzlichMindestens: number; // 24 × teilTage / 6
  teilurlaubExakt: number; // anspruchJahr × monate / 12
  teilurlaubGerundet: number; // § 5 Abs. 2
}

export function urlaubTeilzeit(inp: UrlaubInput): UrlaubResult {
  const anspruchJahr = inp.vollTage > 0 ? (inp.vollAnspruch * inp.teilTage) / inp.vollTage : 0;
  const teilurlaubExakt = (anspruchJahr * Math.min(12, Math.max(0, inp.monate))) / 12;
  const bruch = teilurlaubExakt - Math.floor(teilurlaubExakt);
  return {
    anspruchJahr,
    wochen: inp.teilTage > 0 ? anspruchJahr / inp.teilTage : 0,
    gesetzlichMindestens: (24 * inp.teilTage) / 6,
    teilurlaubExakt,
    teilurlaubGerundet: bruch >= 0.5 ? Math.ceil(teilurlaubExakt) : Math.floor(teilurlaubExakt),
  };
}

/* ------------------------------------------------------------------ */
/* Calculators 3–8 (Demo 21.12.2026, noindex-Gate bis Claude Green)    */
/* ------------------------------------------------------------------ */

/**
 * Einkommensteuer: Tarif § 32a EStG 2026 (est2026, geteilte Engine),
 * Splitting § 32a Abs. 5 (doppelte Steuer auf die Hälfte), Soli
 * § 3/§ 4 SolZG (Freigrenze 20.350 € / Splitting 40.700 €, 5,5 %,
 * Milderung 11,9 %), Kirchensteuer 8/9 % der Einkommensteuer
 * (Kappung je Bundesland nicht eingerechnet). 2027: Tarif 2026 als
 * Vorschau, amtlicher Tarif 2027 noch nicht bekannt gegeben.
 */
export interface EinkommensteuerResult {
  zve: number; steuer: number; soli: number; kist: number; gesamt: number;
  durchschnittProzent: number; grenzProzent: number; nettoNachSteuer: number;
}
export function einkommensteuer(zve: number, splitting: boolean, kistSatz: 0 | 8 | 9): EinkommensteuerResult {
  const x = Math.max(0, Math.floor(zve));
  const steuerBei = (v: number) => splitting ? 2 * est2026(Math.floor(v / 2)) : est2026(v);
  const steuer = steuerBei(x);
  const freigrenze = splitting ? 40700 : 20350;
  const soli = steuer > freigrenze ? Math.min(steuer * 0.055, (steuer - freigrenze) * 0.119) : 0;
  const kist = steuer * (kistSatz / 100);
  const gesamt = steuer + soli + kist;
  return {
    zve: x, steuer, soli, kist, gesamt,
    durchschnittProzent: x > 0 ? (gesamt / x) * 100 : 0,
    grenzProzent: x > 0 ? ((steuerBei(x + 100) - steuer) / 100) * 100 : 0,
    nettoNachSteuer: x - gesamt,
  };
}

/**
 * Arbeitslosengeld I: § 149 SGB III 60 % / 67 % mit Kind (§ 32 EStG),
 * Leistungsentgelt § 153 SGB III: Bemessungsentgelt minus 20 %
 * Sozialversicherungspauschale minus pauschalierte Lohnsteuer und
 * Soli (hier aus der geteilten PAP-2026-Engine, Modellrechnung —
 * die Agentur nutzt die Lohnsteuertabelle, kleine Abweichungen
 * möglich). Bemessung gedeckelt an BBG RV/AV 8.450 € (2026) /
 * 8.850 € (2027). Voller Monat = 30 Tagessätze (§ 154 SGB III).
 * 2027 Vorschau (PAP 2026, Übergangsregelung).
 */
export interface Alg1Result {
  bemessung: number; gedeckelt: boolean; svPauschale: number; steuer: number;
  leistungsentgelt: number; satz: number; algMonat: number; algTag: number;
  bemessungTag: number; svPauschaleTag: number; steuerTag: number;
  leistungsentgeltTag: number;
}
export function alg1(bruttoMonat: number, klasse: Steuerklasse, mitKind: boolean, jahr: Rechenjahr): Alg1Result {
  const bbg = jahr === 2027 ? TAX_2027.bbgRV : TAX_2026.bbgRV;
  const bemessung = Math.min(Math.max(0, bruttoMonat), bbg);
  const engine = bruttoNetto({ brutto: bemessung, steuerklasse: klasse, kirchensteuer: 0, kinderlos: false, jahr });
  const steuer = engine.steuerMonat + engine.soliMonat;
  const svPauschale = bemessung * 0.2;
  const leistungsentgelt = Math.max(0, bemessung - svPauschale - steuer);
  const satz = mitKind ? 0.67 : 0.6;
  // Tagesmethode §§ 151, 153, 154 SGB III: Jahreswerte ÷ 365 =
  // Tagessatz, auf Cent gerundet; voller Monat = 30 Tagessätze.
  // Kontrollfall 3.000 € SK I 2026: Leistungsentgelt 2.102,00 €/Monat
  // × 12 ÷ 365 = 69,11 €/Tag, davon 60 % = 41,46 €/Tag,
  // × 30 = 1.243,80 €/Monat.
  const proTag = (monat: number) => (monat * 12) / 365;
  const leistungsentgeltTag = proTag(leistungsentgelt);
  const algTag = Math.round(leistungsentgeltTag * satz * 100) / 100;
  return {
    bemessung, gedeckelt: bruttoMonat > bbg, svPauschale, steuer,
    leistungsentgelt, satz, algMonat: algTag * 30, algTag,
    bemessungTag: proTag(bemessung), svPauschaleTag: proTag(svPauschale),
    steuerTag: proTag(steuer), leistungsentgeltTag,
  };
}

/**
 * Krankengeld: § 47 Abs. 1 SGB V — 70 % des Regelentgelts, höchstens
 * 90 % des Nettoarbeitsentgelts und höchstens das kalendertägliche
 * Netto. Regelentgelt gedeckelt an kalendertäglicher BBG KV
 * (5.812,50 €/30 = 193,75 € 2026; 6.375 €/30 = 212,50 € 2027).
 * Abzüge aus dem Krankengeld: RV 9,3 %, AV 1,3 %, PV 1,8 %
 * (Abschlag 0,25 Punkte je Kind ab dem 2., max. 4), Kinderlosen-
 * zuschlag 0,6 % (2026) / 0,9 % (2027, gebilligt) aus 80 % des
 * begrenzten Regelentgelts. Kein KV-Beitrag (§ 224 SGB V).
 * Monat = 30 Kalendertage. Modell: festes Monatsgehalt.
 */
export interface KrankengeldResult {
  regelentgeltTag: number; nettoTag: number; bruttoTag: number; grenze: "70" | "90" | "netto";
  rvTag: number; avTag: number; pvTag: number; auszahlungTag: number; auszahlungMonat: number; bruttoMonat: number;
}
export function krankengeld(bruttoMonat: number, nettoMonat: number, kinderlos: boolean, kinder: number, jahr: Rechenjahr): KrankengeldResult {
  const T = jahr === 2027 ? TAX_2027 : TAX_2026;
  const regelentgeltTag = Math.min(Math.max(0, bruttoMonat), T.bbgKV) / 30;
  const nettoTag = Math.max(0, nettoMonat) / 30;
  const a = regelentgeltTag * 0.7, b = nettoTag * 0.9;
  const bruttoTag = Math.min(a, b, nettoTag);
  const grenze = bruttoTag === a ? "70" : bruttoTag === b ? "90" : "netto";
  const pvSatz = 0.018 - (kinder >= 2 ? Math.min(kinder - 1, 4) * 0.0025 : 0);
  const pvTag = bruttoTag * pvSatz + (kinderlos && kinder === 0 ? regelentgeltTag * 0.8 * T.pvKinderlos : 0);
  const rvTag = bruttoTag * T.rvAN, avTag = bruttoTag * T.avAN;
  const auszahlungTag = bruttoTag - rvTag - avTag - pvTag;
  return { regelentgeltTag, nettoTag, bruttoTag, grenze, rvTag, avTag, pvTag, auszahlungTag, auszahlungMonat: auszahlungTag * 30, bruttoMonat: bruttoTag * 30 };
}

/** Dreisatz: a verhält sich zu b wie c zu x (proportional oder umgekehrt). */
export function dreisatz(a: number, b: number, c: number, umgekehrt: boolean): number | null {
  if (umgekehrt) return c === 0 ? null : (a * b) / c;
  return a === 0 ? null : (b * c) / a;
}

/** Tage zwischen zwei Daten (UTC, ohne Zeitzonen-Fehler). */
export interface TageResult { differenz: number; inklusiv: number; wochen: number; restTage: number; werktage: number; }
export function tageZwischen(startISO: string, endISO: string): TageResult | null {
  const s = Date.parse(`${startISO}T00:00:00Z`), e = Date.parse(`${endISO}T00:00:00Z`);
  if (!Number.isFinite(s) || !Number.isFinite(e)) return null;
  const differenz = Math.round((e - s) / 86400000);
  let werktage = 0;
  const von = Math.min(s, e), bis = Math.max(s, e);
  for (let t = von; t <= bis; t += 86400000) {
    const tag = new Date(t).getUTCDay();
    if (tag >= 1 && tag <= 5) werktage++;
  }
  const abs = Math.abs(differenz);
  return { differenz, inklusiv: abs + 1, wochen: Math.floor(abs / 7), restTage: abs % 7, werktage };
}

/** Datum plus/minus Tage (UTC). richtung: +1 vorwärts, -1 rückwärts. */
export function datumPlusMinus(startISO: string, tage: number, richtung: 1 | -1): string | null {
  const s = Date.parse(`${startISO}T00:00:00Z`);
  if (!Number.isFinite(s) || !Number.isFinite(tage) || tage < 0) return null;
  const ziel = new Date(s + richtung * Math.round(tage) * 86400000);
  return ziel.toISOString().slice(0, 10);
}

/** Alter am Stichtag in Jahren, Monaten, Tagen. */
export interface AlterResult { jahre: number; monate: number; tage: number; gesamtTage: number; }
export function alterAm(geburtISO: string, stichtagISO: string): AlterResult | null {
  const g = new Date(`${geburtISO}T00:00:00Z`), st = new Date(`${stichtagISO}T00:00:00Z`);
  if (!Number.isFinite(g.getTime()) || !Number.isFinite(st.getTime()) || st < g) return null;
  let jahre = st.getUTCFullYear() - g.getUTCFullYear();
  let monate = st.getUTCMonth() - g.getUTCMonth();
  let tage = st.getUTCDate() - g.getUTCDate();
  if (tage < 0) {
    monate--;
    tage += new Date(Date.UTC(st.getUTCFullYear(), st.getUTCMonth(), 0)).getUTCDate();
  }
  if (monate < 0) { jahre--; monate += 12; }
  return { jahre, monate, tage, gesamtTage: Math.round((st.getTime() - g.getTime()) / 86400000) };
}

/** Industrieminuten: 100 Industrieminuten = 60 echte Minuten. */
export function industrieminuten(minuten: number) {
  return { industrie: (minuten / 60) * 100, stundenDezimal: minuten / 60 };
}
export function minutenAusIndustrie(industrie: number) {
  const minuten = (industrie / 100) * 60;
  return { minuten, stundenDezimal: minuten / 60 };
}
