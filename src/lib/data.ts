/**
 * Inhaltliche Daten der Website — übernommen von der bisherigen
 * WordPress-Website (Stand: 8. Dezember 2026) und am 10. Dezember 2026
 * gegen amtliche Quellen geprüft. Keine Zahlen erfunden.
 */

export const SITE = {
  name: "RechnerOnlineKostenlos",
  domain: "rechneronlinekostenlos.com",
  url: "https://rechneronlinekostenlos.com",
  email: "johnazball@gmail.com",
  inhaber: "Asad Islam",
  adresse: "604 C. Hoare, San Juan, Puerto Rico 00907",
  updated: "11. Dezember 2026",
  updatedShort: "11.12.2026",
} as const;

export interface FaqItem {
  q: string;
  a: string;
}

export interface CalculatorMeta {
  slug: string; // unter /rechner/
  title: string;
  shortTitle: string;
  description: string;
  category: string;
  categories: string[];
  keywords: string[];
}

export const CALCULATORS: CalculatorMeta[] = [
  {
    slug: "brutto-netto-rechner-2026",
    title: "Brutto-Netto-Rechner 2026",
    shortTitle: "Brutto-Netto",
    description:
      "Vom Bruttogehalt zum Nettogehalt — mit Lohnsteuer, Sozialabgaben, Solidaritätszuschlag und Kirchensteuer.",
    category: "Arbeit & Gehalt",
    categories: ["Arbeit & Gehalt", "Steuern & MwSt"],
    keywords: ["brutto netto rechner", "nettogehalt berechnen", "lohnsteuer 2026", "gehaltsrechner"],
  },
  {
    slug: "prozentrechner",
    title: "Prozentrechner",
    shortTitle: "Prozent",
    description:
      "Prozentwert, Prozentsatz und Grundwert berechnen — auch Rabatt und Aufschlag.",
    category: "Prozent & Rabatt",
    categories: ["Prozent & Rabatt"],
    keywords: ["prozentrechner", "prozent berechnen", "rabatt berechnen", "prozentwert"],
  },
  {
    slug: "mehrwertsteuer-rechner",
    title: "Mehrwertsteuer-Rechner",
    shortTitle: "MwSt",
    description:
      "Netto zu Brutto und Brutto zu Netto — mit 19 % und 7 % Mehrwertsteuer.",
    category: "Steuern & MwSt",
    categories: ["Steuern & MwSt"],
    keywords: ["mehrwertsteuer rechner", "mwst berechnen", "netto brutto", "umsatzsteuer"],
  },
  {
    slug: "arbeitszeitrechner",
    title: "Arbeitszeitrechner",
    shortTitle: "Arbeitszeit",
    description:
      "Arbeitszeit aus Start, Ende und Pause — in Stunden und Minuten, auf die Minute genau.",
    category: "Arbeit & Gehalt",
    categories: ["Arbeit & Gehalt", "Mathe & Alltag"],
    keywords: ["arbeitszeitrechner", "arbeitszeit berechnen", "überstunden berechnen", "dezimalstunden"],
  },
  {
    slug: "stundenlohnrechner",
    title: "Stundenlohnrechner",
    shortTitle: "Stundenlohn",
    description:
      "Gehalt in Stundenlohn umrechnen — mit Mindestlohn-Vergleich 2026/2027 und Minijob-Check.",
    category: "Arbeit & Gehalt",
    categories: ["Arbeit & Gehalt"],
    keywords: ["stundenlohnrechner", "stundenlohn berechnen", "mindestlohn 2026", "mindestlohn 2027", "gehalt in stundenlohn umrechnen"],
  },
  {
    slug: "taschenrechner-online",
    title: "Taschenrechner online",
    shortTitle: "Taschenrechner",
    description:
      "Kostenloser Taschenrechner für Grundrechenarten und Prozent — direkt im Browser.",
    category: "Mathe & Alltag",
    categories: ["Mathe & Alltag", "Prozent & Rabatt"],
    keywords: ["taschenrechner online", "rechner online", "taschenrechner kostenlos"],
  },
];

export interface Category {
  name: string;
  description: string;
  count: number; // Einträge auf der bisherigen Website (inkl. Mehrfachnennung)
}

export const CATEGORIES: Category[] = [
  {
    name: "Arbeit & Gehalt",
    description: "Gehalt, Arbeitszeit und alles rund um den Job.",
    count: 3,
  },
  {
    name: "Prozent & Rabatt",
    description: "Prozentrechnen, Rabatte und Aufschläge im Alltag.",
    count: 2,
  },
  {
    name: "Steuern & MwSt",
    description: "Lohnsteuer, Sozialabgaben und Mehrwertsteuer.",
    count: 2,
  },
  {
    name: "Mathe & Alltag",
    description: "Schnelle Rechnungen für Schule, Haushalt und Alltag.",
    count: 2,
  },
];

export function calcBySlug(slug: string): CalculatorMeta | undefined {
  return CALCULATORS.find((c) => c.slug === slug);
}

export function calcUrl(slug: string): string {
  return `/rechner/${slug}`;
}

