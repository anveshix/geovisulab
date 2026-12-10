"use client";
import React, { useState } from "react";
import { Chips, Fact, Lang, Panel, Slider, t } from "./common";

/* ---------- Plate boundaries ---------- */
type PB = "divergent" | "convergent-oc" | "convergent-cc" | "transform";
export function PlateBoundaries({ lang }: { lang: Lang }) {
  const [k, setK] = useState<PB>("divergent");
  const [p, setP] = useState(40);
  const gap = k === "divergent" ? p * 0.8 : 0;
  const shift = k === "transform" ? p * 0.5 : 0;
  const info: Record<PB, [string, string]> = {
    divergent: ["Plates move APART. Magma rises → new crust (mid-ocean ridge, rift valley). Ex: Mid-Atlantic Ridge, East African Rift.", "प्लेटें दूर जाती हैं। मैग्मा ऊपर आकर नया भूपर्पटी बनाता है (मध्य-महासागरीय कटक, दरार घाटी)। उदा: मध्य-अटलांटिक कटक, पूर्वी अफ्रीकी दरार।"],
    "convergent-oc": ["Oceanic plate (denser) SUBDUCTS under continental → trench + volcanic arc + earthquakes. Ex: Andes, Japan.", "सघन महासागरीय प्लेट महाद्वीपीय के नीचे धँसती है → खाई + ज्वालामुखी चाप + भूकंप। उदा: एंडीज़, जापान।"],
    "convergent-cc": ["Two continental plates COLLIDE; neither sinks → fold mountains. Ex: Himalaya (India–Eurasia).", "दो महाद्वीपीय प्लेटें टकराती हैं; कोई नहीं धँसती → वलित पर्वत। उदा: हिमालय (भारत–यूरेशिया)।"],
    transform: ["Plates SLIDE past each other; crust neither created nor destroyed. Strong earthquakes. Ex: San Andreas Fault.", "प्लेटें एक-दूसरे के बगल से फिसलती हैं; भूपर्पटी न बनती, न नष्ट। तेज़ भूकंप। उदा: सैन एंड्रियास।"],
  };
  const cc = k === "convergent-cc";
  return (
    <Panel>
      <Chips<PB> value={k} onChange={setK} options={[
        { id: "divergent", label: t(lang, "Divergent", "अपसारी") },
        { id: "convergent-oc", label: t(lang, "Ocean–Continent", "महासागर–महाद्वीप") },
        { id: "convergent-cc", label: t(lang, "Continent–Continent", "महाद्वीप–महाद्वीप") },
        { id: "transform", label: t(lang, "Transform", "रूपांतरण") },
      ]} />
      <svg viewBox="0 0 600 240" className="w-full rounded-xl bg-slate-900" role="img" aria-label="plate boundary cross-section">
        <rect x="0" y="130" width="600" height="110" fill="#b45309" opacity=".55" />
        <text x="10" y="228" fill="#fde68a" fontSize="13">{t(lang, "Mantle (asthenosphere)", "मैंटल (दुर्बलता मंडल)")}</text>
        {k === "divergent" && (<>
          <polygon points={`0,110 ${300 - gap},110 ${300 - gap},135 0,135`} fill="#64748b" />
          <polygon points={`${300 + gap},110 600,110 600,135 ${300 + gap},135`} fill="#64748b" />
          <rect x={300 - gap} y="110" width={gap * 2} height="130" fill="#f97316" opacity=".85" />
          <path d={`M${300 - gap},108 L300,70 L${300 + gap},108`} fill="#ea580c" />
          <path d="M240 100 L200 100 M360 100 L400 100" stroke="#fff" strokeWidth="3" markerEnd="url(#a)" />
        </>)}
        {k === "convergent-oc" && (<>
          <polygon points={`0,120 ${300 - p * 0.3},120 ${300 - p * 0.3},140 0,140`} fill="#3b82f6" />
          <polygon points={`${300 - p * 0.3},120 ${380},215 ${380},240 ${300 - p * 0.3},140`} fill="#3b82f6" />
          <polygon points="300,90 600,90 600,130 300,130" fill="#64748b" />
          <polygon points="470,90 505,40 540,90" fill="#dc2626" />
          <text x="150" y="108" fill="#bfdbfe" fontSize="13">{t(lang, "Ocean + trench", "महासागर + खाई")}</text>
        </>)}
        {cc && (<>
          <polygon points={`0,100 ${300 - p * 0.3},100 ${300 - p * 0.3},135 0,135`} fill="#64748b" />
          <polygon points={`${300 + p * 0.3},100 600,100 600,135 ${300 + p * 0.3},135`} fill="#78716c" />
          <polygon points={`${300 - p * 0.9},100 300,${100 - p * 1.0} ${300 + p * 0.9},100`} fill="#a8a29e" />
        </>)}
        {k === "transform" && (<>
          <rect x="40" y="90" width="240" height="40" fill="#64748b" transform={`translate(0 ${-shift})`} />
          <rect x="320" y="90" width="240" height="40" fill="#78716c" transform={`translate(0 ${shift})`} />
          <line x1="300" y1="60" x2="300" y2="150" stroke="#f43f5e" strokeDasharray="6 4" strokeWidth="3" />
          <text x="306" y="60" fill="#fda4af" fontSize="13">{t(lang, "Fault", "भ्रंश")}</text>
        </>)}
        <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#fff" /></marker></defs>
      </svg>
      <Slider label={t(lang, "Plate movement", "प्लेट गति")} value={p} min={0} max={100} onChange={setP} />
      <Fact>{info[k][lang === "hi" ? 1 : 0]}</Fact>
    </Panel>
  );
}

