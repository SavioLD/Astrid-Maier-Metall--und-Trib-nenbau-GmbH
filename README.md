# Astrid Maier Metall- und Tribünenbau GmbH – Karriereseite

Recruiting-Landingpage der **Astrid Maier Metall- und Tribünenbau GmbH**
(maier-tribuenen.de), Greschbachstr. 9, 76229 Karlsruhe.
Ausgeschriebene Stelle: **Monteur (m/w/d) für Tribünen und Bühnen**, und nur
diese. Es gibt keine weiteren Positionen, keine Initiativbewerbung, keinen
Bereich „weitere offene Stellen“ und keine Links auf andere Vakanzen.

Aufbau 1:1 nach der ALWA-Karriereseite (`saviold.github.io/alwa-gmbh`):
Topbar · Hero · Trust-Band · Stelle · Benefits · Ablauf · Mid-CTA ·
Bewerbungsformular · FAQ · Footer · Sticky-CTA mobil.

## Inhalt

- `index.html`: die komplette Seite (self-contained, kein Build-Schritt)
- `bilder/`: Original-Logo und Fotos von maier-tribuenen.de (Originaldateien)
  plus zwei verkleinerte Webversionen (`hero.jpg`, `montage.jpg`)
- `werbemittel/`: Meta-Creatives, Facebook-Profil- und Titelbild, Werbetexte,
  Generator `build.mjs` (im CI der Firma)
- `werbemittel/fachkraefte-kompass/`: Benefit-Creatives und Werbetexte mit
  Absender Fachkräfte Kompass (ohne Firmenname), Generator `build.mjs`
- `.nojekyll`: GitHub Pages liefert die Dateien 1:1 aus

## Live (GitHub Pages)

**https://saviold.github.io/Astrid-Maier-Metall--und-Trib-nenbau-GmbH/**

Pages deployt aus `main` / `/ (root)`. Live geprüft am 11.12.2026 (Mobil 390 px
und Desktop 1366 px): HTTP 200, alle Bilder und Schriften laden, keine
Konsolenfehler, Formular springt nicht, K.-o.-Abbruch sendet nichts.

## Inhalt der Stelle (Quelle: Stellenausschreibung „MONTEUR“, PDF)

- Bundesweiter Einsatz: Montage, Wartung und Reparatur von Teleskoptribünen
  und Bühnen in Sport- und Mehrzweckhallen
- Projekte werden in Karlsruhe geplant und wöchentlich gestartet
- Wohnort im Umkreis von ca. 50 km um Karlsruhe
- Kenntnisse in Metallverarbeitung, Wartung, Reparatur oder Instandhaltung
  sind von Vorteil, aber keine Voraussetzung
- Handwerkliche Fähigkeiten, Reisebereitschaft, Kommunikationsfähigkeit,
  selbständiges Arbeiten, Teamfähigkeit, Zuverlässigkeit
- Referenzen: Lanxess Arena Köln, Max-Schmeling-Halle Berlin,
  Lina-Radke-Halle Karlsruhe

Ergänzt aus dem Telefonat mit dem Kunden (11.12.2026):

- Schwerpunkt Wartung: mit dem Montagefahrzeug zur Halle, Tribüne ausfahren
  und kontrollieren, meist eine Halle morgens und eine mittags; Prüfbericht
  und Rapport; benötigte Ersatzteile notieren; vorhandene Teile direkt
  reparieren, sonst weiter zum nächsten Objekt
- Tourenplan ausgedruckt oder digital (auch neue Objekte); montags
  pünktlicher Start; freitags kann es länger dauern
- Hotel bei Bedarf, selbst gewählt, Budget wird gestellt
- Vergütung: vertraulich, wird **nicht** veröffentlicht (nur im Telefonat);
  Weihnachtsgeld; Prämie vom Gesamtumsatz; 8–10 Std. am Tag, Überstunden
  (viele durch Fahrzeit) werden bezahlt
- Voraussetzungen zusätzlich: sehr gutes Deutsch in Wort und Schrift,
  Führerschein, Reisebereitschaft

Unternehmensfakten von der Website: über 40 Jahre Erfahrung, mehr als 3.000
Veranstaltungshallen mit Tribünen ausgestattet (Firmenlogo MMM, Vorgänger
Max Maier).

## CI

Alles steht im `:root`-Block oben in `index.html`. Blau-graues Design:

