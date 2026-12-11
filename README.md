# RechnerOnlineKostenlos.com — Next.js

Deutsche Rechner-Website (5 kostenlose Online-Rechner), gebaut mit
**Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**.

## Design (vom Eigentümer festgelegt, 10. Dez. 2026)

Dunkelblau + Gold, Foto-Hero, große Pill-Suche, beliebte Suchen, Live-Zähler,
Stats-Zeile, Trust-Strip, Kategorie-Karten, beliebte Rechner-Karten.
Modell: Calk24.de (#1 aus der 9-Sites-Recherche) + smartberechnen.de.
Cookie-Hinweis als kleine Leiste unten — **kein** blockierendes Centre-Modal
(wie bei blitzrechner.de).

## Rechner (alle clientseitig, sofort, ohne Calculate-Button)

| Rechner | Route | Werte 2026 |
|---|---|---|
| Brutto-Netto-Rechner 2026 | `/rechner/brutto-netto-rechner-2026` | § 32a EStG, BBG RV 8.450 €, BBG KV 5.812,50 €, Zusatzbeitrag 2,9 %, Soli-Freigrenze 20.350 € |
| Prozentrechner | `/rechner/prozentrechner` | W = G × p / 100 usw. |
| Mehrwertsteuer-Rechner | `/rechner/mehrwertsteuer-rechner` | § 12 UStG: 19 % / 7 % |
| Arbeitszeitrechner | `/rechner/arbeitszeitrechner` | § 3/§ 4 ArbZG |
| Taschenrechner online | `/rechner/taschenrechner-online` | sicherer Parser (kein `eval`) |

Alle Zahlen wurden am 10. Dez. 2026 gegen amtliche Quellen geprüft
(EStG § 32a, Sozialversicherungsrechengrößenverordnung 2026, BMG,
BMF-Programmablaufplan 2026). Die bisherige WordPress-Website nutzte
veraltete Werte (BBG RV 8.050 € statt 8.450 €, Zusatzbeitrag 2,5 % statt
2,9 %, alter Steuertarif, Soli-Freigrenze 18.130 € statt 20.350 €) —
diese Version rechnet mit den korrekten 2026er Werten.

## Ehrliche Zahlen (nichts erfunden)

- Stats-Zeile: **5 Rechner · 4 Kategorien · Deutsch · 0 Tracking**
- Sitzungs-Zähler auf der Startseite zählt nur Berechnungen dieser Sitzung
  (kein erfundener Gesamtzähler wie bei der Konkurrenz).
- Keine Fake-Bewertungen, keine erfundenen Nutzerzahlen.

## Entwickeln / Bauen

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # Produktions-Build (statisch, alle Seiten prerendered)
npm start       # Produktions-Server
```

## Verifikation (10. Dez. 2026, vor Übergabe)

- `npm run build` ohne Fehler; alle 13 Routen statisch generiert.
- Prod-Server + curl: Startseite und alle 5 Rechner-Seiten HTTP 200.
- Rechen-Tests (erwartete Werte aus unabhängiger Nachrechnung):
  - Brutto-Netto 3.500 €, Steuerklasse I, keine Kirchensteuer, mit Kind →
    Netto **2.364,42 €**
  - Prozent: 20 % von 250 = **50**
  - MwSt: 100 € netto + 19 % = **119,00 €** brutto
  - Arbeitszeit 08:00–16:30, 30 Min. Pause, Soll 8 Std. → **8,00 Std.**, keine Überstunden
  - Taschenrechner: 12,5 × 8 = **100**

## Noch offen (nicht Teil dieses Builds)

- **Domain verbinden:** rechneronlinekostenlos.com liegt auf einem zweiten
  Hostinger-Account (DNS-Umstellung steht aus; Propagation braucht Zeit).
- **Deployment:** Vercel oder Cloudflare Pages (Hostinger Shared Hosting kann
  kein Next.js). Nach dem Deploy: Hosting-Anbieter in der
  Datenschutzerklärung namentlich ergänzen (dort als Hinweis markiert).
- **Search Console:** Sitemap einreichen + Indexierung beantragen (erst nach
  Domain-Connect).
- **AdSense:** erst nach Traffic (Schwelle wie bei den WordPress-Sites).
