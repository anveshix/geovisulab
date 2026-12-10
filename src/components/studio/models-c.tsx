"use client";
import React, { useState } from "react";
import { Fact, Lang, Panel, Slider, t } from "./common";
import { Stat } from "./models-b";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_HI = ["जन", "फर", "मार्च", "अप्रै", "मई", "जून", "जुला", "अग", "सित", "अक्टू", "नव", "दिस"];
/** Approximate long-period monthly rainfall (mm), rounded; for teaching the SHAPE of each regime, not for data use. */
const CITIES: { n: [string, string]; mm: number[]; x: number; y: number }[] = [
  { n: ["Delhi", "दिल्ली"], mm: [20, 20, 15, 10, 20, 70, 210, 230, 120, 15, 5, 10], x: 175, y: 70 },
  { n: ["Kolkata", "कोलकाता"], mm: [12, 25, 30, 50, 130, 300, 330, 330, 290, 140, 20, 5], x: 255, y: 125 },
  { n: ["Mumbai", "मुंबई"], mm: [0, 0, 0, 0, 11, 520, 710, 440, 300, 90, 15, 3], x: 110, y: 160 },
  { n: ["Chennai", "चेन्नई"], mm: [25, 10, 10, 15, 50, 50, 90, 120, 120, 270, 350, 140], x: 190, y: 225 },
];
const itczLat = (m: number) => 5 + (m >= 2 && m <= 10 ? 20 * Math.sin(((m - 2) / 8) * Math.PI) : 0); // ~5°N in winter, ~25°N at the Jun–Jul peak
export function Monsoon({ lang }: { lang: Lang }) {
  const [m, setM] = useState(6);
  const season = m === 11 || m <= 1 ? 0 : m <= 4 ? 1 : m <= 8 ? 2 : 3;
  const names = [["Winter (NE monsoon, dry)", "शीत (NE, शुष्क)"], ["Hot weather", "ग्रीष्म"], ["SW monsoon", "द.प. मानसून"], ["Retreating monsoon", "लौटता मानसून"]];
  const lat = itczLat(m);
  const sw = season === 2, ne = season === 0 || season === 3;
  const msg = [
    ["NE winds blow from land to sea, mostly dry; western disturbances bring winter rain to the north-west. Tamil Nadu begins to catch NE monsoon rain in Oct–Dec.", "NE पवनें स्थल से सागर की ओर, प्रायः शुष्क; पश्चिमी विक्षोभ से उत्तर-पश्चिम में वर्षा। तमिलनाडु में अक्टू–दिस NE मानसून वर्षा।"],
    ["Land heats, low pressure builds over NW India, ITCZ creeps north. Loo and mango showers; Kalbaisakhi in Bengal.", "भूमि तपती है, उत्तर-पश्चिम पर निम्न दाब, ITCZ उत्तर खिसकता है। लू, आम्र वर्षा, बंगाल में काल बैसाखी।"],
    ["SE trades cross the equator, turn right and blow as SW monsoon. Burst at Kerala ~1 June; Arabian Sea branch hits the Western Ghats, Bay of Bengal branch rains on the north-east and Gangetic plain.", "दक्षिण-पूर्वी पवनें विषुवत पार कर दाएँ मुड़कर द.प. मानसून बनती हैं। केरल में ~1 जून आगमन; अरब सागर शाखा पश्चिमी घाट पर, बंगाल की खाड़ी शाखा पूर्वोत्तर व गंगा मैदान पर।"],
    ["ITCZ and the low shift south; rain withdraws from the north-west first (~Sept), clear skies, hot humid 'October heat'; cyclones in the Bay of Bengal feed Tamil Nadu coast.", "ITCZ व निम्न दाब दक्षिण खिसकते हैं; वर्षा पहले उत्तर-पश्चिम से हटती है (~सित), साफ़ आकाश, उमस; बंगाल की खाड़ी के चक्रवात तमिलनाडु तट पर वर्षा लाते हैं।"],
  ];
  const max = 720;
  return (
    <Panel>
      <div className="grid grid-cols-5 gap-3">
        <svg viewBox="0 0 340 280" className="col-span-3 rounded-xl bg-slate-900" role="img" aria-label="India monsoon winds">
          <path d="M150 20 L235 45 L275 95 L255 135 L215 200 L190 255 L165 235 L120 175 L80 130 L95 80 L120 45 Z" fill="#14532d" stroke="#4ade80" strokeWidth="2" opacity=".75" />
          <line x1="40" x2="320" y1={250 - lat * 7} y2={250 - lat * 7} stroke="#fb923c" strokeDasharray="6 4" strokeWidth="2" />
          <text x="44" y={244 - lat * 7} fill="#fdba74" fontSize="11">ITCZ ≈ {lat.toFixed(0)}°N</text>
          {sw && (<g stroke="#38bdf8" strokeWidth="4" fill="none"><path d="M30 215 Q70 175 110 150" /><path d="M300 215 Q270 170 240 120" /></g>)}
          {ne && (<g stroke="#fde047" strokeWidth="4" fill="none"><path d={`M240 50 L200 ${season === 0 ? 100 : 130}`} /><path d="M150 50 L130 100" /></g>)}
          {CITIES.map((c) => (<g key={c.n[0]}><circle cx={c.x} cy={c.y} r="5" fill="#fff" /><text x={c.x + 8} y={c.y + 4} fill="#e2e8f0" fontSize="11">{c.n[lang === "hi" ? 1 : 0]}</text></g>))}
        </svg>
        <div className="col-span-2 space-y-2">
          {CITIES.map((c) => (
            <div key={c.n[0]}>
              <div className="flex justify-between text-xs text-slate-300"><span>{c.n[lang === "hi" ? 1 : 0]}</span><span className="font-mono text-sky-300">{c.mm[m]} mm</span></div>
              <div className="h-3 bg-slate-800 rounded"><div className="h-3 rounded bg-sky-400" style={{ width: `${(c.mm[m] / max) * 100}%` }} /></div>
            </div>
          ))}
          <p className="text-[11px] text-slate-500">{t(lang, "Approximate long-term monthly rainfall, rounded.", "लगभग दीर्घकालिक मासिक वर्षा, पूर्णांकित।")}</p>
        </div>
      </div>
      <Slider label={t(lang, "Month", "माह")} value={m} min={0} max={11} onChange={setM} />
      <div className="grid grid-cols-2 gap-2"><Stat l={t(lang, "Month", "माह")} v={lang === "hi" ? MONTHS_HI[m] : MONTHS[m]} /><Stat l={t(lang, "Season", "ऋतु")} v={names[season][lang === "hi" ? 1 : 0]} /></div>
      <Fact>{msg[season][lang === "hi" ? 1 : 0]}</Fact>
    </Panel>
  );
}
