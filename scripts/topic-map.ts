import fs from "node:fs";
import { CBSE_CURRICULUM_REGISTRY } from "../src/data/cbse-curriculum-registry";
import { STUDIO_MODELS } from "../src/data/studio-models";

type Kind = "process" | "section" | "map" | "calc" | "classify" | "fact";
const RULES: [Kind, RegExp][] = [
  ["process", /mechanism|formation|cycle|erosion|weathering|monsoon|cyclone|spreading|drift|evolution|transition|circulation|rotation|revolution|tides?|heating|budget|movement|migration|growth|flow|eruption|volcan|earthquake|waves?|glaci|el ni|enso|front/i],
  ["calc", /density|ratio|scale|time|calculat|mean|median|mode|dispersion|index|hdi|balance|rate|latitude|longitude|projection|contour|gradient|lapse|humidity|dew|slope/i],
  ["section", /interior|layer|structure|crust|mantle|core|profile|boundar|soil horizon|landform|valley|delta|dune|hill|plateau|cross/i],
  ["map", /distribution|belt|region|zone|route|port|railway|highway|corridor|drainage|river|mineral|forest|vegetation|crop|trade|settlement|location|extent|neighbour/i],
  ["classify", /types?|classification|categor|schools?|approach|systems?|pillars?|seasons|divisions/i],
];
const SIM: Record<Kind, string> = {
  process: "Animated cinematic (timeline + captions)",
  section: "Layered cross-section / 3D cutaway, tap parts",
  map: "Real GeoJSON map with toggled layers",
  calc: "Interactive calculator/slider with live worked answer",
  classify: "Visual sorting / comparison chart",
  fact: "Flash-card + image",
};
const kindOf = (s: string): Kind => (RULES.find(([, r]) => r.test(s))?.[0]) ?? "fact";
const built = new Set(STUDIO_MODELS.flatMap((m) => m.chapters));

const out: string[] = ["# Topic Map — generated, do not hand-edit", "", "Every top-level topic of every chapter, the *kind* of understanding it needs, and the simulation type that suits it. Kind is keyword-guessed: **review before building.**", ""];
const tot: Record<Kind, number> = { process: 0, section: 0, map: 0, calc: 0, classify: 0, fact: 0 };
let n = 0;
for (const t of CBSE_CURRICULUM_REGISTRY) {
  const topics = t.subtopics.filter((s) => !/^\s|^-/.test(s));
  out.push(`## ${t.classGrade} · ${t.book} · Ch ${t.chapterNumber}: ${t.chapterTitle}${built.has(t.id) ? "  _(has ≥1 model)_" : ""}`, "", "| # | Topic | Needs | Suggested simulation |", "|---|---|---|---|");
  topics.forEach((s, i) => { const k = kindOf(s); tot[k]++; n++; out.push(`| ${i + 1} | ${s.replace(/\|/g, "/").slice(0, 110)} | ${k} | ${SIM[k]} |`); });
  out.push("");
}
out.splice(3, 0, `**${n} topics** — ` + Object.entries(tot).map(([k, v]) => `${k}: ${v}`).join(", "), "");
fs.mkdirSync("docs", { recursive: true });
fs.writeFileSync("docs/TOPIC_MAP.md", out.join("\n"));
console.log(out[3]);
