# Portfolio – Michel Korfmacher

Persönliche Portfolio-Website als Angular-App. Zeigt Projekte, Skills und Referenzen und enthält ein Kontaktformular sowie Impressum und Datenschutzerklärung.

Live: [michel-korfmacher.de](https://michel-korfmacher.de)

## Features

- Einseiten-Portfolio mit Hero, About, Skills, Portfolio, References und Kontakt
- Sprachumschaltung EN / DE
- Eigene Routen für Legal Notice und Privacy Policy (Browser-Zurück funktioniert)
- Kontaktformular mit Validierung und Versand über `sendMail.php`
- Responsive Layout inkl. Widescreen ab 1440px

## Tech Stack

- Angular 21 (Standalone Components)
- TypeScript
- SCSS
- Angular Router
- PHP (`sendMail.php`) für den Mailversand auf ALL-INKL

## Gezeigte Projekte

| Projekt | URL |
| --- | --- |
| Poll-App | https://pollapp.michel-korfmacher.de |
| Succublood | https://succublood.michel-korfmacher.de |
| Join | https://join.michel-korfmacher.de |
| Memory | https://memory.michel-korfmacher.de |

## Routen

| Pfad | Seite |
| --- | --- |
| `/` | Startseite |
| `/legal-notice` | Impressum |
| `/privacy-policy` | Datenschutzerklärung |

## Voraussetzungen

- Node.js 20 oder neuer
- npm

## Lokal starten

```bash
npm install
npm start
```

Die App läuft unter `http://localhost:4200/` und lädt bei Änderungen automatisch neu.

Alternativ:

```bash
ng serve
```

## Build

```bash
npm run build
```

Der Upload-Ordner liegt unter:

```text
dist/portfolio/browser
```

Dort befinden sich u. a.:

- `index.html` und die gebauten JS/CSS-Dateien
- `assets/`
- `sendMail.php`
- `.htaccess` (wichtig für die Angular-Routen auf dem Server)

## Deployment (ALL-INKL)

1. Inhalt von `dist/portfolio/browser` in den Webroot der Domain hochladen
2. Sicherstellen, dass `.htaccess` mit hochgeladen wird (sonst liefern `/legal-notice` und `/privacy-policy` beim Reload einen 404)
3. Kontaktformular testen (`sendMail.php` muss erreichbar sein)

## Projektstruktur (Auszug)

```text
src/app/
  components/     Sections (Hero, About, Skills, Portfolio, …)
  layout/         Header, Menu, Footer, Home, Legal, Privacy
  core/           LanguageService, Übersetzungen, Social Links
public/
  assets/         Bilder, Icons, Fonts
  sendMail.php    Kontaktformular-Backend
  .htaccess       SPA-Fallback für den Apache-Server
```
