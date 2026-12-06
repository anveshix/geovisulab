"use client";
import React, { useState } from "react";
import { Chips, Fact, Lang, Panel, Slider, t } from "./common";

/* ---------- Three-cell circulation, Coriolis, month shift ---------- */
export function ThreeCell({ lang }: { lang: Lang }) {
  const [shift, setShift] = useState(0); // -1 Jan … +1 Jul (ITCZ shift ~ ±10°)
  const [lat, setLat] = useState(30);
  const [hemi, setHemi] = useState<"N" | "S">("N");
  const itcz = shift * 10;
  // Belt latitudes (degrees); y mapping: lat 90 → top
  const y = (l: number) => 140 - l * 1.4;
  const belts = [
    [0 + itcz, t(lang, "Equatorial LOW (Doldrums)", "विषुवतीय निम्न (डोलड्रम)"), "#f87171"],
    [30 + itcz / 2, t(lang, "Subtropical HIGH", "उपोष्ण उच्च"), "#60a5fa"],
    [60 + itcz / 3, t(lang, "Subpolar LOW", "उपध्रुवीय निम्न"), "#f87171"],
    [90, t(lang, "Polar HIGH", "ध्रुवीय उच्च"), "#60a5fa"],
  ] as [number, string, string][];
  const dir = (hemi === "N" ? 1 : -1);
  const wind = lat < 30 ? t(lang, "Trade winds (NE in N. hemisphere / SE in S.)", "व्यापारिक पवनें (उ.गोलार्ध में NE / द.में SE)") : lat < 60 ? t(lang, "Westerlies (SW in N. / NW in S.)", "पछुआ पवनें (उ.में SW / द.में NW)") : t(lang, "Polar easterlies", "ध्रुवीय पूर्वी पवनें");
  const deflect = hemi === "N" ? t(lang, "RIGHT", "दाएँ") : t(lang, "LEFT", "बाएँ");
  const coriolis = (Math.sin((lat * Math.PI) / 180)).toFixed(2);
  return (
    <Panel>
      <Chips<"N" | "S"> value={hemi} onChange={setHemi} options={[{ id: "N", label: t(lang, "Northern hemisphere", "उत्तरी गोलार्ध") }, { id: "S", label: t(lang, "Southern hemisphere", "दक्षिणी गोलार्ध") }]} />
      <svg viewBox="0 0 520 290" className="w-full rounded-xl bg-slate-900" role="img" aria-label="pressure belts and winds">
        <g transform="translate(0 0)">
          {belts.map(([l, name, c], k) => (
            <g key={k}>
              <line x1="40" x2="500" y1={y(l * dir) + (hemi === "N" ? 0 : 0) + 140 - 140} y2={y(l * dir)} stroke={c} strokeWidth="4" strokeDasharray="8 5" />
              <text x="46" y={y(l * dir) - 6} fill={c} fontSize="12">{name}</text>
            </g>
          ))}
          <line x1="40" x2="500" y1={y(0) + 0} y2={y(0)} stroke="#fff" opacity=".2" />
          <circle cx="440" cy={y(lat * dir)} r="9" fill="#22d3ee" />
          <path d={`M440 ${y(lat * dir)} l${lat < 30 || lat >= 60 ? -50 : 50} 0`} stroke="#22d3ee" strokeWidth="3" />
          <path d={`M440 ${y(lat * dir)} l${lat < 30 || lat >= 60 ? -50 : 50} ${hemi === "N" ? 18 : -18}`} stroke="#fde047" strokeWidth="3" strokeDasharray="4 3" />
        </g>
      </svg>
      <Slider label={t(lang, "Sun's season (Jan ↔ Jul)", "सूर्य की स्थिति (जन ↔ जुल)")} value={shift} min={-1} max={1} step={0.1} onChange={setShift} />
      <Slider label={t(lang, "Latitude", "अक्षांश")} value={lat} min={0} max={90} onChange={setLat} unit="°" />
      <Fact>{wind}. {t(lang, `Coriolis force deflects winds to the ${deflect}; strength ∝ sin φ = ${coriolis} (zero at equator, maximum at poles). Belts shift ~${Math.abs(itcz).toFixed(0)}° ${itcz >= 0 ? "north" : "south"} with the sun → seasonal reversal (monsoon).`, `कोरिओलिस बल पवन को ${deflect} मोड़ता है; प्रबलता ∝ sin φ = ${coriolis} (विषुवत पर शून्य, ध्रुव पर अधिकतम)। पेटियाँ सूर्य के साथ ~${Math.abs(itcz).toFixed(0)}° खिसकती हैं → मौसमी उलटाव (मानसून)।`)}</Fact>
    </Panel>
  );
}

