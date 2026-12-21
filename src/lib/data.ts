/**
 * Inhaltliche Daten der Website — übernommen von der bisherigen
 * WordPress-Website (Stand: 8. Dezember 2026) und am 10. Dezember 2026
 * gegen amtliche Quellen geprüft. Keine Zahlen erfunden.
 */

export const SITE = {
  name: "RechnerOnlineKostenlos",
  domain: "rechneronlinekostenlos.com",
  url: "https://rechneronlinekostenlos.com",
  email: "contact@rechneronlinekostenlos.com",
  inhaber: "Asad Islam",
  autor: "Asad Khan",
  adresse: "H 8 St 29 Area 4D Karachi",
  updated: "13. Dezember 2026",
  updatedShort: "13.12.2026",
} as const;


/**
 * Vollständige Social-Meta (Open Graph + Twitter) für eine Seite —
 * inkl. og:image, og:url, og:locale, og:type. In Metadata spreizen:
 *   export const metadata = { title, description, ...socialMeta(...) }
 */
export function socialMeta(path: string, title: string, description: string) {
  const url = `${SITE.url}${path}`;
  return {
    openGraph: {
      type: "website" as const,
      locale: "de_DE",
      siteName: SITE.name,
      url,
      title,
      description,
      images: [
        {
          url: `${SITE.url}/og-image.png`,
          width: 1200,
          height: 630,
          alt: "RechnerOnlineKostenlos — Kostenlose Online-Rechner für Deutschland",
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [`${SITE.url}/og-image.png`],
    },
  };
}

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
  purpose: string; // kurze "Wofür?"-Angabe (Tabelle /alle-rechner)
  categories: string[];
  keywords: string[];
}

export const CALCULATORS: CalculatorMeta[] = [
  {
    slug: "brutto-netto-rechner",
    title: "Brutto-Netto-Rechner",
    shortTitle: "Brutto-Netto",
    description:
      "Vom Bruttogehalt zum Nettogehalt — mit Lohnsteuer, Sozialabgaben, Solidaritätszuschlag und Kirchensteuer.",
    category: "Arbeit & Gehalt",
    purpose: "Gehalt",
    categories: ["Arbeit & Gehalt", "Steuern & MwSt"],
    keywords: ["brutto netto rechner", "nettogehalt berechnen", "lohnsteuer 2026", "gehaltsrechner"],
  },
  {
    slug: "wunschnetto-rechner",
    title: "Wunschnetto-Rechner",
    shortTitle: "Wunschnetto",
    description:
      "Vom Wunschnetto zum nötigen Bruttogehalt — die Umkehrung des Brutto-Netto-Rechners, mit Lohnsteuer und Sozialabgaben 2026.",
    category: "Arbeit & Gehalt",
    purpose: "Wunschnetto",
    categories: ["Arbeit & Gehalt", "Steuern & MwSt"],
    keywords: ["wunschnetto rechner", "netto brutto rechner", "wunschgehalt berechnen", "brutto aus netto berechnen"],
  },
  {
    slug: "teilzeitrechner",
    title: "Teilzeitrechner",
    shortTitle: "Teilzeit",
    description:
      "Teilzeitgehalt aus Vollzeit berechnen — Brutto und Netto im Vergleich, mit Minijob- und Midijob-Check 2026/2027.",
    category: "Arbeit & Gehalt",
    purpose: "Teilzeitgehalt",
    categories: ["Arbeit & Gehalt"],
    keywords: ["teilzeitrechner", "teilzeit gehalt berechnen", "teilzeit netto", "midijob rechner"],
  },
  {
    slug: "urlaubsanspruch-teilzeit",
    title: "Urlaubsanspruch Teilzeit",
    shortTitle: "Urlaub Teilzeit",
    description:
      "Urlaubstage in Teilzeit berechnen — anteilig nach Arbeitstagen pro Woche, mit gesetzlichem Mindesturlaub nach BUrlG.",
    category: "Arbeit & Gehalt",
    purpose: "Urlaubstage",
    categories: ["Arbeit & Gehalt"],
    keywords: ["urlaubsanspruch teilzeit", "urlaubstage teilzeit berechnen", "mindesturlaub teilzeit"],
  },
  {
    slug: "einkommensteuerrechner",
    title: "Einkommensteuerrechner",
    shortTitle: "Einkommensteuer",
    description:
      "Einkommensteuer aus dem zu versteuernden Einkommen — Tarif § 32a EStG, Splitting, Soli und Kirchensteuer.",
    category: "Steuern & MwSt",
    purpose: "Einkommensteuer",
    categories: ["Steuern & MwSt", "Arbeit & Gehalt"],
    keywords: ["einkommensteuerrechner", "einkommensteuer berechnen", "splittingtarif", "grenzsteuersatz"],
  },
  {
    slug: "prozentrechner",
    title: "Prozentrechner",
    shortTitle: "Prozent",
    description:
      "Prozentwert, Prozentsatz und Grundwert berechnen — auch Rabatt und Aufschlag.",
    category: "Prozent & Rabatt",
    purpose: "Prozent & Rabatt",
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
    purpose: "MwSt 19 % / 7 %",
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
    purpose: "Arbeitszeit",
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
    purpose: "Stundenlohn",
    categories: ["Arbeit & Gehalt"],
    keywords: ["stundenlohnrechner", "stundenlohn berechnen", "mindestlohn 2026", "mindestlohn 2027", "gehalt in stundenlohn umrechnen"],
  },
  {
    slug: "rentenrechner",
    title: "Rentenrechner",
    shortTitle: "Rente",
    description:
      "Gesetzliche Rente schätzen — mit Entgeltpunkten, Rentenwert 2026 (42,52 €), Abschlägen und Netto-Schätzung.",
    category: "Arbeit & Gehalt",
    purpose: "Rente",
    categories: ["Arbeit & Gehalt"],
    keywords: ["rentenrechner", "rente berechnen", "entgeltpunkte berechnen", "rentenwert 2026", "abschlag rente"],
  },
  {
    slug: "taschenrechner-online",
    title: "Taschenrechner online",
    shortTitle: "Taschenrechner",
    description:
      "Kostenloser Taschenrechner für Grundrechenarten und Prozent — direkt im Browser.",
    category: "Mathe & Alltag",
    purpose: "Mathe",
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
    count: 7,
  },
  {
    name: "Prozent & Rabatt",
    description: "Prozentrechnen, Rabatte und Aufschläge im Alltag.",
    count: 2,
  },
  {
    name: "Steuern & MwSt",
    description: "Lohnsteuer, Sozialabgaben und Mehrwertsteuer.",
    count: 3,
  },
  {
    name: "Mathe & Alltag",
    description: "Schnelle Rechnungen für Schule, Haushalt und Alltag.",
    count: 2,
  },
];

/** URL-Anker einer Kategorie, z. B. "Arbeit & Gehalt" -> "arbeit-gehalt". */
export function categorySlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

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
    a: "Der Normalsatz beträgt 19 %. Der ermäßigte Satz von 7 % gilt unter anderem für Lebensmittel, Bücher, Zeitungen und Fahrten im öffentlichen Personennahverkehr.",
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
    a: "Der ermäßigte Satz gilt unter anderem für Grundnahrungsmittel, Bücher, Zeitungen, Zeitschriften, Hotelübernachtungen und den öffentlichen Personennahverkehr (Fernverkehr nur unter bestimmten Bedingungen). Im Zweifel fragen Sie Ihren Steuerberater.",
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
    a: "Ja. Ziffern, +, −, *, /, Komma und Enter funktionieren direkt auf dieser Seite, sobald der Taschenrechner aktiv ist (einmal hineinklicken oder Tab-Taste). In Such- und Eingabefeldern tippen Sie normal weiter.",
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
    a: "Nein. Alle Berechnungen laufen ausschließlich in Ihrem Browser. Ihre Eingaben werden weder gespeichert noch an einen Server gesendet.",
  },
];