export function relatedCalculators(slug: string): CalculatorMeta[] {
  return CALCULATORS.filter((c) => c.slug !== slug).slice(0, 3);
}

/* ---------------- FAQs (von der bisherigen Website) ---------------- */

export const FAQ_BRUTTO_NETTO: FaqItem[] = [
  {
    q: "Was ist der Unterschied zwischen Brutto und Netto?",
    a: "Brutto ist Ihr vertragliches Gehalt vor allen Abzügen. Netto ist der Betrag, der nach Lohnsteuer, Solidaritätszuschlag, Kirchensteuer und Sozialabgaben auf Ihrem Konto landet.",
  },
  {
    q: "Welche Steuerklasse soll ich wählen?",
    a: "Ledige nehmen in der Regel Steuerklasse I. Verheiratete wählen meist III/V (ungleiches Einkommen) oder IV/IV (ähnliches Einkommen). Alleinerziehende nutzen Steuerklasse II.",
  },
  {
    q: "Muss ich 2026 noch Solidaritätszuschlag zahlen?",
    a: "Der Solidaritätszuschlag fällt nur an, wenn die jährliche Lohnsteuer über der Freigrenze von 20.350 € liegt (2026, Einzelveranlagung). Die meisten Arbeitnehmer mit durchschnittlichem Gehalt zahlen keinen Solidaritätszuschlag mehr.",
  },
  {
    q: "Was ist die Beitragsbemessungsgrenze?",
    a: "Bis zur Beitragsbemessungsgrenze werden Sozialbeiträge auf das volle Gehalt erhoben, darüber nicht mehr. 2026 liegt sie für die Rentenversicherung bei 8.450 € und für Kranken-/Pflegeversicherung bei 5.812,50 € im Monat.",
  },
  {
    q: "Welcher Zusatzbeitrag wird für die Krankenversicherung verwendet?",
    a: "Der Rechner verwendet den durchschnittlichen Zusatzbeitrag 2026 von 2,9 %. Ihre eigene Krankenkasse kann einen anderen Zusatzbeitrag verlangen — dann weicht Ihr Nettogehalt etwas ab.",
  },
];

export const FAQ_PROZENT: FaqItem[] = [
  {
    q: "Wie berechnet man Prozent?",
    a: "Prozentwert = Grundwert × Prozentsatz / 100. Beispiel: 20 % von 500 € = 500 × 20 / 100 = 100 €.",
  },
  {
    q: "Wie viel Prozent sind X von Y?",
    a: "Teilen Sie X durch Y und multiplizieren Sie mit 100: p = X / Y × 100. Beispiel: 30 von 120 = 30 / 120 × 100 = 25 %.",
  },
  {
    q: "Wie rechnet man einen Rabatt aus?",
    a: "Neuer Preis = alter Preis × (1 − Rabatt / 100). Bei 25 % Rabatt auf 80 €: 80 × 0,75 = 60 €.",
  },
  {
    q: "Was ist der Unterschied zwischen Prozent und Prozentpunkten?",
    a: "Prozent ist ein Anteil, Prozentpunkte sind die Differenz zweier Prozentsätze. Steigt ein Zinssatz von 2 % auf 3 %, ist das ein Anstieg um 1 Prozentpunkt, aber um 50 %.",
  },
  {
    q: "Wie berechnet man die Mehrwertsteuer in Prozent?",
    a: "Die Mehrwertsteuer beträgt 19 % bzw. 7 %. Der Bruttobetrag ist der Nettobetrag × 1,19 bzw. × 1,07. Nutzen Sie dafür unseren Mehrwertsteuer-Rechner.",
  },
];

export const FAQ_MWST: FaqItem[] = [
  {
    q: "Wie hoch ist die Mehrwertsteuer in Deutschland?",
    a: "Der Normalsatz beträgt 19 %. Der ermäßigte Satz von 7 % gilt unter anderem für Lebensmittel, Bücher, Zeitungen und Fahrten im öffentlichen Nahverkehr.",
  },
  {
    q: "Wie rechnet man von Netto zu Brutto?",
    a: "Brutto = Netto × 1,19 (bei 19 %) bzw. × 1,07 (bei 7 %). Beispiel: 100 € netto × 1,19 = 119,00 € brutto.",
  },
  {
    q: "Wie rechnet man von Brutto zu Netto?",
    a: "Netto = Brutto / 1,19 (bei 19 %) bzw. / 1,07 (bei 7 %). Beispiel: 119,00 € brutto / 1,19 = 100,00 € netto.",
  },
  {
    q: "Wie viel Mehrwertsteuer ist in 119 € enthalten?",
    a: "Bei 19 % MwSt. sind in 119,00 € brutto genau 19,00 € Mehrwertsteuer enthalten (119 / 1,19 = 100 netto).",
  },
  {
    q: "Wann gilt der ermäßigte Steuersatz von 7 %?",
    a: "Der ermäßigte Satz gilt unter anderem für Grundnahrungsmittel, Bücher, Zeitungen, Zeitschriften, Hotelübernachtungen und den Personennahverkehr. Im Zweifel fragen Sie Ihren Steuerberater.",
  },
];