| Variable | Wert | Verwendung |
|---|---|---|
| `--brand-900` | `#16212c` | Anthrazit-Blau: Topbar, dunkle Flächen, Footer |
| `--brand` | `#2c6a9a` | Stahlblau: Buttons, Akzente, Fortschrittsbalken |
| `--brand-700` / `--brand-dark` | `#22567f` | Hover, Überschriften-Akzent |
| `--brand-light` | `#9cbcd6` | Hellblau auf dunklem Grund |
| `--brand-soft` | `#e6eef5` | helle Flächen |
| `--steel` | `#5b6b78` | Grau für Fließtext-Nebeninfos |
| Schriften | Oswald (Überschriften), Lato (Text) | wie auf maier-tribuenen.de |

Das Logo wird **unverändert** verwendet: `bilder/logo-light.png` (weiße
Version von der Website) auf dunklem Grund, `bilder/logo.png` (schwarz) auf
hellem Grund.

## Vorfilterung (Screening)

Fünf Pflichtfragen, **eine pro Schritt**, danach die Kontaktdaten (6 Schritte).
Kein Lebenslauf-Upload, keine Dateianhänge.

| # | Frage | Kategorie | Erfüllt bei |
|---|---|---|---|
| 1 | Dein handwerkliches Können | **Pflicht** | Ausbildung im Handwerk/Metall · Berufserfahrung ohne Ausbildung · handwerklich geschickt (privat) |
| 2 | Unterwegs mit Hotel – passt das? (8–10 Std. inkl. Fahrt) | **Pflicht** | „Passt – ich bin gern unterwegs“ |
| 3 | Wie weit wohnst du von Karlsruhe entfernt? | **Pflicht** | bis 25 km · 25 bis 50 km |
| 4 | Wie gut ist dein Deutsch? | **Pflicht** | „Sehr gut – in Wort und Schrift“ |
| 5 | Hast du den Führerschein Klasse B? | **Pflicht** | „Ja, Klasse B oder höher“ |

Die frühere optionale Frage (Kenntnisse Metall/Wartung) ist entfallen, damit
es bei höchstens fünf Fragen bleibt. Sie steht weiter als „Ein Plus“ auf der
Seite und wird im Telefonat geklärt. `var OPTIONAL` ist leer, die Mechanik
bleibt für spätere optionale Fragen erhalten.

- **Pflichtfrage nicht erfüllt**: Die Bewerbung endet sofort mit einem
  freundlichen Hinweis. Es werden keine anderen Stellen angeboten und
  **nichts übertragen**.
- **Optionales Kriterium nicht erfüllt**: Der Bewerber kommt normal weiter.
  Die Antwort geht mit und ist markiert:
  `… (optionales Kriterium – nicht erfüllt)`.

Welche Antwort eine Frage erfüllt, steht am Radio-Input als `data-ok="1"`.
Die Pflichtfelder stehen in `var PFLICHT`, die optionalen in `var OPTIONAL`
(Script am Seitenende).

Bewusst **nicht** abgefragt: Alter, Herkunft, Gesundheit, Religion,
Familienstand (AGG). Eine Altersgrenze wäre eine unmittelbare
Benachteiligung wegen des Alters (§§ 1, 7, 11 AGG) und ist deshalb weder im
Formular noch in der Anzeige enthalten. Stattdessen beschreibt die Seite die
Anforderungen offen (lange Tage, viel unterwegs, Hotel). Deutsch wird über
das Sprachniveau abgefragt, nicht über die Muttersprache.

## Mobile Laufruhe

Beim Schrittwechsel ändert sich nur der Klassenzustand: **kein**
`window.scrollTo`, **kein** `scrollIntoView`, **kein** `focus()`, kein Reload,
kein Hash-Sprung. Der Formularcontainer hat eine feste Mindesthöhe
(`--form-min: 524px`, mobil `--form-min-mobile: 488px` = höchster Schritt).
Fortschritt und Weiter-Button stehen dadurch immer an derselben Stelle.

Durchgeklickt im Browser (Chromium, Touch-Emulation, Antippen per
Koordinate), von Frage 1 bis zur Bestätigung inkl. Eingabe der Kontaktdaten,
dazu drei K.-o.-Pfade (Reisen, Deutsch, Führerschein); zuletzt getestet
nach der Umstellung auf fünf Pflichtfragen (11.12.2026):

| Viewport | scrollY über alle Schritte | Weiter-Button (oben) | Formular-Unterkante |
|---|---|---|---|
| 360 × 640 | konstant | fix bei 534 px | 613 px (passt ohne Scrollen) |
| 375 × 667 | konstant | fix bei 534 px | 613 px |
| 390 × 844 | konstant | fix bei 534 px | 613 px |
| 414 × 896 | konstant | fix bei 534 px | 613 px |
| 1280 × 800 | konstant | fix bei 564 px | 652 px |