export const FAQ_RENTEN: FaqItem[] = [
  {
    q: "Wie wird die gesetzliche Rente berechnet?",
    a: "Monatsrente = Entgeltpunkte × Zugangsfaktor × aktueller Rentenwert × Rentenartfaktor (Rentenformel, § 64 SGB VI). Bei einer Altersrente zur Regelaltersgrenze sind Zugangs- und Rentenartfaktor jeweils 1,0. Ein Entgeltpunkt entsteht für ein Jahr mit genau dem Durchschnittsentgelt aller Versicherten — 2026 vorläufig 51.944 € brutto.",
  },
  {
    q: "Wie viel ist ein Entgeltpunkt 2026 wert?",
    a: "Der aktuelle Rentenwert beträgt seit 1. Juli 2026 bundeseinheitlich 42,52 € je Entgeltpunkt (vorher 40,79 €, Rentenanpassung +4,24 %). Die Standardrente mit 45 Entgeltpunkten liegt damit bei 1.913,40 € brutto im Monat.",
  },
  {
    q: "Wie hoch ist der Abschlag bei vorzeitigem Rentenbeginn?",
    a: "Für jeden Monat vor der Regelaltersgrenze sinkt die Rente dauerhaft um 0,3 % (§ 77 SGB VI). Wer ab Jahrgang 1964 mit 63 statt 67 Jahren geht, verliert 48 × 0,3 % = 14,4 %. Umgekehrt gibt es für jeden Monat späteren Beginns 0,5 % Zuschlag.",
  },
  {
    q: "Wann erreiche ich die Regelaltersgrenze?",
    a: "Das hängt vom Geburtsjahr ab (§ 35, § 235 SGB VI): Jahrgang 1958 mit 66 Jahren, danach steigt die Grenze um zwei Monate je Jahrgang. Ab Jahrgang 1964 gilt die Regelaltersgrenze von 67 Jahren.",
  },
  {
    q: "Was geht von der Bruttorente noch ab?",
    a: "Pflichtversicherte Rentner (KVdR) zahlen die Hälfte des Krankenversicherungsbeitrags — mit dem durchschnittlichen Zusatzbeitrag 2026 von 2,9 % sind das 8,75 % der Rente. Dazu kommt die Pflegeversicherung mit 3,6 % (kinderlos 4,2 %), die Rentner allein tragen. Steuern können zusätzlich anfallen und sind in der Schätzung nicht enthalten.",
  },
];

