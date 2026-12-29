# Portfolio – Michel Korfmacher

Personal portfolio website built as an Angular application. It showcases projects, skills, and references and includes a contact form, legal notice, and privacy policy.

Live: [michel-korfmacher.de](https://michel-korfmacher.de)

## Features

- Single-page portfolio with Hero, About, Skills, Portfolio, References, and Contact sections
- English/German language switch
- Dedicated routes for the legal notice and privacy policy with browser back-navigation support
- Contact form with validation and email delivery through `sendMail.php`
- Responsive layout including widescreen support from 1440px

## Tech Stack

- Angular 21 (Standalone Components)
- TypeScript
- SCSS
- Angular Router
- PHP (`sendMail.php`) for email delivery on ALL-INKL

## Featured Projects

| Project | URL |
| --- | --- |
| Poll-App | https://pollapp.michel-korfmacher.de |
| Succublood | https://succublood.michel-korfmacher.de |
| Join | https://join.michel-korfmacher.de |

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/legal-notice` | Legal Notice |
| `/privacy-policy` | Privacy Policy |

## Requirements

- Node.js 20 or newer
- npm

## Run Locally

```bash
npm install
npm start
```

The application runs at `http://localhost:4200/` and reloads automatically when files change.

Alternatively:

```bash
ng serve
```

## Build

```bash
npm run build
```

The deployment files are generated in:

```text
dist/portfolio/browser
```

This directory includes:

- `index.html` and the compiled JavaScript/CSS files
- `assets/`
- `sendMail.php`
- `.htaccess` (required for Angular routes on the server)

## Deployment (ALL-INKL)

1. Upload the contents of `dist/portfolio/browser` to the domain's web root.
2. Ensure that `.htaccess` is uploaded as well; otherwise, reloading `/legal-notice` or `/privacy-policy` returns a 404 error.
3. Test the contact form and verify that `sendMail.php` is accessible.

## Project Structure

```text
src/app/
  components/     Sections (Hero, About, Skills, Portfolio, …)
  layout/         Header, Menu, Footer, Home, Legal, Privacy
  core/           LanguageService, translations, social links
public/
  assets/         Images, icons, fonts
  sendMail.php    Contact form backend
  .htaccess       SPA fallback for the Apache server
```