Vollständige Pfade: Bestätigung, genau 1 Übertragung. K.-o.-Pfade:
Abschlusshinweis, 0 Übertragungen.

## Bewerbungseingang (Ländle Kompass)

`WEBHOOK_URL` im Script zeigt auf den Eingang im Ländle Kompass
(`https://recruiting.laendle-digital.com/api/eingang/ek_…`). LeadTable ist
nicht mehr angebunden. Bleibt die Adresse leer, läuft die Seite im
Testmodus: Nichts wird gespeichert, die Daten erscheinen nur in der
Browser-Konsole.

Achtung: Jeder vollständige Durchlauf auf der Live-Seite landet als echte
Bewerbung im Kompass. Für Tests deshalb lokal mit leerer `WEBHOOK_URL` arbeiten.

Gesendet wird nur eine vollständige, qualifizierte Bewerbung, und zwar als
JSON. Jedes Feld kommt genau einmal vor, Vor- und Nachname getrennt, **kein**
`name`/`fullname`/`vollstaendiger_name` und kein Sammelfeld:

```json
{
  "vorname": "Max",
  "nachname": "Mustermann",
  "telefon": "0151 23456789",
  "email": "max.mustermann@beispiel.de",
  "stelle": "Monteur (m/w/d) für Tribünen und Bühnen",
  "qualifikation": "Abgeschlossene Ausbildung im Handwerk oder Metallbereich",
  "reisebereitschaft": "Bereit für bundesweite Einsätze mit Übernachtung im Hotel und langen Arbeitstagen (8–10 Std. inkl. Fahrt)",
  "entfernung_karlsruhe": "Wohnort 25 bis 50 km von Karlsruhe entfernt",
  "deutsch": "Sehr gutes Deutsch in Wort und Schrift",
  "fuehrerschein": "Führerschein Klasse B vorhanden",
  "datenschutz": "Ja (Einwilligung mit Absenden, Art. 6 Abs. 1 lit. a DSGVO)",
  "quelle": "Karriere-Landingpage Maier Tribünenbau",
  "seite": "https://…"
}
```

Zuordnung im Kompass (Standard-Feldnamen, keine eigene Feldzuordnung nötig):
`vorname` → Vorname, `nachname` → Nachname, `telefon` → Telefon,
`email` → E-Mail, `datenschutz` → Einwilligung, `seite` → Seite. `stelle` und
die vier Antworten erscheinen als Antworten unter ihrem Feldnamen. `quelle`
wird nur in den Rohdaten gespeichert.

Absicherung: Das versteckte Honeypot-Feld `firma_website` fängt Bots ab (es
wird dann nichts gesendet). Bei HTTP-Fehlern sieht der Bewerber eine
Fehlermeldung mit Telefonnummer und kann erneut senden. Bei einem
Netzwerkfehler gibt es einen zweiten Versuch. Doppelte Inhalte verwirft der
Kompass 10 Minuten lang.

### Testeintrag (11.12.2026)

Ein Testeintrag lief über das echte Formular an den Kompass (Mobil
390 × 844): Vorname `TEST`, Nachname `Testeintrag-Karriereseite`, Telefon
`030 23125999` (Fantasienummer der Bundesnetzagentur für Medienproduktionen),
E-Mail `test.karriereseite@example.com`. Antwort: **HTTP 200 `{"ok":true}`**,
CORS ohne Fehler, genau eine Anfrage. Mit dem Zuordnungscode des Kompass
nachgeprüft: Vorname, Nachname, Telefon (`+493023125999`) und E-Mail kommen
jeweils genau einmal im richtigen Feld an, es gibt kein kombiniertes
Namensfeld. **Den Testeintrag im Kompass bitte löschen.**

## Bildmaterial

Alles von maier-tribuenen.de, Originaldateinamen beibehalten.

| Datei | verwendet für |
|---|---|
| `logo-light.png` (weiß, 86 × 70 px) | Logo in Topbar und Footer |
| `logo.png` (schwarz, 86 × 70 px) | Structured Data |
| `favicon.ico` | Favicon |
| `hero.jpg` (aus `Foto-Seite-5.jpg`, verkleinert) | Hero |
| `montage.jpg` (aus `Foto-Seite-3b.jpg`, verkleinert) | Mid-CTA |
| `Foto-Seite-*.jpg`, `IMG_00*.jpg`, `Wartung.jpg`, `*-seats*.jpg` | Originale, Material für die Werbemittel |

## Werbemittel (Meta Ads + Facebook-Seite)