export const FAQ_WUNSCHNETTO: FaqItem[] = [
  {
    q: "Was ist ein Wunschnetto?",
    a: "Das Wunschnetto ist der Nettobetrag, den Sie monatlich auf Ihrem Konto haben möchten. Der Wunschnetto-Rechner ermittelt daraus das Bruttogehalt, das Sie dafür vereinbaren müssen — inklusive Lohnsteuer und Sozialabgaben.",
  },
  {
    q: "Wie wird aus dem Netto das Brutto berechnet?",
    a: "Eine einfache Formel gibt es nicht, weil Lohnsteuer und Sozialabgaben vom Brutto abhängen. Der Rechner kehrt deshalb die Brutto-Netto-Berechnung nach dem amtlichen Programmablaufplan 2026 um: Er sucht das Bruttogehalt, bei dem Ihr Wunschnetto auf den Cent genau erreicht wird.",
  },
  {
    q: "Warum ist das nötige Brutto so viel höher als mein Wunschnetto?",
    a: "Zwischen Brutto und Netto liegen Sozialabgaben (Renten-, Arbeitslosen-, Kranken- und Pflegeversicherung) und die Lohnsteuer. Bei 4.500 € brutto in Steuerklasse I, kinderlos, bleiben 2026 zum Beispiel 2.871,09 € netto — rund 64 % des Bruttos.",
  },
  {
    q: "Eignet sich der Rechner für eine Gehaltsverhandlung?",
    a: "Ja. Wenn Sie wissen, welches Netto Sie brauchen, zeigt Ihnen der Rechner das passende Brutto-Jahresgehalt, das Sie in der Verhandlung nennen können. Prüfen Sie das Ergebnis zusätzlich mit dem Brutto-Netto-Rechner.",
  },
  {
    q: "Warum kann mein tatsächliches Netto abweichen?",
    a: "Der Rechner nutzt den durchschnittlichen Zusatzbeitrag 2026 von 2,9 %; Ihre Krankenkasse kann einen anderen Satz verlangen. Auch ELStAM-Freibeträge, vermögenswirksame Leistungen oder ein Dienstwagen verändern das Netto und sind hier nicht eingerechnet.",
  },
];

