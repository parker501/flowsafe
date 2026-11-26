# FlowSafe — Flood Awareness for Sustainable Cities

A single, honest flood picture for Indonesia: rainfall readings, river levels,
official alerts and community reports combined into one live map.

Built by **DuoForm** for the *Web Design & Development Competition 2026*.
Aligned with **UN SDG 11** (Sustainable Cities and Communities) and
**SDG 13** (Climate Action).

> Demo data is synthetic. Official readings, forecasts and community reports
> are kept in separate layers and are never mixed into one "truth".

---

## Pages

| Page | What it does |
| --- | --- |
| `home.html` | Landing page: live map preview, the problem → solution story, links to every page |
| `floodmap.html` | Interactive flood map: island-group accordion, searchable stations, station trend chart, live report feed |
| `data-trends.html` | Data & trends: timeline visualiser, community report chart, station map, river-level comparison |
| `report.html` | Report a hazard: pin a location on the map, pick type + severity, attach a photo, submit for review |
| `safety-guide.html` | Before / during / after a flood, a printable emergency-kit checklist and official contacts |
| `about_us.html` | The two students behind FlowSafe, the stack, and how to get in touch |

Every page is plain HTML + CSS + vanilla JavaScript — no framework, no build
step, no API keys, no backend.

## Features

- **Live map** with Leaflet + OpenStreetMap tiles, custom monochrome markers,
  severity legend, popups and a searchable station list.
- **Hand-drawn SVG charts** (timeline, comparison, donut, sparkline) that redraw
  themselves at the container's real width, so labels stay readable on phones.
- **Bilingual** interface (English / Bahasa Indonesia) with a remembered choice.
- **Rain ambience** with an on/off toggle that remembers the visitor's choice
  and never starts unexpectedly.
- **Chat helper** — a small, offline question matcher for flood-safety answers.
- **Accessibility**: keyboard-navigable widgets, ARIA labels and states,
  `prefers-reduced-motion` support, contrast-checked palette.
- **Responsive** from 320 px phones to 1920 px desktops (tested at 320, 375,
  414, 768, 1024, 1440 and 1920 px).

## Project structure

```
.
├── home.html
├── floodmap.html
├── data-trends.html
├── report.html
├── safety-guide.html
├── about_us.html
├── css/            # one stylesheet per page + shared widgets.css
├── js/             # page scripts + shared i18n, chatbot, sound controller
├── images/         # logos, team photos and page artwork
├── sound_sfx/      # rain.mp3 ambience
└── refresh_demo.py # helper that refreshes the demo dataset timestamps
```

`css/widgets.css` holds the two floating widgets (chat helper + sound toggle)
and the shared responsive fixes, so all six pages behave identically.

## Run it locally

Any static file server works — for example:

```bash
python -m http.server 8000
# then open http://localhost:8000/home.html
```

Opening `home.html` directly from the file system mostly works too, but the map
tiles and fonts need a network connection.

## Tech

- HTML5, CSS3 (custom properties, grid, `clamp()`), vanilla ES2020 JavaScript
- [Leaflet 1.9](https://leafletjs.com/) + OpenStreetMap / Esri tiles
- Google Fonts: Space Grotesk + Inter

## Team — DuoForm

- **Arvello (Vello)** — frontend, maps, design · [@parker501](https://github.com/parker501)
- **Maxi** — backend, data, everything else · [@todimax70-ui](https://github.com/todimax70-ui)

Two students from Palembang, Indonesia.

## License

Released for the competition and for learning. Map data © OpenStreetMap
contributors; tiles © Esri. Demo data is synthetic.