Im CI der Karriereseite: blau-grau (`#16212c` / `#2c6a9a` / `#9cbcd6`),
Oswald + Lato (`werbemittel/fonts/`, SIL OFL), Original-Logo `logo-light.png`
unverändert. Nur Fotos aus `bilder/` (Website). Alles kommt aus einem Skript:

```bash
node werbemittel/build.mjs           # alle PNGs
node werbemittel/build.mjs --check   # + Safe-Zone-Vorschau in werbemittel/.check/
```

### Creatives: 3 Motive × 2 Formate

Aufbau: Foto oben, darunter auf blau-grauer Fläche Stelle, Botschaft und die
echten Voraussetzungen (filtert auf Qualität statt Masse), dazu der CTA.
9:16: oben 270 px und unten 340 px ohne Text (Story-/Reels-Oberfläche).

| Motiv | Ansatz | Foto | 4:5 (Feed, 1080 × 1350) | 9:16 (Stories/Reels, 1080 × 1920) |
|---|---|---|---|---|
| 01 | Stelle direkt: „Monteur (m/w/d) für Tribünen & Bühnen“ | `Foto-Seite-3b.jpg` (Ausschnitt ohne Gemeindewappen) | `werbemittel/meta/01-monteur-gesucht_4x5_1080x1350.png` | `werbemittel/meta/01-monteur-gesucht_9x16_1080x1920.png` |
| 02 | Qualifizierer: „Du packst an und bist gern unterwegs?“ + Voraussetzungen | `Foto-Seite-6b.jpg` | `werbemittel/meta/02-passt-das-zu-dir_4x5_1080x1350.png` | `werbemittel/meta/02-passt-das-zu-dir_9x16_1080x1920.png` |
| 03 | Nutzen/Stolz: „Du baust Tribünen für Tausende Fans.“ | `Foto-Seite-5.jpg` | `werbemittel/meta/03-tribuenen-fuer-tausende_4x5_1080x1350.png` | `werbemittel/meta/03-tribuenen-fuer-tausende_9x16_1080x1920.png` |

Bewusst **nicht** verwendet: Fotos unter 1.000 px Breite (`Foto-Seite-1`,
`-4a` bis `-4d`, `-11a`, `-11b`, `Wartung.jpg`: würden unscharf), technische
Zeichnungen und Freisteller einzelner Sitze.

### Facebook-Seite

| Datei | Format | Aufbau |
|---|---|---|
| `werbemittel/facebook/profilbild_1080x1080.png` | 1080 × 1080 | Original-Logo (weiß) mittig auf Blau-Grau, sicher im runden Beschnitt |
| `werbemittel/facebook/titelbild_1640x856.png` | 1640 × 856 | Logo, Claim „Tribünen für über 3.000 Hallen.“ und Hinweis „Wir suchen: Monteur (m/w/d)“ in der Sicherheitszone 1092 × 616, unten rechts frei für den Button |

Fürs Profilbild wird das 86 × 70 px kleine Original proportional mit Lanczos
hochgerechnet (nichts nachgezeichnet oder eingefärbt). In der normalen
Profilbild-Größe ist das scharf, in der Vergrößerung leicht weich. Mit einer
Vektordatei des Logos einfach neu rendern.

### Werbetexte

`werbemittel/werbetexte.txt`: 3 Varianten (Nutzen zuerst · Stelle direkt ·
Problem → Lösung), jeweils Primärtext, Überschrift und Beschreibung, mit den
Benefits aus dem Kundentelefonat (ohne Lohnangabe). Jede
Variante passt zu jedem Creative, kein Bildbezug im Text.

## Werbemittel im Namen von Fachkräfte Kompass

Zweites Creative-Set für Anzeigen mit **Absender Fachkräfte Kompass**
(der-fachkraefte-kompass.com). Gestaltet wie die übrigen
Fachkräfte-Kompass-Creatives: Nachtblau `#0F1B2D`, Blau `#2B59C3`, Hellblau
`#7FA2F0`, Plus Jakarta Sans (`fonts/`, SIL OFL), Original-Wortmarke
`logo-fachkraefte-kompass.svg` unverändert und einfarbig weiß, Bahn-Kreise,
„Neuer Treffer · Raum Karlsruhe“, runder Störer, weiße Benefit-Karte.

- **Kein Logo und kein Name des Arbeitgebers** in Bild und Text. Der Betrieb
  wird nur umschrieben („Tribünenbau-Fachbetrieb aus Karlsruhe“).
- **Kein Lohnbetrag.** Das Skript bricht ab, wenn in einem Motiv „€“, „Euro“,
  „Stundenlohn“ oder „Maier“ steht.
