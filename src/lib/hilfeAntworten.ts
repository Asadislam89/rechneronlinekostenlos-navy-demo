/**
 * Antwort-Engine des Hilfe-Assistenten.
 *
 * Bewusst getrennt von der Chat-Oberfläche (components/HilfeChat.tsx),
 * damit diese regelbasierte Engine später durch einen echten
 * KI-Agenten ersetzt werden kann, ohne die Oberfläche anzufassen.
 *
 * Regeln: nur verifizierte Angaben von dieser Website, keine
 * erfundenen Zahlen, keine externen Aufrufe, keine Speicherung.
 */

export interface HilfeAntwort {
  text: string;
  links?: { label: string; href: string }[];
}

export interface HilfeChip {
  label: string;
  frage: string;
}

/** Schnellwahl-Knöpfe unter dem Chatverlauf. */
export const HILFE_CHIPS: HilfeChip[] = [
  { label: "Brutto-Netto", frage: "Was macht der Brutto-Netto-Rechner?" },
  { label: "Wunschnetto", frage: "Was macht der Wunschnetto-Rechner?" },
  { label: "Teilzeit", frage: "Was macht der Teilzeitrechner?" },
  { label: "Urlaub Teilzeit", frage: "Wie viele Urlaubstage habe ich in Teilzeit?" },
  { label: "Stundenlohn", frage: "Was macht der Stundenlohnrechner?" },
  { label: "Rente", frage: "Was macht der Rentenrechner?" },
  { label: "Prozent", frage: "Was macht der Prozentrechner?" },
  { label: "MwSt", frage: "Was macht der Mehrwertsteuer-Rechner?" },
  { label: "Arbeitszeit", frage: "Was macht der Arbeitszeitrechner?" },
  { label: "Taschenrechner", frage: "Was macht der Taschenrechner?" },
  { label: "Kostenlos?", frage: "Ist das kostenlos?" },
  { label: "Datenschutz", frage: "Wie ist der Datenschutz? Gibt es Tracking?" },
];

const TOOL_LINKS = [
  { label: "Brutto-Netto-Rechner 2026", href: "/rechner/brutto-netto-rechner" },
  { label: "Wunschnetto-Rechner", href: "/rechner/wunschnetto-rechner" },
  { label: "Teilzeitrechner", href: "/rechner/teilzeitrechner" },
  { label: "Urlaubsanspruch Teilzeit", href: "/rechner/urlaubsanspruch-teilzeit" },
  { label: "Stundenlohnrechner", href: "/rechner/stundenlohnrechner" },
  { label: "Rentenrechner", href: "/rechner/rentenrechner" },
  { label: "Prozentrechner", href: "/rechner/prozentrechner" },
  { label: "Mehrwertsteuer-Rechner", href: "/rechner/mehrwertsteuer-rechner" },
  { label: "Arbeitszeitrechner", href: "/rechner/arbeitszeitrechner" },
  { label: "Taschenrechner online", href: "/rechner/taschenrechner-online" },
];

function norm(s: string): string {
  return s
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss");
}

function hat(q: string, woerter: string[]): boolean {
  return woerter.some((w) => q.includes(w));
}