export const FAQ_TEILZEIT: FaqItem[] = [
  { q: "Wie berechnet man das Teilzeitgehalt aus dem Vollzeitgehalt?", a: "Teilzeit-Brutto = Vollzeit-Brutto × Teilzeitstunden ÷ Vollzeitstunden. Beispiel: 4.500 € bei 40 Stunden werden bei 30 Stunden zu 4.500 × 30 ÷ 40 = 3.375 € brutto. Das Netto sinkt weniger stark, weil Lohnsteuer und Sozialabgaben mit dem Gehalt fallen." },
  { q: "Was ist ein Midijob (Übergangsbereich)?", a: "Wer regelmäßig mehr als 603 € und höchstens 2.000 € im Monat verdient (2026), ist im Übergangsbereich nach § 20 Abs. 2 SGB IV. Arbeitnehmer zahlen dann reduzierte Sozialbeiträge: Sie werden von einer verminderten beitragspflichtigen Einnahme berechnet und steigen gleitend bis 2.000 € auf den vollen Satz." },
  { q: "Was gilt, wenn mein Teilzeitgehalt unter 603 € liegt?", a: "Dann liegt in der Regel ein Minijob mit Verdienstgrenze vor (2026: 603 €, ab 2027: 633 €). Normale Arbeitnehmer-Abzüge fallen nicht an; der Arbeitgeber zahlt Pauschalbeiträge an die Minijob-Zentrale. Freiwillig können Sie den Eigenanteil zur Rentenversicherung zahlen, wenn Sie sich nicht befreien lassen." },
  { q: "Warum ist das Teilzeit-Netto anteilig höher als das Vollzeit-Netto?", a: "Die Lohnsteuer steigt überproportional mit dem Einkommen. Bei weniger Brutto zahlen Sie prozentual weniger Steuer, deshalb bleibt vom Teilzeit-Brutto anteilig mehr Netto übrig als in Vollzeit." },
  { q: "Gilt der Rechner auch für 2027?", a: "Ja, mit Vorschau: Minijob-Grenze 633 € und die Sozialabgaben-Werte 2027 sind eingerechnet. Der Faktor F für den Midijob (vorläufig 0,6619, Vorschau) und die Lohnsteuer (noch Programmablaufplan 2026 nach der Übergangsregelung) sind vorläufig, weil die amtlichen Werte noch nicht endgültig bekannt gegeben sind." },
];

export const FAQ_URLAUB_TEILZEIT: FaqItem[] = [
  { q: "Wie viele Urlaubstage habe ich in Teilzeit?", a: "Der Anspruch wird anteilig nach Ihren Arbeitstagen pro Woche berechnet: Vollzeit-Anspruch × Ihre Tage ÷ Vollzeit-Tage. Bei 30 Tagen Vollzeit (5 Tage/Woche) und 3 Tagen Teilzeit sind das 30 × 3 ÷ 5 = 18 Urlaubstage — also dieselben 6 Wochen wie in Vollzeit." },
  { q: "Was ist der gesetzliche Mindesturlaub in Teilzeit?", a: "Nach § 3 Bundesurlaubsgesetz sind es mindestens 24 Werktage bei einer 6-Tage-Woche, also 4 Wochen. Umgerechnet: 20 Tage bei 5 Tagen, 16 bei 4 Tagen, 12 bei 3 Tagen und 8 bei 2 Tagen pro Woche. Mehr Urlaub aus Vertrag oder Tarif bleibt möglich." },
  { q: "Bekomme ich in Teilzeit weniger Urlaubswochen?", a: "Nein. Teilzeitkräfte haben denselben Anspruch in Wochen wie Vollzeitkräfte, nur die Zahl der Urlaubstage ist kleiner, weil sie an weniger Tagen pro Woche arbeiten. Ein Urlaubstag in Teilzeit ist dafür ein ganzer freier Arbeitstag." },
  { q: "Was ist Teilurlaub nach § 5 BUrlG?", a: "In bestimmten Fällen — zum Beispiel beim Eintritt nach dem 1. Juli oder Ausscheiden in der ersten Jahreshälfte — gibt es ein Zwölftel des Jahresurlaubs je vollem Beschäftigungsmonat. Bruchteile von mindestens einem halben Tag werden dann auf volle Tage aufgerundet (§ 5 Abs. 2 BUrlG)." },
  { q: "Wie wird gerundet, wenn keine ganze Zahl herauskommt?", a: "Beim normalen Jahresanspruch darf der Arbeitgeber Bruchteile nicht einfach streichen; oft wird anteilig in Stunden oder Tagen gewährt. Nur beim Teilurlaub schreibt § 5 Abs. 2 BUrlG das Aufrunden ab einem halben Tag vor. Der Rechner zeigt den exakten Wert und die Teilurlaub-Rundung getrennt." },
];
