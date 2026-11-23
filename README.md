# GeoVisuLab

> An interactive geography and history atlas for CBSE Class XI–XII: a 3D globe and a historical atlas of the Ganga–Magadha corridor, in English and Hindi.

**Live:** this is a Next.js server app (API routes and an optional Postgres database), so it is not published as a static page. Run it locally with the commands below, or deploy it to Vercel using `vercel.json`.

One app, two modes (toggle in the top bar, remembered via `?view=` and localStorage):

| Mode | What it is |
|---|---|
| **GeoSphere 3D · CBSE** | NCERT/CBSE Class XI–XII interactive globe, map, labs, quizzes, notes |
| **Historical Atlas · Ganga–Magadha** | Year slider (600 BCE–2000 CE), Cliopatria polity boundaries, curated events with sources, EN/हिं |

## Run
```bash
npm ci && npm run dev      # http://localhost:3000
npm run typecheck && npm run lint && npm test && npm run build
```

## Open source
Published on GitHub only. Code: MIT (`LICENSE`). Data: see `NOTICE.md` (Cliopatria CC BY 4.0 — keep attribution).
Run it yourself with the commands above; it is a Next.js server app (API routes), so it needs Node 20+, not static hosting.

Optional: `DATABASE_URL` (Postgres) for durable accounts/notes; otherwise a demo file store is used (see `.env.example`).
Full-corridor boundaries (`shapes-corridor.geojson`, 24.6 MB) are committed, so a fresh clone is complete. To regenerate from upstream: `npm run atlas:fetch && npm run atlas:build` (falls back to git if api.github.com is blocked).

## API
`/api/health` · `/api/atlas/snapshot?astronomical=-260` (or `year=261&era=BCE`, `edtf=1765-08-12`) · `/api/atlas/timeline` · `/api/atlas/event?event=<id>` · `/api/atlas/basemap`

## Folder structure

| Path | Contents |
|---|---|
| `src/app/` | Next.js routes, pages and API handlers (`api/atlas`, `api/quizzes`, `api/auth`, …) |
| `src/components/` | UI: globe, atlas view, notes, bookmarks, quiz and inspector panels |
| `atlas/` | Historical data pipeline: fetch, import, validate and curated pilot data |
| `public/` | Static assets, including Earth textures for the globe |
| `scripts/` | Build and verification scripts (`resources.js` bundle, curriculum checks) |
| `docs/` | Coverage, testing and visual-architecture notes |
| `resources.js` | Generated resources bundle loaded by `index.html` |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Report security issues privately as described in [SECURITY.md](SECURITY.md). Bundled third-party data is listed in [NOTICE.md](NOTICE.md) and must keep its attribution.

## Author

**anveshix** — [github.com/anveshix](https://github.com/anveshix)
