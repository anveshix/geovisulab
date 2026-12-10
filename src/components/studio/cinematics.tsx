"use client";
import React from "react";
import type { Lang } from "./common";
import { Beat, CinematicShell, lerp, seg, useClock } from "./cinematic";

/* ============ 1. Sea-floor spreading: ridge, magma, symmetric magnetic stripes, ageing crust ============ */
const SFS_BEATS: Beat[] = [
  { at: 0, en: "Deep below a mid-ocean ridge, hot mantle rock rises because it is lighter than its surroundings.", hi: "मध्य-महासागरीय कटक के नीचे गर्म मैंटल चट्टान ऊपर उठती है क्योंकि वह आसपास से हल्की है।" },
  { at: 4, en: "It melts, reaches the surface and cools into NEW oceanic crust. The plates are pushed apart.", hi: "वह पिघलकर सतह पर आती है और ठंडी होकर नई महासागरीय भूपर्पटी बनती है। प्लेटें दूर धकेली जाती हैं।" },
  { at: 9, en: "Each time Earth's magnetic field flips, the cooling rock records it. Stripes appear, matching on BOTH sides of the ridge.", hi: "जब भी पृथ्वी का चुंबकीय क्षेत्र पलटता है, ठंडी होती चट्टान उसे दर्ज कर लेती है। कटक के दोनों ओर समान पट्टियाँ बनती हैं।" },
  { at: 15, en: "Crust far from the ridge is older and colder. The ocean floor is nowhere older than about 200 million years.", hi: "कटक से दूर की पर्पटी पुरानी और ठंडी होती है। सागर-तल कहीं भी लगभग 20 करोड़ वर्ष से पुराना नहीं।" },
];
export function SeaFloorSpreading({ lang }: { lang: Lang }) {
  const D = 20, c = useClock(D, true);
  const spread = c.time * 14; // px of half-width produced
  const stripes: { x: number; w: number; pol: boolean }[] = [];
  const W = 14 * 3.2; // stripe width in px
  for (let i = 0; i * W < spread + W; i++) stripes.push({ x: i * W, w: Math.min(W, spread - i * W), pol: i % 2 === 0 });
  const showStripes = c.time > 6;
  return (
    <CinematicShell lang={lang} clock={c} duration={D} beats={SFS_BEATS} label="Sea-floor spreading animation">
      <svg viewBox="0 0 640 300" className="w-full">
        <defs><linearGradient id="mt" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#7f1d1d" /><stop offset="1" stopColor="#f97316" /></linearGradient></defs>
        <rect width="640" height="300" fill="#0c4a6e" />
        <rect y="150" width="640" height="150" fill="url(#mt)" opacity=".85" />
        {/* convection arrows */}
        {[0, 1, 2].map((k) => { const ph = (c.time * 0.5 + k / 3) % 1; return <circle key={k} cx={320 + Math.sin(ph * 3) * 6} cy={290 - ph * 140} r={5 - ph * 2} fill="#fde68a" opacity={1 - ph * 0.6} />; })}
        {[-1, 1].map((s) => (
          <g key={s}>
            <path d={`M${320} 150 L${320 + s * 300} 150 L${320 + s * 300} 168 L${320} 168 Z`} fill="#334155" opacity=".0" />
            {stripes.map((st, i) => (
              <rect key={i} x={s > 0 ? 320 + st.x : 320 - st.x - st.w} y="140" width={Math.max(0, Math.min(st.w, 300 - st.x))} height="22" fill={showStripes ? (st.pol ? "#1e293b" : "#cbd5e1") : "#475569"} opacity={lerp(1, 0.55, (st.x / 300))} />
            ))}
          </g>
        ))}
        <polygon points="305,140 320,112 335,140" fill="#ea580c" opacity={seg(c.time, 3, 5)} />
        <text x="14" y="26" fill="#e0f2fe" fontSize="14">{lang === "hi" ? "पुरानी ← → पुरानी" : "older ← ridge → older"}</text>
        <text x="14" y="285" fill="#fde68a" fontSize="13">{lang === "hi" ? "गर्म मैंटल ऊपर उठता है" : "hot mantle rising"}</text>
        {showStripes && <g fontSize="12" fill="#e2e8f0"><text x="40" y="132">{lang === "hi" ? "सामान्य ध्रुवता (काला)" : "normal polarity (dark)"}</text><text x="440" y="132">{lang === "hi" ? "उलटी ध्रुवता (सफ़ेद)" : "reversed polarity (light)"}</text></g>}
      </svg>
    </CinematicShell>
  );
}