export const FAQ_ARBEITSZEIT: FaqItem[] = [
  {
    q: "Wie berechnet man die Arbeitszeit?",
    a: "Arbeitszeit = Arbeitsende − Arbeitsbeginn − Pause. Beispiel: 08:00 bis 17:00 Uhr mit 45 Minuten Pause = 8 Stunden und 15 Minuten Arbeitszeit.",
  },
  {
    q: "Wie viel Pause muss ich machen?",
    a: "Nach dem Arbeitszeitgesetz beträgt die Pause bei mehr als 6 Stunden Arbeit mindestens 30 Minuten und bei mehr als 9 Stunden mindestens 45 Minuten. Die Pause zählt nicht zur Arbeitszeit.",
  },
  {
    q: "Was sind Überstunden?",
    a: "Überstunden sind Arbeitsstunden über die vereinbarte Soll-Arbeitszeit hinaus. Bei 8 Stunden Soll und 8,5 Stunden tatsächlicher Arbeitszeit sind das 30 Minuten Überstunden.",
  },
  {
    q: "Wie rechnet man Stunden in Dezimalstunden um?",
    a: "Teilen Sie die Minuten durch 60: 30 Minuten = 0,50 Std., 15 Minuten = 0,25 Std., 45 Minuten = 0,75 Std. So sind 8 Stunden und 30 Minuten = 8,50 Std.",
  },
  {
    q: "Zählt die Pause zur Arbeitszeit?",
    a: "Nein. Pausen sind keine Arbeitszeit und werden von der Anwesenheitszeit abgezogen — außer Ihr Arbeitsvertrag regelt etwas anderes.",
  },
];

export const FAQ_STUNDENLOHN: FaqItem[] = [
  {
    q: "Wie berechnet man den Stundenlohn aus dem Monatsgehalt?",
    a: "Stundenlohn = Monatsbrutto × 3 ÷ 13 ÷ Wochenstunden. Beispiel: 3.000 € × 3 ÷ 13 ÷ 40 Std. = 17,31 € pro Stunde. Die 13 ÷ 3 kommt von 52 Wochen im Jahr geteilt durch 12 Monate.",
  },
  {
    q: "Wie viele Arbeitsstunden hat ein Monat?",
    a: "Monatsstunden = Wochenstunden × 13 ÷ 3. Bei 40 Stunden pro Woche sind das 173,33 Stunden im Monat, bei 35 Stunden 151,67 Stunden und bei 30 Stunden 130,00 Stunden.",
  },
  {
    q: "Wie hoch ist der gesetzliche Mindestlohn 2026 und 2027?",
    a: "Der gesetzliche Mindestlohn beträgt 13,90 € brutto pro Stunde ab 1. Januar 2026 und steigt auf 14,60 € ab 1. Januar 2027 (Fünfte Mindestlohnanpassungsverordnung, MiLoV5).",
  },
  {
    q: "Ab wann ist ein Job ein Minijob?",
    a: "Ein Minijob mit Verdienstgrenze liegt vor, wenn das regelmäßige monatliche Arbeitsentgelt 603 € nicht übersteigt (2026). Ab 1. Januar 2027 steigt die Grenze auf 633 €. Bei Mindestlohn entsprechen 603 € etwa 43,4 Stunden im Monat — rund 10 Stunden pro Woche.",
  },
  {
    q: "Was ist der effektive Stundenlohn?",
    a: "Der effektive Stundenlohn teilt das Jahresbrutto durch die tatsächlich gearbeiteten Stunden (Jahresstunden minus Urlaub). Beispiel: 3.000 € Monatsbrutto bei 40 Std./Woche und 30 Urlaubstagen = 36.000 € ÷ 1.840 Std. = 19,57 € pro Stunde.",
  },
];

export const FAQ_TASCHENRECHNER: FaqItem[] = [
  {
    q: "Wie benutzt man den Taschenrechner online?",
    a: "Klicken Sie die Zahlen und Rechenzeichen an oder tippen Sie mit der Tastatur. Mit = oder Enter erhalten Sie das Ergebnis, mit C löschen Sie alles.",
  },
  {
    q: "Kann ich mit der Tastatur rechnen?",
    a: "Ja. Ziffern, +, −, *, /, Komma und Enter funktionieren direkt auf dieser Seite, sobald Sie einmal auf den Taschenrechner geklickt haben.",
  },
  {
    q: "Was macht die %-Taste?",
    a: "Die %-Taste teilt den aktuellen Wert durch 100. So wird aus 19 direkt 0,19 — nützlich für Prozentrechnungen.",
  },
  {
    q: "Warum zeigt der Rechner ein Komma statt eines Punkts?",
    a: "Der Taschenrechner verwendet das deutsche Zahlenformat: Das Komma trennt die Dezimalstellen, z. B. 12,5 statt 12.5.",
  },
  {
    q: "Werden meine Eingaben gespeichert oder gesendet?",
    a: "Nein. Alle Berechnungen laufen ausschließlich in Ihrem Browser. Es werden keine Daten eingegeben, gespeichert oder an einen Server gesendet.",
  },
];