/* ---------- River stages ---------- */
export function RiverStages({ lang }: { lang: Lang }) {
  const [x, setX] = useState(15);
  const stage = x < 33 ? 0 : x < 66 ? 1 : 2;
  const names = [["Youth / Upper course", "युवावस्था / ऊपरी मार्ग"], ["Mature / Middle course", "प्रौढ़ावस्था / मध्य मार्ग"], ["Old / Lower course", "वृद्धावस्था / निचला मार्ग"]];
  const facts = [
    ["Steep slope, high velocity, vertical erosion → V-shaped valley, waterfalls, rapids, gorges, potholes.", "तीव्र ढाल, वेग अधिक, ऊर्ध्वाधर अपरदन → V-आकार घाटी, जलप्रपात, गॉर्ज, गर्तिका।"],
    ["Gentler slope; lateral erosion + deposition → meanders, tributaries join, wider valley, bluffs.", "ढाल मंद; पार्श्व अपरदन + निक्षेपण → विसर्प, चौड़ी घाटी, सहायक नदियाँ।"],
    ["Almost flat; deposition dominates → floodplain, levees, oxbow lakes, delta.", "लगभग समतल; निक्षेपण प्रधान → बाढ़ मैदान, प्राकृतिक तटबंध, गोखुर झील, डेल्टा।"],
  ];
  const meander = [0, 14, 34][stage];
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) { const px = 20 + i * 9.3; pts.push(`${px},${150 + Math.sin(i / 3) * meander}`); }
  return (
    <Panel>
      <svg viewBox="0 0 600 280" className="w-full rounded-xl bg-slate-900" role="img" aria-label="river profile and plan">
        <path d="M20 40 Q200 70 330 130 T580 215" stroke="#94a3b8" strokeWidth="6" fill="none" />
        <circle cx={20 + (x / 100) * 560} cy={40 + (x / 100) * 170} r="9" fill="#22d3ee" />
        <text x="12" y="22" fill="#cbd5e1" fontSize="12">{t(lang, "Long profile (concave)", "दीर्घ परिच्छेदिका (अवतल)")}</text>
        <rect x="0" y="225" width="600" height="55" fill="#0f172a" />
        {stage === 0 && <path d="M20 270 L300 232 L580 270 Z" fill="#475569" />}
        {stage === 1 && <polyline points={pts.join(" ")} transform="translate(0 85)" stroke="#38bdf8" strokeWidth="5" fill="none" />}
        {stage === 2 && <><polyline points={pts.join(" ")} transform="translate(0 85)" stroke="#38bdf8" strokeWidth="5" fill="none" /><ellipse cx="420" cy="258" rx="40" ry="9" fill="#38bdf8" opacity=".6" /><text x="380" y="276" fill="#7dd3fc" fontSize="11">{t(lang, "oxbow lake", "गोखुर झील")}</text></>}
      </svg>
      <Slider label={t(lang, "Source → Mouth", "उद्गम → मुहाना")} value={x} min={0} max={100} onChange={setX} unit="%" />
      <Fact><b>{names[stage][lang === "hi" ? 1 : 0]}.</b> {facts[stage][lang === "hi" ? 1 : 0]}</Fact>
    </Panel>
  );
}

