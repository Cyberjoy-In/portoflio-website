# Joy Halder — Portfolio

A photography-led portfolio for Joy Halder / CYBERJOY, with professional experience, projects, education, credentials and cyber awareness programmes.

## Structure
- `index.html` — page structure and editorial content
- `assets/site.css` — responsive styling, light/dark themes and reduced-motion support
- `assets/content.js` — professional data, skills filters and certificate previews
- `assets/site.js` — navigation, keyboard interactions, theme and scroll controls
- `assets/tracking.js` — existing visitor tracking client
- `api/track.js` — Vercel function delivering visitor summaries to Telegram
- `assets/img/` — profile photo, cyber-awareness camp photos, cyber PS internship photo, and organization logos
- `assets/resume.pdf` — downloadable resume (linked from the "Download Resume" buttons)

## Usage
Open `index.html` directly in a browser, or deploy the whole folder as-is to any static host — no build step needed.

### Deploying on Vercel
1. Push this folder to a GitHub repo (keep `index.html` and `assets/` at the repo root).
2. Import the repo in Vercel.
3. Framework preset: **Other**. Leave build command and output directory empty/default — it's a static site.
4. Set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` in Vercel environment variables if retaining the existing visitor tracking integration. Never place these values in client files.
5. Deploy. Images load via relative `assets/img/...` paths. Generic static hosting and a local static server display the portfolio but do not execute `/api/track`.

## Design and assets

The redesign draws on AERUK's editorial composition and typography while using original CYBERJOY markup and styling. No AERUK assets were copied. The supplied hero and Supreme Knowledge Foundation photographs and the original SONDHAN project symbol are stored in `assets/img/`.

Design review workflow: Unslop by Damir Sokolovsky (https://x.com/heydamir), CC BY 4.0. The website does not depend on this skill at runtime.
