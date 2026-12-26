// Hydrological Cycle (जल चक्र): an original side-view landscape with the seven flows of water.
import { bi, esc } from "../kit.mjs";

// Share of the Earth's water held in each reservoir, in per cent (NCERT Class XI, water chapter, table of reservoirs).
export const RESERVOIRS = [
  ["Oceans", "महासागर", 97.25],
  ["Ice caps and glaciers", "हिमटोप एवं हिमनद", 2.05],
  ["Groundwater", "भूजल", 0.68],
  ["Lakes", "झीलें", 0.01],
  ["Soil moisture", "मृदा नमी", 0.005],
  ["Atmosphere", "वायुमंडल", 0.001],
  ["Streams and rivers", "सरिताएँ एवं नदियाँ", 0.0001],
  ["Biosphere", "जैवमंडल", 0.00004],
];

const STEPS = [
  { id: "evaporation", label: bi("Evaporation", "वाष्पीकरण"), note: "The Sun heats the sea surface and water turns into water vapour that rises into the air. Most of the vapour in the air comes from the oceans." },
  { id: "transpiration", label: bi("Transpiration", "वाष्पोत्सर्जन"), note: "Plants draw water from the soil and give it off as vapour through their leaves. With evaporation from land this is called evapotranspiration (वाष्पन-वाष्पोत्सर्जन)." },
  { id: "condensation", label: bi("Condensation", "संघनन"), note: "Rising air cools as it expands. When it cools below the dew point the vapour condenses on tiny dust particles and forms clouds; winds carry the clouds over land." },
  { id: "precipitation", label: bi("Precipitation", "वर्षण"), note: "When cloud droplets grow heavy they fall as rain, snow or hail. Moist air forced up a mountain slope gives orographic rainfall (पर्वतीय वर्षा) on the windward side." },
  { id: "runoff", label: bi("Surface Runoff", "धरातलीय अपवाह"), note: "Water that does not soak in flows over the ground into streams and rivers, and the rivers carry it back to the sea." },
  { id: "infiltration", label: bi("Infiltration", "अंतःस्यंदन"), note: "Part of the rain soaks into the soil and moves down through pores and cracks until it reaches the zone where the rock is saturated." },
  { id: "groundwater", label: bi("Groundwater Flow", "भूजल प्रवाह"), note: "Groundwater moves slowly through the aquifer (जलभृत) and seeps into rivers and the sea, so the cycle closes." },
  { id: "closed", label: bi("A closed cycle", "बंद चक्र"), note: "The total water on Earth stays about the same; it only moves between the oceans, the air, the land and living things. Read the reservoir table to see where it is stored.", show: ["evaporation", "transpiration", "condensation", "precipitation", "runoff", "infiltration", "groundwater", "ocean"] },
];