- **Benefit-orientiert:** Jedes Motiv stapelt mehrere Gründe zur Bewerbung:
  Headline, Störer, Benefit-Karte und Haken-Fakten bzw. Liste. Alle Benefits
  stammen aus dem Kundentelefonat bzw. von der Website.
- Fotos: nur Website-Bilder aus `bilder/`. Bei `Foto-Seite-3b.jpg` ist das
  Gemeindewappen durch Zoom und Ausschnitt nicht im Bild.

```bash
node werbemittel/fachkraefte-kompass/build.mjs           # alle 9 PNGs
node werbemittel/fachkraefte-kompass/build.mjs --check   # + Safe-Zone-Vorschau in .check/
```

Das Skript verkleinert die Headline automatisch, bis nichts kollidiert. Bei
9:16 bleiben oben 250 px und unten 330 px textfrei, die Headline endet über
der Reels-Linie (y 1250).

| Motiv | Headline · Störer · Benefit-Karte | Foto |
|---|---|---|
| 01 | „Jede Überstunde wird bezahlt.“ · Extra-Prämie vom Umsatz · Weihnachtsgeld | `Foto-Seite-3b.jpg` |
| 02 | „Dein Hotel. Deine Wahl.“ · Überstunden alle bezahlt · Montagefahrzeug | `Foto-Seite-6b.jpg` |
| 03 | „Das bekommst du:“ + 6 Benefits · Quereinstieg möglich · Über 40 Jahre Tribünenbau | `Foto-Seite-5.jpg` |

Dateien in `werbemittel/fachkraefte-kompass/meta/`, je Motiv drei Formate:

| Motiv | Post / Feed 4:5 (1080 × 1350) | Story / Reels 9:16 (1080 × 1920) | Querformat 1,91 : 1 (1920 × 1005) |
|---|---|---|---|
| 01 | `01-jede-ueberstunde-bezahlt_4x5_1080x1350.png` | `01-jede-ueberstunde-bezahlt_9x16_1080x1920.png` | `01-jede-ueberstunde-bezahlt_quer_1920x1005.png` |
| 02 | `02-dein-hotel-deine-wahl_4x5_1080x1350.png` | `02-dein-hotel-deine-wahl_9x16_1080x1920.png` | `02-dein-hotel-deine-wahl_quer_1920x1005.png` |
| 03 | `03-das-bekommst-du_4x5_1080x1350.png` | `03-das-bekommst-du_9x16_1080x1920.png` | `03-das-bekommst-du_quer_1920x1005.png` |

Passende Werbetexte ohne Firmennamen und ohne Lohn:
`werbemittel/fachkraefte-kompass/werbetexte.txt` (3 Varianten, gleiches
Format wie oben). Die Texte in `werbemittel/werbetexte.txt` nennen den
Firmennamen und gehören nur zum CI-Set.

Meta-Sofortformular (Lead Ad) zum Reinkopieren:
`werbemittel/fachkraefte-kompass/meta-lead-formular.md`. Es enthält 6 Ja/Nein-Fragen, nur
K.-o.-Kriterien (Reisebereitschaft mit Hotel, 8 bis 10 Stunden am Tag, Wohnort bis ca. 50 km
um Karlsruhe, Führerschein B, sehr gutes Deutsch in Wort und Schrift, Handwerk). Dazu kommen
die Kontaktfelder, der Datenschutzhinweis in Kurzfassung und die Danke-Seite.

## Noch zu prüfen

- **Logo**: Die Website hat das Logo nur in 86 × 70 px. Für scharfe Creatives
  und das Facebook-Profilbild wird eine hochaufgelöste Datei oder
  Vektordatei (SVG/EPS/PDF) gebraucht.
- **Lohn**: bleibt privat (Kundenwunsch). Seite, Creatives und Werbetexte
  nennen keinen Betrag; im FAQ steht „besprechen wir persönlich“.
- **Noch offen beim Kunden**: Vollzeit/unbefristet, Führerschein B reicht
  (oder BE/C1), allein oder zu zweit unterwegs, Wochenende frei, Startpunkt
  montags (Firma oder von zu Hause), Privatnutzung Montagefahrzeug, Spesen
  zusätzlich zum Hotelbudget.
- **Einwilligungstext**: Er nennt neben dem Unternehmen auch „ihren
  Recruiting-Partner“ (Ländle Digital / Kompass). Die Formulierung bitte rechtlich prüfen lassen.
- **Analytics**: `data-website-id="maier_tribuenenbau"` im Tracker anlegen.
