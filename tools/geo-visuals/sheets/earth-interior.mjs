// Earth's Interior (पृथ्वी की आंतरिक संरचना): an original cross-section with the four discontinuities
// and the seismic shadow zones.
import { bi, esc } from "../kit.mjs";

const CX = 300, CY = 300;
// Drawing radii. Core radii are to scale (6,371 km = 250 units); the thin outer shells are widened so they can be seen.
const R = { surface: 250, moho: 238, astheno: 218, repetti: 205, gutenberg: 136, lehmann: 48 };

// [id, English, Hindi, depth range, state, note]
export const LAYERS = [
  ["crust", "Crust", "भूपर्पटी", "0 to about 35 km", "solid", "The thin outer shell. Oceanic crust is about 5 km thick and is made of basalt (sima, सिमा); continental crust is about 30 km thick, and up to 70 km under the Himalayas, and is made of granite (sial, सियाल). Mean density is about 3 g/cm³."],
  ["moho", "Mohorovičić Discontinuity", "मोहो असांतत्य", "about 35 km", "boundary", "The base of the crust. Seismic waves suddenly speed up here, which shows that the rock below is denser."],
  ["asthenosphere", "Asthenosphere", "दुर्बलता मंडल", "down to about 400 km", "partly molten, plastic", "The upper part of the mantle. It is weak and can flow slowly; it is the main source of magma that reaches the surface in volcanoes."],
  ["repetti", "Repetti Discontinuity", "रेपेटी असांतत्य", "about 700 km", "boundary", "Separates the upper mantle from the lower mantle."],
  ["mantle", "Lower Mantle", "निचला प्रावार", "about 700 to 2,900 km", "solid", "The mantle reaches from the Moho down to 2,900 km. Its density, about 3.4 g/cm³ near the top, is higher than that of the crust."],
  ["gutenberg", "Gutenberg Discontinuity", "गुटेनबर्ग असांतत्य", "2,900 km", "boundary", "The core-mantle boundary. S-waves cannot pass into the liquid outer core, and P-waves slow down and bend here."],
  ["outer", "Outer Core", "बाह्य क्रोड", "2,900 to about 5,150 km", "liquid", "Made mostly of nickel and iron (nife, निफ़े). Density is about 5 g/cm³ at the boundary and rises with depth."],
  ["lehmann", "Lehmann Discontinuity", "लेहमैन असांतत्य", "about 5,150 km", "boundary", "Separates the liquid outer core from the solid inner core."],
  ["inner", "Inner Core", "आंतरिक क्रोड", "about 5,150 to 6,371 km", "solid", "Solid nickel and iron under enormous pressure; density reaches about 13 g/cm³ at the centre."],
];

const ring = (id, r, fill, stroke = "none", w = 0) =>
  `<circle data-step="${id}" cx="${CX}" cy="${CY}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const boundary = (id, r, color) =>
  `<circle data-step="${id}" cx="${CX}" cy="${CY}" r="${r}" fill="none" stroke="${color}" stroke-width="3" stroke-dasharray="6 4"/>`;

// Point on a circle at angular distance deg from the epicentre (top of the globe), on the right (+1) or left (-1) side.
const pt = (r, deg, side) => {
  const a = (deg * Math.PI) / 180;
  return [CX + side * r * Math.sin(a), CY - r * Math.cos(a)];
};
const arc = (r, from, to, side) => {
  const [x1, y1] = pt(r, from, side), [x2, y2] = pt(r, to, side);
  return `M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 0 ${side > 0 ? 1 : 0} ${x2.toFixed(1)},${y2.toFixed(1)}`;
};

const labels = [
  ["crust", R.surface - 6, 50, 28],
  ["moho", R.moho, 96, 38],
  ["asthenosphere", (R.moho + R.astheno) / 2, 142, 48],
  ["repetti", R.repetti, 188, 58],
  ["mantle", 170, 240, 70],
  ["gutenberg", R.gutenberg, 292, 82],
  ["outer", 92, 344, 96],
  ["lehmann", R.lehmann, 396, 110],
  ["inner", 20, 448, 130],
]
  .map(([id, r, ty, deg]) => {
    const L = LAYERS.find((l) => l[0] === id);
    const [x, y] = pt(r, deg, 1);
    return `<g data-step="${id}"><line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="575" y2="${ty}" stroke="#7a8592" stroke-width="1"/>