/* ============ 2. India's journey and the rise of the Himalaya ============ */
const HIM_BEATS: Beat[] = [
  { at: 0, en: "About 140 million years ago India was far south, next to Antarctica, part of the supercontinent Gondwana.", hi: "लगभग 14 करोड़ वर्ष पहले भारत बहुत दक्षिण में, अंटार्कटिका के पास, गोंडवाना महाद्वीप का भाग था।" },
  { at: 5, en: "India broke away and raced north — about 15 cm a year, fast for a plate. The Tethys Sea in between began to close.", hi: "भारत अलग होकर उत्तर की ओर दौड़ा — लगभग 15 सेमी प्रति वर्ष। बीच का टेथिस सागर सिकुड़ने लगा।" },
  { at: 10, en: "Around 60 million years ago it crossed the Réunion hotspot: huge lava floods built the Deccan Traps.", hi: "लगभग 6 करोड़ वर्ष पहले यह रीयूनियन हॉटस्पॉट से गुज़रा: लावा के विशाल प्रवाह ने दक्कन ट्रैप बनाया।" },
  { at: 14, en: "About 50 million years ago India hit Eurasia. Neither continent sinks easily, so the sediments of Tethys were squeezed and folded upward.", hi: "लगभग 5 करोड़ वर्ष पहले भारत यूरेशिया से टकराया। कोई महाद्वीप आसानी से नहीं धँसता, अतः टेथिस के अवसाद दबकर ऊपर मुड़ गए।" },
  { at: 19, en: "The Himalaya still rises a few mm every year — which is why the region has earthquakes.", hi: "हिमालय आज भी हर वर्ष कुछ मिमी ऊपर उठ रहा है — इसीलिए यहाँ भूकंप आते हैं।" },
];
export function IndiaCollision({ lang }: { lang: Lang }) {
  const D = 24, c = useClock(D, false);
  const move = seg(c.time, 2, 14); // 0..1 travel
  const collide = seg(c.time, 14, 22);
  const ix = lerp(70, 300, move);
  const mh = collide * 70;
  const mya = Math.round(lerp(140, 0, seg(c.time, 0, 22)));
  return (
    <CinematicShell lang={lang} clock={c} duration={D} beats={HIM_BEATS} label="India plate collision animation">
      <svg viewBox="0 0 640 300" className="w-full">
        <rect width="640" height="300" fill="#082f49" />
        {/* Eurasia */}
        <rect x="360" y="90" width="280" height="60" fill="#a8a29e" />
        <text x="480" y="125" fill="#1c1917" fontSize="14" fontWeight="700">{lang === "hi" ? "यूरेशिया" : "Eurasia"}</text>
        {/* Tethys sediments squeeze */}
        <polygon points={`${ix + 130},150 ${360},150 ${360 - mh * 0.0},${150 - mh * 0.4} ${(ix + 130 + 360) / 2},${150 - mh}`} fill="#d6d3d1" opacity={collide} />
        {/* India */}
        <g transform={`translate(${ix} ${lerp(235, 155, move)})`}>
          <polygon points="0,-40 130,-24 150,26 20,40" fill="#16a34a" /><text x="30" y="6" fill="#052e16" fontSize="14" fontWeight="700">{lang === "hi" ? "भारतीय प्लेट" : "India"}</text>
        </g>
        {/* Antarctica fading */}
        <rect x="0" y="250" width="200" height="50" fill="#e2e8f0" opacity=".85" /><text x="10" y="285" fill="#334155" fontSize="12">{lang === "hi" ? "अंटार्कटिका" : "Antarctica"}</text>
        {/* Deccan lava */}
        {c.time > 10 && c.time < 15 && <g>{[0, 1, 2, 3].map((k) => <circle key={k} cx={ix + 40 + k * 22} cy={150 - ((c.time * 30 + k * 12) % 40)} r="4" fill="#fb923c" />)}</g>}
        {/* peaks */}
        {collide > 0.2 && <g fill="#f8fafc"><polygon points={`330,${150 - mh} 345,${150 - mh - 24} 360,${150 - mh}`} /><polygon points={`345,${150 - mh * 0.8} 365,${150 - mh * 0.8 - 20} 385,${150 - mh * 0.8}`} /></g>}
        <text x="14" y="26" fill="#e0f2fe" fontSize="18" fontWeight="700">{mya} {lang === "hi" ? "करोड़ वर्ष पूर्व" : "Mya"}</text>
      </svg>
    </CinematicShell>
  );
}

