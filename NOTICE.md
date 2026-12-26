# Third-party data

This repository's own code and content are under the proprietary licence in `LICENSE`. Bundled data and libraries keep their own licences:

- **Cliopatria** (Seshat Global History Databank, v0.2.1) — CC BY 4.0. Filtered to the Ganga–Magadha corridor, coordinates rounded; boundaries are approximate and unreviewed. https://github.com/Seshat-Global-History-Databank/cliopatria
- **Natural Earth** — Public Domain. https://www.naturalearthdata.com
- Leaflet (BSD-2), Three.js (MIT), MapLibre GL (BSD-3): see their packages.
- **Earth textures** (`public/textures/earth_*.jpg`) — from Solar System Scope (https://www.solarsystemscope.com/textures/), CC BY 4.0, resized/merged as distributed in the three.js examples. Credited on the globe's status bar.

## Own work

- **Geography visuals** (`public/visuals/`, built by `tools/geo-visuals/`) — original GeoVisuLab diagrams and code. Facts (depths, shadow-zone angles, heat-budget units, water-reservoir shares) follow the NCERT Class XI textbook; no third-party code, fonts or images are used. Rebuild with `npm run visuals:build`.
