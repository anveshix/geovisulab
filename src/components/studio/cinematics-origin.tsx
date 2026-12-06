"use client";
import React from "react";
import type { Lang } from "./common";
import { Beat, CinematicShell, lerp, seg, useClock } from "./cinematic";

const rnd = (i: number, k = 1) => { const x = Math.sin(i * 127.1 * k + 311.7) * 43758.5453; return x - Math.floor(x); };
const STARS = Array.from({ length: 70 }, (_, i) => ({ x: rnd(i) * 640, y: rnd(i, 2) * 300, r: 0.6 + rnd(i, 3) * 1.4, p: rnd(i, 4) * 6 }));
const Stars = ({ t, dim = 1 }: { t: number; dim?: number }) => <g>{STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={(0.35 + 0.35 * Math.sin(t * 2 + s.p)) * dim} />)}</g>;

/* ===== Big Bang → solar nebula → planets ===== */
const NEB_BEATS: Beat[] = [
  { at: 0, en: "13.7 billion years ago everything — space, time, energy — burst out of an unimaginably hot, dense point: the Big Bang (Lemaître).", hi: "13.7 अरब वर्ष पहले सब कुछ — अंतरिक्ष, समय, ऊर्जा — एक अत्यंत गर्म, सघन बिंदु से फूट पड़ा: महाविस्फोट (लेमैत्र)।" },
  { at: 5, en: "The universe keeps expanding. Galaxies move apart like dots on an inflating balloon.", hi: "ब्रह्मांड फैलता गया। आकाशगंगाएँ फूलते गुब्बारे पर बिंदुओं की तरह दूर जाती हैं।" },
  { at: 10, en: "About 5 billion years ago, inside our galaxy, a cloud of gas and dust — the solar nebula — began to collapse under gravity (Kant–Laplace).", hi: "लगभग 5 अरब वर्ष पहले हमारी आकाशगंगा में गैस-धूल का बादल — सौर नीहारिका — गुरुत्व से सिकुड़ने लगा (कांट–लाप्लास)।" },
  { at: 15, en: "It spins faster and flattens into a disc. The centre heats up and ignites: the Sun is born.", hi: "वह तेज़ घूमता हुआ चपटी तश्तरी बन जाता है। केंद्र गर्म होकर जल उठता है: सूर्य का जन्म।" },
  { at: 20, en: "Dust grains stick into planetesimals, which collide into planets. Near the Sun only rock and metal survive: Mercury–Mars are rocky. Far away gases and ice gather: Jupiter–Neptune are giants.", hi: "धूल के कण चिपककर ग्रहाणु बनते हैं, जो टकराकर ग्रह बनाते हैं। सूर्य के पास केवल चट्टान-धातु बचती है: बुध–मंगल ठोस। दूर गैस-बर्फ़ जमा होती है: बृहस्पति–वरुण विशाल।" },
];
export function BigBangToPlanets({ lang }: { lang: Lang }) {
  const D = 28, c = useClock(D, false), t = c.time;
  const bang = seg(t, 0, 4), expand = seg(t, 4, 10), collapse = seg(t, 10, 15), sun = seg(t, 14, 17), planets = seg(t, 18, 26);
  const gal = Array.from({ length: 16 }, (_, i) => ({ a: rnd(i) * 6.28, d: 40 + rnd(i, 2) * 220 }));
  const orbit = [38, 60, 82, 106, 150, 190, 228, 262];
  const col = ["#a8a29e", "#fcd34d", "#60a5fa", "#ef4444", "#d6a066", "#fde68a", "#67e8f9", "#3b82f6"];
  const sz = [3, 5, 5.5, 4, 14, 12, 8, 8];
  return (
    <CinematicShell lang={lang} clock={c} duration={28} beats={NEB_BEATS} label="Big Bang to solar system animation">
      <svg viewBox="0 0 640 300" className="w-full">
        <defs>
          <radialGradient id="bb"><stop offset="0" stopColor="#fff" /><stop offset=".4" stopColor="#fde68a" /><stop offset="1" stopColor="#f97316" stopOpacity="0" /></radialGradient>
          <radialGradient id="sunG"><stop offset="0" stopColor="#fff7ad" /><stop offset=".5" stopColor="#facc15" /><stop offset="1" stopColor="#f59e0b" stopOpacity="0" /></radialGradient>
          <radialGradient id="neb"><stop offset="0" stopColor="#c4b5fd" stopOpacity=".9" /><stop offset=".6" stopColor="#7c3aed" stopOpacity=".35" /><stop offset="1" stopColor="#1e1b4b" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="640" height="300" fill="#020617" />
        <Stars t={t} dim={1 - bang * 0.2} />
        {t < 10 && <g>
          <circle cx="320" cy="150" r={lerp(4, 40, bang) + expand * 0} fill="url(#bb)" opacity={1 - expand * 0.9} />
          {gal.map((g, i) => { const r = g.d * expand * 1.4 + bang * 14; return <ellipse key={i} cx={320 + Math.cos(g.a) * r} cy={150 + Math.sin(g.a) * r * 0.55} rx={5 + expand * 5} ry={2 + expand * 2} fill="#a5b4fc" opacity={expand} transform={`rotate(${g.a * 20} ${320 + Math.cos(g.a) * r} ${150 + Math.sin(g.a) * r * 0.55})`} />; })}
        </g>}
        {t >= 10 && <g>
          <ellipse cx="320" cy="150" rx={230 * (1 - collapse * 0.15)} ry={lerp(120, 22, collapse)} opacity={1 - seg(planets, 0, 0.5)} fill="url(#neb)" transform={`rotate(${t * 6} 320 150)`} />
          {Array.from({ length: 40 }, (_, i) => { const r0 = 40 + rnd(i) * 200, a = rnd(i, 2) * 6.28 + t * (0.9 / (r0 / 60)) * collapse; const r = r0 * (1 - collapse * 0.15); return <circle key={i} cx={320 + Math.cos(a) * r} cy={150 + Math.sin(a) * r * lerp(1, 0.22, collapse)} r={1.2 + rnd(i, 3)} fill="#ddd6fe" opacity={planets > 0.3 ? 0.15 : 0.8} />; })}
          <circle cx="320" cy="150" r={lerp(2, 30, sun)} fill="url(#sunG)" />
          {orbit.map((o, i) => {
            const s = seg(planets, i * 0.06, i * 0.06 + 0.45); const a = rnd(i, 7) * 6.28 + t * (2.2 / Math.sqrt(o / 38));
            return <g key={i} opacity={s}><ellipse cx="320" cy="150" rx={o * 1.15} ry={o * 0.32} fill="none" stroke="#334155" strokeWidth="1" /><circle cx={320 + Math.cos(a) * o * 1.15} cy={150 + Math.sin(a) * o * 0.32} r={sz[i] * s} fill={col[i]} /></g>;
          })}
        </g>}
        {planets > 0.9 && <g fontSize="13" fill="#e2e8f0"><text x="150" y="278">{lang === "hi" ? "ठोस (भीतरी) ग्रह" : "rocky inner planets"}</text><text x="440" y="278">{lang === "hi" ? "गैस/हिम (बाहरी) विशाल ग्रह" : "gas & ice giants"}</text></g>}
        <text x="14" y="24" fill="#bae6fd" fontSize="15" fontWeight="700">{t < 10 ? `${(13.7 - expand * 8.7).toFixed(1)} ${lang === "hi" ? "अरब वर्ष पूर्व" : "billion yrs ago"}` : `${(5 - sun * 0.5 - planets * 0.05).toFixed(1)} ${lang === "hi" ? "अरब वर्ष पूर्व" : "billion yrs ago"}`}</text>
      </svg>
    </CinematicShell>
  );
}