/* ============ 3. Monsoon onset: heating → low pressure → ITCZ → SW winds → rain → retreat ============ */
const MON_BEATS: Beat[] = [
  { at: 0, en: "March–April: the Sun moves north. The Indian land heats far faster than the Indian Ocean.", hi: "मार्च–अप्रैल: सूर्य उत्तर की ओर बढ़ता है। भारतीय भूमि हिंद महासागर से कहीं तेज़ गर्म होती है।" },
  { at: 5, en: "Hot air rises over north-west India, so a deep LOW pressure forms. The ITCZ is pulled north to about 25°N.", hi: "उत्तर-पश्चिम भारत पर गर्म हवा उठती है, अतः गहरा निम्न दाब बनता है। ITCZ खिंचकर लगभग 25°उ तक आ जाता है।" },
  { at: 10, en: "Moist south-east trade winds cross the equator, are deflected RIGHT by the Coriolis force and blow as the south-west monsoon.", hi: "नम दक्षिण-पूर्वी व्यापारिक पवनें विषुवत पार करती हैं, कोरिओलिस बल से दाएँ मुड़ती हैं और द.प. मानसून बन जाती हैं।" },
  { at: 15, en: "About 1 June the monsoon BURSTS on the Kerala coast. The Western Ghats force the air up, it cools and heavy rain falls.", hi: "लगभग 1 जून को केरल तट पर मानसून फटता है। पश्चिमी घाट हवा को ऊपर धकेलते हैं, वह ठंडी होकर भारी वर्षा देती है।" },
  { at: 21, en: "By September the Sun is moving south, the low weakens, the winds reverse and the rain retreats from the north-west.", hi: "सितंबर तक सूर्य दक्षिण जाता है, निम्न दाब कमज़ोर, पवनें पलटती और वर्षा उत्तर-पश्चिम से लौट जाती है।" },
];
export function MonsoonOnset({ lang }: { lang: Lang }) {
  const D = 26, c = useClock(D, true);
  const heat = seg(c.time, 0, 6) * (1 - seg(c.time, 21, 26));
  const wind = seg(c.time, 8, 12) * (1 - seg(c.time, 22, 26));
  const rain = seg(c.time, 15, 17) * (1 - seg(c.time, 22, 26));
  const itcz = lerp(250, 95, seg(c.time, 3, 9)) + lerp(0, 150, seg(c.time, 22, 26));
  return (
    <CinematicShell lang={lang} clock={c} duration={D} beats={MON_BEATS} label="Monsoon onset animation">
      <svg viewBox="0 0 640 300" className="w-full">
        <rect width="640" height="300" fill="#0c4a6e" />
        <path d="M290 20 L430 60 L520 140 L470 200 L390 270 L350 285 L300 215 L240 160 L180 120 L210 70 Z" fill="#3f6212" stroke="#a3e635" strokeWidth="2" />
        <rect x="290" y="20" width="230" height="130" fill="#ef4444" opacity={heat * 0.35} />
        <text x="330" y="60" fill="#fecaca" fontSize="13" opacity={heat}>{lang === "hi" ? "निम्न दाब (L)" : "LOW pressure (L)"}</text>
        <line x1="20" x2="620" y1={itcz} y2={itcz} stroke="#fb923c" strokeWidth="3" strokeDasharray="8 5" /><text x="24" y={itcz - 6} fill="#fdba74" fontSize="12">ITCZ</text>
        {[0, 1, 2, 3, 4].map((k) => { const p = (c.time * 0.4 + k / 5) % 1; const x = lerp(40, 300, p), y = lerp(285 - k * 10, 170 - k * 12, p) - Math.sin(p * Math.PI) * 10; return <g key={k} opacity={wind}><circle cx={x} cy={y} r="4" fill="#7dd3fc" /><path d={`M${x - 14} ${y + 4} L${x} ${y}`} stroke="#7dd3fc" strokeWidth="2" /></g>; })}
        {[0, 1, 2].map((k) => { const p = (c.time * 0.5 + k / 3) % 1; return <g key={k} opacity={wind * 0.9}><circle cx={lerp(560, 440, p)} cy={lerp(240, 130, p) - k * 8} r="4" fill="#7dd3fc" /></g>; })}
        <g opacity={rain}>
          <ellipse cx="250" cy="170" rx="46" ry="20" fill="#e2e8f0" /><ellipse cx="280" cy="158" rx="36" ry="18" fill="#cbd5e1" />
          {Array.from({ length: 14 }, (_, k) => { const y = 180 + ((c.time * 90 + k * 17) % 70); return <line key={k} x1={220 + k * 8} x2={216 + k * 8} y1={y} y2={y + 10} stroke="#38bdf8" strokeWidth="2" />; })}
          <text x="150" y="150" fill="#bae6fd" fontSize="13">{lang === "hi" ? "पश्चिमी घाट पर वर्षा" : "Western Ghats rain"}</text>
        </g>
        <text x="14" y="26" fill="#e0f2fe" fontSize="16" fontWeight="700">{["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"][Math.min(7, Math.floor((c.time / D) * 8))]}</text>
      </svg>
    </CinematicShell>
  );
}
