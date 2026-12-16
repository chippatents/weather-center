# Weather Intelligence Center

Personal weather app for Pensacola, FL and saved places. Live at **falling-grass-c1c1.chippatents.workers.dev**.

## What's in this repository

| Path | What it is |
|---|---|
| `public/index.html` | The whole app (radar overview, live summary, alerts, forecast, SPC, WPC, tropical, earthquakes, shelters and more). One file, no build step. |
| `public/tri-panel-radar.html` | The earlier three-panel radar (International, National, Local). See `README-tri-panel.md`. |
| `public/sw.js`, `public/manifest.webmanifest`, `public/icons/` | Lets the app install on Android and Windows and show alert notifications. |
| `worker.js` | The Cloudflare Worker. It serves the files in `public/` and passes weather.gov requests through (see below). |
| `wrangler.jsonc` | Cloudflare settings. The name `falling-grass-c1c1` must match the Worker's name in Cloudflare. |

## Ask AI boxes (Google Gemini, free key)

Every radar panel and the Morning briefing have an **Ask AI** box. Each user pastes their own free Google Gemini key (from aistudio.google.com/apikey) once per device. The key is stored only in that browser, never in these files, and is sent only to Google. Only the panel's live on-screen data is sent, answers are tagged AI, and home address text is stripped first.

## weather.gov connection fix

api.weather.gov refuses requests made by a browser from a `workers.dev` page, so alerts, forecasts and the NWS grid lookup failed. The app now sends those requests to `/nws/...` on its own address, and `worker.js` fetches them from api.weather.gov server to server. If the app is opened some other way (for example from a file on disk), it goes to api.weather.gov directly as before.

## Updating the live app

Once the Worker is connected to this repository in Cloudflare (Workers & Pages → falling-grass-c1c1 → Settings → Build → Connect), every change pushed to `main` is deployed automatically within a minute or two.

## Deploys
Cloudflare Workers Builds is connected to this repo (Dec 16): every push to main runs `npx wrangler deploy` and updates https://falling-grass-c1c1.chippatents.workers.dev.