const svg = `
<rect x="0" y="0" width="800" height="330" fill="#e9f2f8"/>
<circle cx="60" cy="56" r="30" fill="#f3c34b"/>
<text x="60" y="104" text-anchor="middle" class="sm">Sun (सूर्य)</text>
<g data-step="ocean">
  <path d="M0,330 L380,330 L380,520 L0,520 z" fill="#5f8fc2"/>
  <path d="M10,345 q15,-8 30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0" fill="none" stroke="#a9c8e6" stroke-width="2"/>
  <text x="190" y="420" text-anchor="middle" class="big" style="fill:#fff">Oceanic Reservoir</text>
  <text x="190" y="440" text-anchor="middle" class="lbl" style="fill:#eef5fb">(महासागरीय भंडार) · 97.25% of all water</text>
</g>
<path d="M380,330 L470,318 L560,240 L610,170 L650,210 L720,280 L800,300 L800,520 L380,520 z" fill="#9fb77a"/>
<path d="M590,196 L610,170 L632,192 L620,198 L606,190 z" fill="#f7f7f2"/>
<rect x="380" y="430" width="420" height="44" fill="#b6a07a" opacity=".55"/>
<text x="790" y="500" text-anchor="end" class="sm">Impermeable rock (अपारगम्य शैल)</text>
<g>
  <rect x="418" y="284" width="6" height="30" fill="#7b5a3a"/><circle cx="421" cy="276" r="16" fill="#4f8a47"/>
  <rect x="446" y="290" width="6" height="26" fill="#7b5a3a"/><circle cx="449" cy="282" r="13" fill="#5b9a52"/>
</g>
<g data-step="evaporation">
  <path class="flow" d="M110,325 C100,280 125,240 115,190" fill="none" stroke="#c2611f" stroke-width="3" marker-end="url(#ah)"/>
  <path class="flow" d="M170,325 C160,280 185,240 175,190" fill="none" stroke="#c2611f" stroke-width="3" marker-end="url(#ah)"/>
  <path class="flow" d="M230,325 C220,280 245,240 235,190" fill="none" stroke="#c2611f" stroke-width="3" marker-end="url(#ah)"/>
  <text x="250" y="270" class="lbl">Evaporation</text><text x="250" y="286" class="sm">(वाष्पीकरण)</text>
</g>
<g data-step="transpiration">
  <path class="flow" d="M435,262 C430,235 445,215 440,190" fill="none" stroke="#3f7d3a" stroke-width="3" marker-end="url(#ah)"/>
  <text x="455" y="225" class="lbl">Transpiration</text><text x="455" y="241" class="sm">(वाष्पोत्सर्जन)</text>
</g>
<g data-step="condensation">
  <g fill="#ffffff" stroke="#b8c4d0">
    <ellipse cx="190" cy="160" rx="70" ry="26"/><ellipse cx="155" cy="148" rx="34" ry="22"/><ellipse cx="225" cy="146" rx="38" ry="24"/>
  </g>
  <path class="flow" d="M265,140 C340,112 420,104 496,108" fill="none" stroke="#5d6875" stroke-width="3" marker-end="url(#ah)"/>
  <text x="290" y="62" class="lbl">Condensation (संघनन)</text>
  <text x="290" y="78" class="sm">clouds drift inland (बादल स्थल की ओर)</text>
</g>
<g data-step="precipitation condensation">
  <g fill="#f4f6f9" stroke="#9aa7b4">
    <ellipse cx="575" cy="112" rx="72" ry="26"/><ellipse cx="540" cy="100" rx="34" ry="22"/><ellipse cx="612" cy="98" rx="38" ry="24"/>
  </g>
</g>
<g data-step="precipitation" stroke="#2f6fb0" stroke-width="2">
  <line x1="530" y1="142" x2="522" y2="168"/><line x1="550" y1="142" x2="542" y2="172"/><line x1="570" y1="142" x2="562" y2="168"/>
  <line x1="590" y1="142" x2="582" y2="172"/><line x1="610" y1="142" x2="602" y2="168"/><line x1="540" y1="182" x2="532" y2="206"/>
  <line x1="565" y1="184" x2="557" y2="208"/>
  <text x="660" y="150" class="lbl" stroke="none">Precipitation</text><text x="660" y="166" class="sm" stroke="none">(वर्षण)</text>
</g>
<g data-step="runoff">
  <path d="M600,200 C580,250 540,270 520,300 C500,325 450,330 380,332" fill="none" stroke="#3d7cc0" stroke-width="5"/>
  <path class="flow" d="M590,215 C570,255 540,272 522,298 C505,320 460,328 392,331" fill="none" stroke="#c2611f" stroke-width="2.5" marker-end="url(#ah)"/>
  <text x="470" y="356" class="lbl">Surface Runoff</text><text x="470" y="372" class="sm">(धरातलीय अपवाह)</text>
</g>
<g data-step="infiltration">
  <path class="flow" d="M680,300 L680,420" fill="none" stroke="#7b5a3a" stroke-width="3" marker-end="url(#ah)"/>
  <path class="flow" d="M730,305 L730,420" fill="none" stroke="#7b5a3a" stroke-width="3" marker-end="url(#ah)"/>
  <text x="690" y="350" class="lbl">Infiltration</text><text x="690" y="366" class="sm">(अंतःस्यंदन)</text>
</g>
<g data-step="groundwater">
  <path class="flow" d="M780,452 L392,452" fill="none" stroke="#2f6fb0" stroke-width="3" marker-end="url(#ah)"/>
  <text x="430" y="445" class="lbl">Groundwater Flow (भूजल प्रवाह)</text><text x="430" y="469" class="sm">aquifer (जलभृत)</text>
</g>
`;

const rows = RESERVOIRS.map(
  ([en, hi, pc]) => `<tr><td>${esc(en)} (${esc(hi)})</td><td class="n">${pc}</td></tr>`
).join("");

export default {
  id: "hydrological-cycle",
  titleEn: "Hydrological Cycle",
  titleHi: "जल चक्र",
  chapter: "NCERT Class XI · Fundamentals of Physical Geography · Water",
  intro: "Water moves without end between the Oceanic Reservoir, the air and the land. Press Next to follow one drop round the cycle.",
  viewBox: "0 0 800 520",
  svg,
  steps: STEPS,
  model: { reservoirs: RESERVOIRS.map(([en, hi, pc]) => ({ en, hi, pc })) },
  panelHtml: `<strong>Where Earth's water is (पृथ्वी का जल कहाँ है)</strong><table><tr><th>Reservoir (भंडार)</th><th class="n">%</th></tr>${rows}</table>`,
};