/* ---------- Atmosphere layers ---------- */
const LAYERS = [
  { n: ["Troposphere", "क्षोभमंडल"], h: [0, 12], c: "#38bdf8", f: ["Weather, clouds, 75% mass; temp falls 6.5°C/km (lapse rate). Height ~18 km equator, ~8 km poles.", "मौसम, बादल, 75% द्रव्यमान; तापमान 6.5°C/किमी घटता है। ऊँचाई विषुवत पर ~18, ध्रुव पर ~8 किमी।"] },
  { n: ["Stratosphere", "समतापमंडल"], h: [12, 50], c: "#a78bfa", f: ["Ozone layer absorbs UV → temp rises with height. Ideal for jets (no weather).", "ओज़ोन परत UV सोखती है → ऊँचाई के साथ तापमान बढ़ता है। जेट विमानों के लिए आदर्श।"] },
  { n: ["Mesosphere", "मध्यमंडल"], h: [50, 80], c: "#f472b6", f: ["Coldest (~−90°C); meteors burn up here.", "सबसे ठंडा (~−90°C); उल्काएँ यहीं जलती हैं।"] },
  { n: ["Thermosphere", "तापमंडल"], h: [80, 400], c: "#fb923c", f: ["Very hot (up to 1000°C+); contains ionosphere → radio waves reflect; aurora.", "अत्यंत गर्म; आयनमंडल → रेडियो तरंगें परावर्तित; ध्रुवीय ज्योति।"] },
  { n: ["Exosphere", "बाह्यमंडल"], h: [400, 1000], c: "#94a3b8", f: ["Thin outermost layer fading to space; light gases (H, He) escape.", "सबसे बाहरी पतली परत; हल्की गैसें (H, He) अंतरिक्ष में निकलती हैं।"] },
];
export function AtmosphereLayers({ lang }: { lang: Lang }) {
  const [i, setI] = useState(0);
  const tops = [0, 90, 150, 200, 240, 270];
  return (
    <Panel>
      <div className="flex gap-4">
        <svg viewBox="0 0 220 290" className="w-56 shrink-0 rounded-xl bg-slate-900" role="img" aria-label="atmosphere layers">
          {LAYERS.map((l, k) => (
            <g key={k} onClick={() => setI(k)} style={{ cursor: "pointer" }}>
              <rect x="10" y={270 - tops[k + 1]} width="200" height={tops[k + 1] - tops[k]} fill={l.c} opacity={i === k ? 1 : 0.4} stroke={i === k ? "#fff" : "none"} strokeWidth="3" />
              <text x="18" y={270 - tops[k] - 6} fontSize="11" fill="#0f172a" fontWeight="700">{l.n[lang === "hi" ? 1 : 0]}</text>
            </g>
          ))}
        </svg>
        <div className="flex-1 space-y-3">
          <Chips<string> value={String(i)} onChange={(v) => setI(Number(v))} options={LAYERS.map((l, k) => ({ id: String(k), label: l.n[lang === "hi" ? 1 : 0] }))} />
          <Fact><b>{LAYERS[i].h[0]}–{LAYERS[i].h[1]} km.</b> {LAYERS[i].f[lang === "hi" ? 1 : 0]}</Fact>
        </div>
      </div>
    </Panel>
  );
}