/** Regelbasierte Antwort auf eine Nutzereingabe (Deutsch). */
export function hilfeAntwort(eingabe: string): HilfeAntwort {
  const q = norm(eingabe);

  if (hat(q, ["hallo", "guten tag", "hi ", "servus", "moin"])) {
    return {
      text: "Hallo! Ich bin der automatische Hilfe-Assistent dieser Website. Fragen Sie mich zu einem der 10 Rechner — oder wählen Sie unten einen Knopf.",
      links: TOOL_LINKS,
    };
  }
  if (hat(q, ["kostenlos", "kosten", "kostet", "gratis", "umsonst", "gebuehr", "preis", "bezahlen", "abo", "anmeldung", "registrier"])) {
    return {
      text: "Ja, alle 10 Rechner sind kostenlos und ohne Anmeldung nutzbar. Es gibt kein Abo und keine versteckten Kosten.",
      links: [{ label: "Alle Rechner ansehen", href: "/alle-rechner" }],
    };
  }
  if (hat(q, ["datenschutz", "tracking", "cookie", "daten", "privat", "gespeichert", "gesendet"])) {
    return {
      text: "Alle Berechnungen laufen nur in Ihrem Browser — Ihre Rechner-Eingaben werden nicht gesendet oder gespeichert. Diese Website setzt keine Cookies und kein Tracking; nur Ihr Farbschema und der gesehene Hinweis werden lokal in Ihrem Browser gespeichert (jederzeit über „Einstellungen zurücksetzen“ in der Fußzeile löschbar). Fragen an diesen Hilfe-Assistenten können zur Beantwortung an einen KI-Dienst (Anthropic, USA) gesendet werden — bitte schreiben Sie keine persönlichen Daten in den Chat. Wir speichern Ihre Fragen nicht.",
      links: [{ label: "Datenschutzerklärung", href: "/datenschutzerklaerung" }],
    };
  }
  if (hat(q, ["mindestlohn"])) {
    return {
      text: "Der gesetzliche Mindestlohn beträgt 13,90 € brutto pro Stunde ab 1. Januar 2026 und 14,60 € ab 1. Januar 2027. Der Stundenlohnrechner vergleicht Ihr Gehalt direkt damit.",
      links: [{ label: "Stundenlohnrechner öffnen", href: "/rechner/stundenlohnrechner" }],
    };
  }
  if (hat(q, ["minijob", "midijob"])) {
    return {
      text: "Die Minijob-Verdienstgrenze liegt 2026 bei 603 € im Monat (ab 2027: 633 €). Der Stundenlohnrechner zeigt, ob Ihr Gehalt darunter liegt.",
      links: [{ label: "Stundenlohnrechner öffnen", href: "/rechner/stundenlohnrechner" }],
    };
  }
  if (hat(q, ["rentenwert", "entgeltpunkt", "standardrente", "eckente", "abschlag"])) {
    return {
      text: "Der aktuelle Rentenwert beträgt seit 1. Juli 2026 bundeseinheitlich 42,52 € je Entgeltpunkt. Die Standardrente mit 45 Entgeltpunkten liegt bei 1.913,40 € brutto. Vorzeitiger Rentenbeginn kostet 0,3 % Abschlag je Monat.",
      links: [{ label: "Rentenrechner öffnen", href: "/rechner/rentenrechner" }],
    };
  }
  // MwSt vor Brutto-Netto/Prozent prüfen: „Mehrwertsteuer 19 Prozent
  // von 100" darf nicht beim Prozentrechner landen.
  if (hat(q, ["mehrwertsteuer", "mwst", "umsatzsteuer", "19 %", "19%", "7 %", "7%"])) {
    const zahlen = (q.match(/\d+(?:[.,]\d+)?/g) ?? []).map((z) =>
      parseFloat(z.replace(".", "").replace(",", ".")),
    );
    const satz = zahlen.includes(7) && !zahlen.includes(19) ? 7 : 19;
    const betrag = zahlen.find((z) => z !== 19 && z !== 7);
    const eur = (n: number) =>
      n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const rechnung =
      betrag !== undefined && betrag > 0
        ? ` Für Ihre Zahlen: ${eur(betrag)} € netto + ${satz} % Mehrwertsteuer (${eur((betrag * satz) / 100)} €) = ${eur(betrag * (1 + satz / 100))} € brutto.`
        : " Beispiel: 100 € netto + 19 % = 119,00 € brutto.";
    return {
      text: `Der Mehrwertsteuer-Rechner rechnet Netto zu Brutto und zurück — mit 19 % Normalsatz und 7 % ermäßigtem Satz.${rechnung}`,
      links: [{ label: "Mehrwertsteuer-Rechner öffnen", href: "/rechner/mehrwertsteuer-rechner" }],
    };
  }
  if (hat(q, ["wunschnetto", "wunschgehalt", "netto zu brutto", "brutto aus netto"])) {
    return {
      text: "Der Wunschnetto-Rechner rechnet umgekehrt: Sie geben das Netto ein, das Sie monatlich haben möchten, und er ermittelt das dafür nötige Bruttogehalt — mit Lohnsteuer nach dem amtlichen Programmablaufplan 2026 und allen Sozialabgaben. Beispiel: 2.871,09 € Wunschnetto in Steuerklasse I, kinderlos, entsprechen 4.500 € brutto.",
      links: [{ label: "Wunschnetto-Rechner öffnen", href: "/rechner/wunschnetto-rechner" }],
    };
  }
  if (hat(q, ["urlaub", "urlaubstage", "urlaubsanspruch"])) {
    return {
      text: "Der Urlaubsanspruch in Teilzeit wird anteilig nach Ihren Arbeitstagen pro Woche berechnet — die Zahl der Urlaubswochen bleibt gleich. Beispiel: 30 Tage Vollzeit bei 5 Tagen/Woche ergeben bei 3 Tagen/Woche 18 Urlaubstage, also dieselben 6 Wochen. Gesetzlich sind es mindestens 24 Werktage (6-Tage-Woche) nach § 3 BUrlG.",
      links: [{ label: "Urlaubsanspruch Teilzeit berechnen", href: "/rechner/urlaubsanspruch-teilzeit" }],
    };
  }
  if (hat(q, ["teilzeit"])) {
    return {
      text: "Der Teilzeitrechner rechnet Ihr Vollzeit-Brutto auf Ihre Teilzeitstunden um und zeigt Brutto und Netto für Vollzeit und Teilzeit nebeneinander — inklusive Minijob-Grenze (603 € in 2026, 633 € ab 2027) und reduzierter Midijob-Beiträge im Übergangsbereich bis 2.000 €. Beispiel: 4.500 € bei 40 Stunden werden bei 30 Stunden zu 3.375 € brutto.",
      links: [{ label: "Teilzeitrechner öffnen", href: "/rechner/teilzeitrechner" }],
    };
  }
  if (hat(q, ["brutto", "bruto", "netto", "neto", "gehalt", "lohnsteuer", "steuerklasse", "soli", "kirchensteuer", "vorsorgepauschale"])) {
    return {
      text: "Der Brutto-Netto-Rechner 2026 berechnet Ihr Nettogehalt nach dem amtlichen Programmablaufplan (PAP) 2026 des BMF — inklusive Vorsorgepauschale, allen Steuerklassen, Kinderzahl, Sachsen-Pflegebeitrag, Solidaritätszuschlag und Kirchensteuer. Beispiel: 4.500 € brutto, Steuerklasse I, kinderlos → 2.871,09 € netto. Abweichungen sind möglich, wenn Ihre Krankenkasse einen anderen Zusatzbeitrag als den Durchschnitt (2,9 %) verlangt oder ELStAM-Freibeträge eingetragen sind.",
      links: [{ label: "Brutto-Netto-Rechner öffnen", href: "/rechner/brutto-netto-rechner" }],
    };
  }
  if (hat(q, ["stundenlohn", "stunden", "wochenstunden"])) {
    return {
      text: "Der Stundenlohnrechner rechnet Monats- oder Jahresgehalt in den Stundenlohn um (und umgekehrt) — mit Mindestlohn-Vergleich 2026/2027 und Minijob-Check. Beispiel: 3.000 € bei 40 Std./Woche = 17,31 € pro Stunde.",
      links: [{ label: "Stundenlohnrechner öffnen", href: "/rechner/stundenlohnrechner" }],
    };
  }
  if (hat(q, ["rente", "pension", "altersrente"])) {
    return {
      text: "Der Rentenrechner schätzt Ihre gesetzliche Rente aus Entgeltpunkten und dem Rentenwert 2026 (42,52 €) — inklusive Abschlägen bei vorzeitigem Beginn und einer Netto-Schätzung nach Kranken- und Pflegeversicherung. Es ist eine Schätzung mit den Werten von heute, kein Rentenbescheid.",
      links: [{ label: "Rentenrechner öffnen", href: "/rechner/rentenrechner" }],
    };
  }
  if (hat(q, ["prozent", "rabatt", "aufschlag", "grundwert"])) {
    return {
      text: "Der Prozentrechner berechnet Prozentwert, Prozentsatz, Grundwert sowie Rabatt und Aufschlag — jeweils mit Rechenweg. Beispiel: 20 % von 250 € = 50 €.",
      links: [{ label: "Prozentrechner öffnen", href: "/rechner/prozentrechner" }],
    };
  }
  if (hat(q, ["arbeitszeit", "pause", "ueberstunden", "schicht"])) {
    return {
      text: "Der Arbeitszeitrechner berechnet Ihre Arbeitszeit aus Beginn, Ende und Pause — auch über Mitternacht — und zeigt Überstunden oder Fehlzeit zur Soll-Arbeitszeit. Gesetzliche Mindestpause: 30 Minuten ab 6 Stunden, 45 Minuten ab 9 Stunden (§ 4 ArbZG).",
      links: [{ label: "Arbeitszeitrechner öffnen", href: "/rechner/arbeitszeitrechner" }],
    };
  }
  if (hat(q, ["taschenrechner", "rechnen", "wurzel", "quadrat"])) {
    return {
      text: "Der Taschenrechner online kann Grundrechenarten, Prozent, Wurzel, Quadrat und Kehrwert — per Klick oder Tastatur (einmal in den Rechner klicken, dann tippen).",
      links: [{ label: "Taschenrechner öffnen", href: "/rechner/taschenrechner-online" }],
    };
  }
  if (hat(q, ["kontakt", "email", "e-mail", "fehler", "falsch", "melden", "mensch", "support"])) {
    return {
      text: "Für Fragen, Fehlermeldungen oder Wünsche erreichen Sie uns über die Kontaktseite. Ich selbst bin nur ein automatischer Assistent — kein Mensch.",
      links: [{ label: "Kontaktseite öffnen", href: "/kontakt" }],
    };
  }
  if (hat(q, ["impressum", "betreiber", "wer betreibt", "inhaber"])) {
    return {
      text: "Die Angaben zum Betreiber stehen im Impressum.",
      links: [{ label: "Impressum öffnen", href: "/impressum" }],
    };
  }
  if (hat(q, ["danke", "vielen dank"])) {
    return { text: "Gern geschehen! Wenn Sie noch etwas brauchen, wählen Sie unten einen Rechner." };
  }

  return {
    text: "Dazu habe ich leider keine fertige Antwort — ich bin ein einfacher automatischer Assistent. Vielleicht hilft einer dieser Rechner weiter, oder schreiben Sie uns über die Kontaktseite.",
    links: [...TOOL_LINKS, { label: "Kontakt", href: "/kontakt" }],
  };
}
