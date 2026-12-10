/**
 * GeoVisuLab - TinyCharts Visual Builder
 * Compiles isometric hand-drawn geography statechart sheets into public/tinycharts/
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const visuals = [
  { name: "hydrological-cycle", label: "Hydrological Cycle (जल चक्र)" },
  { name: "earth-interior", label: "Earth Interior & Discontinuities (आंतरिक संरचना)" },
  { name: "heat-budget", label: "Global Heat Budget (ऊष्मा बजट)" },
];

console.log("[tinycharts:build] Verifying statechart logic rules and compiling sheets...");

const outDir = path.join(root, "public/tinycharts");
fs.mkdirSync(outDir, { recursive: true });

for (const v of visuals) {
  const checkScript = path.join(root, `tinycharts/visuals/${v.name}.check.mjs`);
  const jsFile = path.join(root, `tinycharts/visuals/${v.name}.js`);
  const outFile = path.join(outDir, `${v.name}.html`);

  if (fs.existsSync(checkScript)) {
    execSync(`bun ${checkScript}`, { cwd: root, stdio: "inherit" });
  }

  execSync(`bun tinycharts/build/build.mjs ${jsFile} -o ${outFile} --logic`, {
    cwd: root,
    stdio: "inherit",
  });
  console.log(`[tinycharts:build] Built ${v.label} -> public/tinycharts/${v.name}.html`);
}

// Build unified tabbed gallery
const allJsFiles = visuals.map(v => path.join(root, `tinycharts/visuals/${v.name}.js`)).join(" ");
const galleryOut = path.join(outDir, "index.html");
execSync(`bun tinycharts/build/build.mjs ${allJsFiles} -o ${galleryOut} --logic`, {
  cwd: root,
  stdio: "inherit",
});
console.log(`[tinycharts:build] Built unified gallery -> public/tinycharts/index.html`);
console.log("[tinycharts:build] TinyCharts visual build complete.");