/* ===== Differentiation of the molten Earth ===== */
const DIFF_BEATS: Beat[] = [
  { at: 0, en: "Young Earth, ~4.6 billion years ago: a ball of hot, partly molten, jumbled rock and metal.", hi: "नवजात पृथ्वी, ~4.6 अरब वर्ष पूर्व: गर्म, आंशिक पिघली, चट्टान-धातु की मिश्रित गेंद।" },
  { at: 5, en: "Gravity and heat let material move. HEAVY iron and nickel sink toward the centre.", hi: "गुरुत्व और ऊष्मा से पदार्थ गति करता है। भारी लोहा-निकल केंद्र की ओर धँसते हैं।" },
  { at: 11, en: "LIGHT silicates float upward, forming the mantle above the core.", hi: "हल्के सिलिकेट ऊपर तैरते हैं और कोर के ऊपर मैंटल बनाते हैं।" },
  { at: 16, en: "The lightest rock cools at the surface into a thin hard crust. This sorting is called differentiation.", hi: "सबसे हल्की चट्टान सतह पर ठंडी होकर पतली कठोर भूपर्पटी बनाती है। इस छँटाव को विभेदन कहते हैं।" },
];
export function EarthDifferentiation({ lang }: { lang: Lang }) {
  const D = 22, c = useClock(D, false), t = c.time;
  const sink = seg(t, 4, 11), float = seg(t, 9, 16), crust = seg(t, 15, 20);
  const blobs = Array.from({ length: 46 }, (_, i) => ({ a: rnd(i) * 6.28, r: Math.sqrt(rnd(i, 2)) * 108, heavy: i % 2 === 0, s: 4 + rnd(i, 3) * 5 }));
  return (
    <CinematicShell lang={lang} clock={c} duration={D} beats={DIFF_BEATS} label="Earth differentiation animation">
      <svg viewBox="0 0 640 300" className="w-full">
        <defs>
          <radialGradient id="mol"><stop offset="0" stopColor="#fde047" /><stop offset=".6" stopColor="#f97316" /><stop offset="1" stopColor="#b91c1c" /></radialGradient>
          <radialGradient id="core"><stop offset="0" stopColor="#fff7ed" /><stop offset="1" stopColor="#fb923c" /></radialGradient>
        </defs>
        <rect width="640" height="300" fill="#0b1020" /><Stars t={t} dim={0.5} />
        <g transform="translate(250 150)">
          <circle r="115" fill="url(#mol)" />
          {crust > 0 && <circle r="115" fill="none" stroke="#57534e" strokeWidth={lerp(0, 8, crust)} />}
                    <circle r={lerp(0, 82, float)} fill="#c2410c" opacity={0.55 * float} />
          {blobs.map((b, i) => { const dist = b.heavy ? lerp(b.r, b.r * 0.28, sink) : lerp(b.r, 100 - (i % 5) * 6, float); const wob = Math.sin(t * 2 + i) * 2 * (1 - sink * 0.7);
            return <circle key={i} cx={Math.cos(b.a) * dist + wob} cy={Math.sin(b.a) * dist} r={b.s * (b.heavy ? 1 : 0.9)} fill={b.heavy ? "#cbd5e1" : "#fde68a"} stroke={b.heavy ? "#475569" : "#b45309"} strokeWidth="1.5" opacity={0.95} />; })}
          <circle r={lerp(0, 38, sink)} fill="url(#core)" opacity={0.85} />
        </g>
        <g fontSize="13" fill="#e2e8f0" opacity={seg(t, 16, 19)}>
          <line x1="250" y1="150" x2="440" y2="215" stroke="#94a3b8" /><text x="446" y="219">{lang === "hi" ? "कोर (लोहा-निकल)" : "Core (iron-nickel)"}</text>
          <line x1="300" y1="95" x2="440" y2="140" stroke="#94a3b8" /><text x="446" y="144">{lang === "hi" ? "मैंटल (सिलिकेट)" : "Mantle (silicates)"}</text>
          <line x1="350" y1="100" x2="440" y2="80" stroke="#94a3b8" /><text x="446" y="76">{lang === "hi" ? "भूपर्पटी" : "Crust"}</text>
        </g>
        <g fontSize="13"><circle cx="440" cy="270" r="6" fill="#cbd5e1" /><text x="452" y="274" fill="#cbd5e1">{lang === "hi" ? "भारी" : "heavy"}</text><circle cx="510" cy="270" r="6" fill="#fde68a" /><text x="522" y="274" fill="#cbd5e1">{lang === "hi" ? "हल्का" : "light"}</text></g>
      </svg>
    </CinematicShell>
  );
}

