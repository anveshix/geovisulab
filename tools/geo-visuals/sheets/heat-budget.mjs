// Global Heat Budget (पृथ्वी का ऊष्मा बजट): an original flow diagram of the 100-unit balance.
import { bi, esc } from "../kit.mjs";

// Units of energy, taking incoming solar radiation at the top of the atmosphere as 100 (NCERT Class XI).
export const BUDGET = {
  incoming: 100,
  reflected: { scatteredByAtmosphere: 6, clouds: 27, snowAndIce: 2 }, // albedo
  absorbedByAtmosphere: 14,
  absorbedBySurface: 51,
  surfaceOut: { toSpace: 17, toAtmosphere: { absorbedDirectly: 6, convectionTurbulence: 9, latentHeat: 19 } },
  atmosphereToSpace: 48,
};

const SPACE_TOP = 30, ATM_TOP = 110, SURF = 400, WIDTH = 900;
const w = (u) => Math.max(3, u * 0.3);

// A straight arrow whose head grows with its width, so thick and thin flows both read clearly.
function arrow(step, x, y1, y2, units, color, label) {
  const up = y2 < y1, dir = up ? -1 : 1, sw = w(units), head = 12 + sw * 0.4;
  const yEnd = y2 - dir * head, half = sw / 2 + 6;
  const mid = (y1 + yEnd) / 2, tx = x - sw / 2 - 7;
  const dark = (y) => y < ATM_TOP;
  return `<g data-step="${step}">
  <line class="flow" x1="${x}" y1="${y1}" x2="${x}" y2="${yEnd}" stroke="${color}" stroke-width="${sw.toFixed(1)}"/>
  <polygon points="${x - half},${yEnd} ${x + half},${yEnd} ${x},${y2}" fill="${color}"/>
  <text x="${x}" y="${up ? y2 - 8 : y2 + 20}" text-anchor="middle" class="big"${dark(up ? y2 - 8 : y2 + 20) ? ' style="fill:#ffffff"' : ""}>${units} Units</text>
  <text transform="rotate(-90 ${tx} ${mid})" x="${tx}" y="${mid}" text-anchor="middle" class="sm"${dark(mid) ? ' style="fill:#dfe6f2"' : ""}>${esc(label)}</text>
</g>`;
}

const band = (y, en, hi, light) =>
  `<text x="${WIDTH - 10}" y="${y}" text-anchor="end" class="lbl"${light ? ' style="fill:#e7ecf5"' : ""}>${en}</text><text x="${WIDTH - 10}" y="${y + 15}" text-anchor="end" class="sm"${light ? ' style="fill:#c9d3e4"' : ""}>(${hi})</text>`;

