// Builds GeoVisuLab's own geography visuals into public/visuals/.
//   node tools/geo-visuals/build.mjs           write the pages
//   node tools/geo-visuals/build.mjs --check   fail if a built page is out of date
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { page, esc } from "./kit.mjs";
import hydro from "./sheets/hydrological-cycle.mjs";
import interior from "./sheets/earth-interior.mjs";
import heat from "./sheets/heat-budget.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(here, "../../public/visuals");
export const SHEETS = [hydro, interior, heat];

function indexPage() {
  const cards = SHEETS.map(
    (s) => `<a class="card" href="./${s.id}.html"><strong>${esc(s.titleEn)}</strong> <span>(${esc(s.titleHi)})</span><small>${esc(s.chapter)}</small><em>${s.steps.length} steps (चरण)</em></a>`
  ).join("\n");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Geography Visuals · GeoVisuLab</title>
<style>
body{margin:0;background:#faf6ee;color:#26303b;font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans","Noto Sans Devanagari",sans-serif;padding:18px}
h1{font:600 22px/1.2 Georgia,"Times New Roman",serif;margin:0 0 4px}
p{color:#5d6875;margin:0 0 14px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
.card{display:flex;flex-direction:column;gap:4px;background:#fffdf8;border:1px solid #d9d1c2;border-radius:12px;padding:14px;color:inherit;text-decoration:none}
.card:hover,.card:focus-visible{border-color:#c2611f;outline:none}
small{color:#5d6875}em{color:#c2611f;font-style:normal;font-size:13px}
footer{margin-top:16px;color:#5d6875;font-size:12px}
</style></head>
<body>
<h1>Geography Visuals (भूगोल चित्र)</h1>
<p>Step-through diagrams for NCERT Class XI physical geography. Open one, then press Next (आगे).</p>
<div class="grid">
${cards}
</div>
<footer>GeoVisuLab · original diagrams · © PP Creations</footer>
</body></html>
`;
}

export function buildAll() {
  const out = new Map();
  for (const s of SHEETS) out.set(`${s.id}.html`, page(s));
  out.set("index.html", indexPage());
  return out;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const check = process.argv.includes("--check");
  const pages = buildAll();
  let stale = 0;
  if (!check) fs.mkdirSync(outDir, { recursive: true });
  for (const [name, html] of pages) {
    const file = path.join(outDir, name);
    if (check) {
      const now = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
      if (now !== html) { console.error(`[visuals] stale: public/visuals/${name} (run node tools/geo-visuals/build.mjs)`); stale++; }
    } else {
      fs.writeFileSync(file, html);
      console.log(`[visuals] wrote public/visuals/${name} (${html.length} bytes)`);
    }
  }
  if (check) {
    if (stale) process.exit(1);
    console.log(`[visuals] ${pages.size} page(s) up to date`);
  }
}
