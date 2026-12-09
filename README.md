# weather-center

Personal Weather Center. The starting page is a three-panel live radar: **International | National | Local**.

Each panel has its own zoom and pan, radar loop (play/pause and speed), radar opacity, weather layers, refresh timer, warning list and full-screen button. Each panel also moves on its own to the worst weather in its area, and dragging the map switches it to manual. The Local panel has a **⌂ Home** button and a house symbol drawn above the radar.

## Data sources (all free, no API keys)

| Purpose | Source |
|---|---|
| US radar | NOAA / National Weather Service MRMS (opengeo.ncep.noaa.gov) |
| US radar backup | NWS NEXRAD via Iowa Environmental Mesonet |
| Worldwide radar | RainViewer public API (personal use, attribution required) |
| Warnings and alerts | api.weather.gov |
| Worst-weather scan where no warning feed exists | Open-Meteo |
| Map backgrounds | Esri ArcGIS Online tiles, with OpenStreetMap as a fallback |
| Home address lookup | US Census geocoder, OpenStreetMap Nominatim, Photon |

## Home address

No address is stored in this repository. The first time you tap **⌂ Home**, the app asks for your address. It is saved only in that device's browser.

## Hosting

This is a single `index.html` with no build step. On Cloudflare Pages, connect this repository, leave the build command empty and set the output directory to `/`.