<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="#26303b"/>
<text x="580" y="${ty - 2}" class="lbl">${esc(L[1])}</text><text x="580" y="${ty + 13}" class="sm">(${esc(L[2])}) · ${esc(L[3])}</text></g>`;
  })
  .join("\n");

const [ex, ey] = pt(R.surface, 0, 1);
const svg = `
${ring("crust", R.surface, "#7d9bc9")}
${ring("asthenosphere", R.moho, "#a9b98c")}
${ring("mantle", R.astheno, "#a77f5d")}
${ring("outer", R.gutenberg, "#d0704f")}
${ring("inner", R.lehmann, "#efc35a")}
${boundary("moho", R.moho, "#ffffff")}
${boundary("repetti", R.repetti, "#f2e4c8")}
${boundary("gutenberg", R.gutenberg, "#fbe3d4")}
${boundary("lehmann", R.lehmann, "#fff6dc")}
${labels}
<g data-step="pwave swave">
  <circle cx="${ex}" cy="${ey}" r="7" fill="#c2271f"/>
  <text x="${ex + 12}" y="${ey - 8}" class="lbl">Epicentre (अधिकेंद्र)</text>
</g>
<g data-step="pwave">
  <path d="${arc(R.surface + 10, 105, 145, 1)}" fill="none" stroke="#1f6fb2" stroke-width="9"/>
  <path d="${arc(R.surface + 10, 105, 145, -1)}" fill="none" stroke="#1f6fb2" stroke-width="9"/>
  <path class="flow" d="M${ex},${ey} Q${CX + 150},${CY - 20} ${pt(R.surface, 100, 1).map((v) => v.toFixed(1)).join(",")}" fill="none" stroke="#1f6fb2" stroke-width="2"/>
  <path class="flow" d="M${ex},${ey} L${pt(R.surface, 150, 1).map((v) => v.toFixed(1)).join(",")}" fill="none" stroke="#1f6fb2" stroke-width="2"/>
  <text x="590" y="500" class="lbl" style="fill:#1f6fb2">P-wave shadow zone: 105°-145°</text><text x="590" y="515" class="sm">(P-तरंग छाया क्षेत्र)</text>
</g>
<g data-step="swave">
  <path d="${arc(R.surface + 24, 105, 180, 1)}" fill="none" stroke="#8a2be2" stroke-width="7"/>
  <path d="${arc(R.surface + 24, 105, 180, -1)}" fill="none" stroke="#8a2be2" stroke-width="7"/>
  <text x="590" y="545" class="lbl" style="fill:#8a2be2">S-wave shadow zone: 105°-180°</text><text x="590" y="560" class="sm">(S-तरंग छाया क्षेत्र)</text>
</g>
<text x="${CX}" y="${CY + 4}" text-anchor="middle" class="sm">centre 6,371 km</text>
`;

const STEPS = [
  ...LAYERS.map(([id, en, hi, depth, state, note]) => ({
    id,
    label: bi(en, hi),
    note: `${depth} · ${state}. ${note}`,
  })),
  {
    id: "pwave",
    label: bi("P-wave shadow zone", "P-तरंग छाया क्षेत्र"),
    note: "Seismographs between 105°-145° from the epicentre record no direct P-waves: the waves bend (refract) as they enter the core and miss this belt.",
  },
  {
    id: "swave",
    label: bi("S-wave shadow zone", "S-तरंग छाया क्षेत्र"),
    note: "S-waves cannot travel through liquid, so beyond 105° from the epicentre (the whole 105°-180° belt) no S-waves arrive. This is how we know the outer core is liquid.",
  },
];

export default {
  id: "earth-interior",
  titleEn: "Earth's Interior",
  titleHi: "पृथ्वी की आंतरिक संरचना",
  chapter: "NCERT Class XI · Fundamentals of Physical Geography · Interior of the Earth",
  intro: "Crust, mantle and core are separated by the Mohorovičić, Repetti, Gutenberg and Lehmann discontinuities. Press Next to go from the surface to the centre, then see the seismic shadow zones.",
  viewBox: "0 0 840 590",
  svg,
  steps: STEPS,
  model: {
    radiusKm: 6371,
    discontinuities: [
      { name: "Mohorovičić", depthKm: 35 },
      { name: "Repetti", depthKm: 700 },
      { name: "Gutenberg", depthKm: 2900 },
      { name: "Lehmann", depthKm: 5150 },
    ],
    shadow: { p: [105, 145], s: [105, 180] },
  },
};
