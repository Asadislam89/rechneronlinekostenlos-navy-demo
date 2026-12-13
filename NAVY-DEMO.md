# Navy Theme Demo (14.12.2026)

Preview-only copy of RechnerOnlineKostenlos.com for owner review.
The live site (rechneronlinekostenlos.com) remains on the Smaragd theme —
nothing here changes it. Demo is `noindex`.

## State

- Same content/logic as live on 14.12.2026: **7 calculators** (incl.
  Rentenrechner), Hilfe-Assistent chat button/panel (rule-based fallback in
  the demo — no API key in this repo/project), German 404, cookie bar.
- Calculator logic unchanged. Anchors verified: Brutto-Netto 4.500 €,
  Steuerklasse I, kinderlos = **2.871,09 € netto** (BMF PAP 2026);
  Rentenrechner example **1.443,96 € brutto / 1.265,63 € netto**.

## Palette (owner picture navy + research palette, contrast-checked)

- `#101D3C` — header, footer, chat header, main text (white on it: 16.63:1)
- `#0A1931` — deepest navy, dark-mode background (white: 17.55:1)
- `#1A3D63` — hero gradient end, primary buttons (white: 11.10:1)
- `#0E2957` — button hover (white: 14.25:1)
- `#1D6AC4` — blue accent: result number, links, icons, focus
  (on white 5.37:1, white on it 5.37:1)
- `#3E5881` / `#5279AD` — mid blues (white: 7.20:1 / 4.47:1, large/icon use)
- `#A3B8D5` / `#B3CFE5` / `#CFD3DD` — light blue-grey accents on navy
  (8.21:1 / 10.27:1 / 11.10:1 on `#101D3C`)
- `#F6FAFD` page background, `#F8F8FB` dark-mode text, white cards
- `#E3EDF7` trust strip, `#EAF2FA` example/chat-bubble boxes

## Layout (research blueprint)

- Homepage: compact navy hero, 4 quick pills, one-line trust strip
  ("Kostenlos · Ohne Anmeldung · Kein Tracking · Stand: …"), first tool
  cards on the first screen (desktop + mobile 375px).
- Brutto-Netto page: tool card directly after H1 + 3 badges, prefilled
  example, big blue result, working Drucken / Ergebnis kopieren /
  Link teilen buttons, guide/FAQ/Quellen below.

## Preview note

Favicon, Apple touch icon and OG image exist locally but are excluded from
the GitHub snapshot push (snapshot pushes reject binary files); they may
404 on the preview deployment.