const B = BUDGET;
const UP_END = SPACE_TOP + 52;
const svg = `
<rect x="0" y="0" width="${WIDTH}" height="${ATM_TOP}" fill="#1e2a44"/>
${band(22, "Space", "अंतरिक्ष", true)}
<rect x="0" y="${ATM_TOP}" width="${WIDTH}" height="${SURF - ATM_TOP}" fill="#e4eef7"/>
${band(ATM_TOP + 20, "Atmosphere", "वायुमंडल", false)}
<rect x="0" y="${SURF}" width="${WIDTH}" height="70" fill="#a7b77f"/>
<rect x="263" y="${SURF}" width="45" height="12" fill="#ffffff"/>
${band(SURF + 24, "Earth's surface", "पृथ्वी की सतह", false)}
<g fill="#ffffff" stroke="#b8c4d0"><ellipse cx="210" cy="196" rx="44" ry="16"/><ellipse cx="192" cy="188" rx="22" ry="13"/></g>
${arrow("incoming", 60, 6, 196, B.incoming, "#e0a21b", "Sunlight in (सौर विकिरण)")}
${arrow("albedo", 135, 210, UP_END, B.reflected.scatteredByAtmosphere, "#6f7f95", "Scattered (प्रकीर्णन)")}
${arrow("albedo", 210, 182, UP_END, B.reflected.clouds, "#6f7f95", "Clouds (बादल)")}
${arrow("albedo", 285, SURF, UP_END, B.reflected.snowAndIce, "#6f7f95", "Snow and ice (हिम)")}
${arrow("atmosphere", 350, 170, 310, B.absorbedByAtmosphere, "#c2611f", "Air absorbs (अवशोषण)")}
${arrow("surface", 425, 170, SURF + 6, B.absorbedBySurface, "#c2611f", "Ground absorbs (अवशोषण)")}
${arrow("surfaceout", 505, SURF, UP_END, B.surfaceOut.toSpace, "#b5483b", "Straight to space (अंतरिक्ष)")}
${arrow("surfaceout", 565, SURF, 250, B.surfaceOut.toAtmosphere.absorbedDirectly, "#b5483b", "Absorbed directly (सीधे)")}
${arrow("surfaceout", 630, SURF, 250, B.surfaceOut.toAtmosphere.convectionTurbulence, "#b5483b", "Convection (संवहन)")}
${arrow("surfaceout", 700, SURF, 250, B.surfaceOut.toAtmosphere.latentHeat, "#b5483b", "Latent heat (गुप्त ऊष्मा)")}
${arrow("atmosphereout", 785, 330, UP_END, B.atmosphereToSpace, "#7a4fa3", "Air radiates out (विकिरण)")}
<g data-step="balance">
  <rect x="10" y="480" width="${WIDTH - 20}" height="54" rx="8" fill="#fffdf8" stroke="#d9d1c2"/>
  <text x="22" y="501" class="lbl">Albedo (एल्बिडो) 35 = 6 + 27 + 2 · Atmosphere: in 14 + 34 = 48, out 48 · Surface: in 51, out 17 + 34 = 51</text>
  <text x="22" y="523" class="big">Back to space: 35 + 17 + 48 = 100 Units = incoming 100 Units (ऊष्मा संतुलन)</text>
</g>
`;

const STEPS = [
  { id: "incoming", label: bi("Incoming solar radiation", "आगामी सौर विकिरण"), note: "Take the solar radiation reaching the top of the atmosphere as 100 units. It arrives as short waves (लघु तरंगें)." },
  { id: "albedo", label: bi("Albedo: 35 Units reflected", "एल्बिडो"), note: "About 35 Units go straight back to space before they can heat anything: 27 are reflected from cloud tops, 2 from snow- and ice-covered ground, and 6 are scattered by the air. This reflected share is the Earth's albedo." },
  { id: "atmosphere", label: bi("14 Units absorbed by the atmosphere", "वायुमंडल"), note: "Of the remaining 65 units, 14 Units are absorbed on the way down by water vapour, dust and gases in the atmosphere." },
  { id: "surface", label: bi("51 Units absorbed by the surface", "पृथ्वी की सतह"), note: "The other 51 Units reach the Earth's surface and warm it." },
  { id: "surfaceout", label: bi("The surface gives back 51", "पार्थिव विकिरण"), note: "The warm surface returns all 51 units as long-wave terrestrial radiation (पार्थिव विकिरण): 17 go straight to space, and 34 pass to the atmosphere: 6 absorbed directly, 9 by convection and turbulence, and 19 as latent heat of condensation." },
  { id: "atmosphereout", label: bi("The atmosphere radiates 48", "वायुमंडलीय विकिरण"), note: "The atmosphere holds 14 + 34 = 48 units and radiates all 48 to space." },
  { id: "balance", label: bi("The budget balances", "ऊष्मा संतुलन"), note: "Out to space: 35 reflected + 17 from the surface + 48 from the atmosphere = 100 units, equal to what came in. That is why the Earth as a whole neither warms nor cools over time.", show: ["incoming", "albedo", "atmosphere", "surface", "surfaceout", "atmosphereout", "balance"] },
];

export default {
  id: "heat-budget",
  titleEn: "Global Heat Budget",
  titleHi: "पृथ्वी का ऊष्मा बजट",
  chapter: "NCERT Class XI · Fundamentals of Physical Geography · Solar Radiation, Heat Balance and Temperature",
  intro: "Of 100 units of incoming sunlight, 35 Units are reflected, 14 Units warm the air and 51 Units warm the ground, and all of it goes back to space in the end. Press Next to follow each flow.",
  viewBox: "0 0 900 540",
  svg,
  steps: STEPS,
  model: BUDGET,
};
