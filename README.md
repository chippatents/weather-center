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

## Ask Claude boxes

Every panel has an **Ask Claude about this panel** box. Type a question and click **Ask Claude ↗**. Claude opens in a new tab with your question, the panel's name, your location, the time and what the panel shows right now. Nothing is sent until you press send in Claude. No API key and no cost. **Copy question** is there if the new tab is blocked.

## weather.gov connection fix

api.weather.gov refuses requests made by a browser from a `workers.dev` page, so alerts, forecasts and the NWS grid lookup failed. The app now sends those requests to `/nws/...` on its own address, and `worker.js` fetches them from api.weather.gov server to server. If the app is opened some other way (for example from a file on disk), it goes to api.weather.gov directly as before.

## Updating the live app

Once the Worker is connected to this repository in Cloudflare (Workers & Pages → falling-grass-c1c1 → Settings → Build → Connect), every change pushed to `main` is deployed automatically within a minute or two.