/* ===== Atmosphere, oceans, life ===== */
const AIR_BEATS: Beat[] = [
  { at: 0, en: "FIRST atmosphere: hydrogen and helium. The hot Earth and strong solar winds blew it away into space.", hi: "पहला वायुमंडल: हाइड्रोजन व हीलियम। गर्म पृथ्वी और प्रबल सौर पवनें उसे अंतरिक्ष में उड़ा ले गईं।" },
  { at: 5, en: "SECOND atmosphere: the cooling interior erupts through volcanoes — degassing — releasing water vapour, CO₂, nitrogen, ammonia, methane. There was almost no free oxygen.", hi: "दूसरा वायुमंडल: ठंडा होता भीतरी भाग ज्वालामुखियों से गैसें छोड़ता है — निर्गैसीकरण — जलवाष्प, CO₂, नाइट्रोजन, अमोनिया, मीथेन। मुक्त ऑक्सीजन लगभग नहीं।" },
  { at: 11, en: "As the planet cools, water vapour condenses. Rain falls for ages and fills the basins: the first oceans (hydrosphere).", hi: "ग्रह ठंडा होने पर जलवाष्प संघनित होता है। युगों तक वर्षा होकर गर्तों में भरती है: पहले महासागर (जलमंडल)।" },
  { at: 16, en: "About 3.8 billion years ago life began in the oceans. Blue-green algae started photosynthesis: CO₂ + water + light → food + oxygen.", hi: "लगभग 3.8 अरब वर्ष पहले महासागरों में जीवन शुरू हुआ। नील-हरित शैवाल ने प्रकाश-संश्लेषण शुरू किया: CO₂ + जल + प्रकाश → भोजन + ऑक्सीजन।" },
  { at: 21, en: "Oxygen slowly built up (it took about 2 billion years) and became the THIRD, modern atmosphere.", hi: "ऑक्सीजन धीरे-धीरे बढ़ी (लगभग 2 अरब वर्ष लगे) और तीसरा, आधुनिक वायुमंडल बनी।" },
];
export function AtmosphereOcean({ lang }: { lang: Lang }) {
  const D = 27, c = useClock(D, false), t = c.time;
  const lost = seg(t, 0, 5), degas = seg(t, 5, 11), rain = seg(t, 11, 16), ocean = seg(t, 12, 19), life = seg(t, 16, 18), o2 = seg(t, 17, 26);
  const sky = `rgb(${Math.round(lerp(60, 90, o2) )},${Math.round(lerp(30, 160, o2) + 0)},${Math.round(lerp(30, 230, o2))})`;
  return (
    <CinematicShell lang={lang} clock={c} duration={D} beats={AIR_BEATS} label="Evolution of atmosphere and oceans animation">
      <svg viewBox="0 0 640 300" className="w-full">
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={t < 5 ? "#0b1020" : sky} /><stop offset="1" stopColor={t < 5 ? "#111827" : `rgb(${Math.round(lerp(120, 180, o2))},${Math.round(lerp(60, 210, o2))},${Math.round(lerp(40, 250, o2))})`} /></linearGradient></defs>
        <rect width="640" height="300" fill="url(#sk)" />
        {t < 5 && <g><Stars t={t} />{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={(rnd(i) * 640 + t * 120) % 640} cy={30 + rnd(i, 2) * 150 - lost * 20} r={3} fill="#93c5fd" opacity={1 - lost * 0.9} />)}<text x="16" y="26" fill="#bfdbfe" fontSize="13">H, He → {lang === "hi" ? "अंतरिक्ष में" : "lost to space"} ➜</text><circle cx="580" cy="50" r="22" fill="#fde047" opacity=".9" /></g>}
        {/* ground */}
        <path d={`M0 250 Q160 ${232 - 0} 320 246 T640 240 L640 300 L0 300 Z`} fill="#44403c" />
        {/* water */}
        <path d={`M0 ${250 - ocean * 62} L640 ${246 - ocean * 62} L640 300 L0 300 Z`} fill="#0ea5e9" opacity={0.8 * ocean} />
        {/* volcanoes */}
        {[130, 430].map((x, i) => <g key={i}><polygon points={`${x - 46},250 ${x},196 ${x + 46},250`} fill="#292524" />{degas > 0 && Array.from({ length: 8 }, (_, k) => { const p = ((t * 0.5 + k / 8 + i * 0.3) % 1); return <circle key={k} cx={x + Math.sin(k * 2 + t) * 14 * p} cy={196 - p * 150} r={5 + p * 14} fill={k % 3 === 0 ? "#78716c" : "#e7e5e4"} opacity={(1 - p) * 0.7 * degas * (1 - rain * 0.5)} />; })}<ellipse cx={x} cy="198" rx="10" ry="4" fill="#ef4444" opacity={degas} /></g>)}
        {/* rain */}
        {rain > 0 && Array.from({ length: 40 }, (_, k) => { const y = ((t * 220 + k * 37) % 260); return <line key={k} x1={k * 16} x2={k * 16 - 4} y1={y} y2={y + 14} stroke="#bae6fd" opacity={rain * (1 - seg(t, 19, 23)) * 0.8} />; })}
        {/* algae */}
        {life > 0 && Array.from({ length: 12 }, (_, k) => <circle key={k} cx={40 + k * 50 + Math.sin(t + k) * 6} cy={262 + (k % 3) * 8} r={4 * life} fill="#4ade80" />)}
        {life > 0 && Array.from({ length: 10 }, (_, k) => { const p = ((t * 0.3 + k / 10) % 1); return <circle key={k} cx={50 + k * 56} cy={255 - p * 160} r={3} fill="#fff" opacity={(1 - p) * o2} />; })}
        {/* O2 meter */}
        <g transform="translate(560 40)"><rect width="56" height="140" rx="6" fill="#0f172a" opacity=".8" /><rect x="8" y={130 - o2 * 20 * 6.2} width="40" height={o2 * 20 * 6.2} fill="#38bdf8" /><text x="28" y="156" textAnchor="middle" fill="#e2e8f0" fontSize="11">O₂ {Math.round(o2 * 21)}%</text></g>
        <text x="14" y="24" fill="#e2e8f0" fontSize="14" fontWeight="700">{t < 5 ? (lang === "hi" ? "पहला वायुमंडल" : "1st atmosphere") : t < 21 ? (lang === "hi" ? "दूसरा वायुमंडल" : "2nd atmosphere") : (lang === "hi" ? "तीसरा वायुमंडल" : "3rd atmosphere")}</text>
      </svg>
    </CinematicShell>
  );
}