/* ---------- Dew point & cloud base ---------- */
const svp = (T: number) => 6.112 * Math.exp((17.62 * T) / (243.12 + T)); // Magnus, hPa
export function DewPoint({ lang }: { lang: Lang }) {
  const [T, setT] = useState(30);
  const [rh, setRh] = useState(50);
  const g = Math.log(rh / 100) + (17.62 * T) / (243.12 + T);
  const Td = (243.12 * g) / (17.62 - g);
  const base = Math.max(0, 125 * (T - Td));
  const saturated = rh >= 99.5;
  const absH = (216.7 * (rh / 100) * svp(T)) / (273.15 + T);
  return (
    <Panel>
      <Slider label={t(lang, "Air temperature", "वायु तापमान")} value={T} min={0} max={45} onChange={setT} unit="°C" />
      <Slider label={t(lang, "Relative humidity", "सापेक्ष आर्द्रता")} value={rh} min={5} max={100} onChange={setRh} unit="%" />
      <div className="grid grid-cols-3 gap-2 text-center">
        <Stat l={t(lang, "Dew point", "ओसांक")} v={`${Td.toFixed(1)}°C`} />
        <Stat l={t(lang, "Absolute humidity", "निरपेक्ष आर्द्रता")} v={`${absH.toFixed(1)} g/m³`} />
        <Stat l={t(lang, "Cloud base ≈", "बादल आधार ≈")} v={`${base.toFixed(0)} m`} />
      </div>
      <svg viewBox="0 0 520 150" className="w-full rounded-xl bg-slate-900" role="img" aria-label="cloud base height">
        <rect y="130" width="520" height="20" fill="#166534" />
        <ellipse cx="260" cy={Math.max(18, 128 - base / 14)} rx="90" ry="20" fill={saturated ? "#e2e8f0" : "#e2e8f0"} opacity={saturated ? 1 : 0.85} />
        <line x1="260" x2="260" y1={Math.max(18, 128 - base / 14) + 20} y2="130" stroke="#38bdf8" strokeDasharray="4 4" />
        <text x="270" y="100" fill="#7dd3fc" fontSize="12">{base.toFixed(0)} m</text>
      </svg>
      <Fact>{saturated ? t(lang, "RH = 100%: air is saturated → dew/fog forms at the surface.", "RH = 100%: वायु संतृप्त → धरातल पर ओस/कोहरा।") : t(lang, `Cool this air to ${Td.toFixed(1)}°C and it saturates. Rising air cools ~10°C/km (dry adiabatic), so cloud forms ≈125 × (T − Td) = ${base.toFixed(0)} m up.`, `इस वायु को ${Td.toFixed(1)}°C तक ठंडा करें तो संतृप्त होगी। उठती वायु ~10°C/किमी ठंडी होती है, अतः बादल ≈125 × (T − Td) = ${base.toFixed(0)} मी पर।`)}</Fact>
    </Panel>
  );
}
function Stat({ l, v }: { l: string; v: string }) {
  return <div className="rounded-xl bg-slate-900 border border-slate-700 p-2"><div className="text-xs text-slate-400">{l}</div><div className="text-lg font-bold text-emerald-300">{v}</div></div>;
}
export { Stat };

/* ---------- Tides ---------- */
export function Tides({ lang }: { lang: Lang }) {
  const [ang, setAng] = useState(0); // moon angle from sun-earth line, 0..360
  const r = (a: number) => (a * Math.PI) / 180;
  const align = Math.abs(Math.cos(r(ang))); // 1 = aligned (new/full), 0 = right angle
  const phase = ang % 180 < 20 || ang % 180 > 160 ? "spring" : Math.abs((ang % 180) - 90) < 20 ? "neap" : "mid";
  const mx = 260 + 150 * Math.cos(r(ang)), my = 130 - 110 * Math.sin(r(ang));
  const bulge = 18 + 22 * align;
  const moonName = ang < 20 || ang > 340 ? t(lang, "New moon", "अमावस्या") : Math.abs(ang - 180) < 20 ? t(lang, "Full moon", "पूर्णिमा") : Math.abs(ang - 90) < 20 ? t(lang, "First quarter", "शुक्ल अष्टमी") : Math.abs(ang - 270) < 20 ? t(lang, "Last quarter", "कृष्ण अष्टमी") : "";
  return (
    <Panel>
      <svg viewBox="0 0 520 260" className="w-full rounded-xl bg-slate-900" role="img" aria-label="sun earth moon alignment">
        <circle cx="30" cy="130" r="22" fill="#facc15" /><text x="10" y="170" fill="#fde68a" fontSize="12">{t(lang, "Sun →", "सूर्य →")}</text>
        <ellipse cx="260" cy="130" rx={52 + bulge * Math.abs(Math.cos(r(ang)))} ry={52 + bulge * Math.abs(Math.sin(r(ang))) * 0.5} fill="#1d4ed8" opacity=".55" />
        <circle cx="260" cy="130" r="38" fill="#16a34a" />
        <circle cx={mx} cy={my} r="12" fill="#e5e7eb" />
        <text x={mx + 16} y={my + 4} fill="#e5e7eb" fontSize="12">{moonName}</text>
      </svg>
      <Slider label={t(lang, "Moon position", "चंद्र स्थिति")} value={ang} min={0} max={360} onChange={setAng} unit="°" />
      <Fact>
        {phase === "spring" && t(lang, "SPRING tide: Sun, Earth, Moon in a straight line (new/full moon) → combined pull → highest high tides & lowest low tides; range is largest.", "वृहत् ज्वार: सूर्य-पृथ्वी-चंद्रमा एक सीध में (अमावस्या/पूर्णिमा) → संयुक्त खिंचाव → सर्वाधिक ऊँचा ज्वार, परास सबसे अधिक।")}
        {phase === "neap" && t(lang, "NEAP tide: Sun and Moon at right angles (quarter moons) → pulls partly cancel → low high tides, small range.", "लघु ज्वार: सूर्य व चंद्रमा समकोण पर (अष्टमी) → खिंचाव आंशिक कटता है → कम ऊँचा ज्वार, छोटा परास।")}
        {phase === "mid" && t(lang, "Drag toward 0°/180° for spring tide or 90°/270° for neap tide. Spring/neap alternate every ~7 days; two high tides a day (~12 h 26 min apart).", "वृहत् ज्वार के लिए 0°/180° या लघु के लिए 90°/270° पर ले जाएँ। लगभग 7 दिन में बदलते हैं; दिन में दो ज्वार (~12 घं 26 मि अंतर)।")}
      </Fact>
    </Panel>
  );
}
