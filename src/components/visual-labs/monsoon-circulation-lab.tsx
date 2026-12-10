"use client";

import React, { useState } from "react";
import {
  Wind,
  Sun,
  CloudRain,
  Compass,
  X,
  Sparkles,
  Info,
  Waves,
  ArrowRight,
  ShieldAlert,
  Thermometer,
  Layers,
  Activity,
  Award,
} from "lucide-react";

interface MonsoonCirculationLabProps {
  onClose: () => void;
  lang?: "en" | "hi";
}

type MonsoonMode =
  | "dynamic_mechanism"
  | "branching_rainfall"
  | "teleconnections_enso"
  | "koppen_climates"
  | "retreating_monsoon";

type MonsoonSeason = "summer_sw" | "winter_ne";
type TeleconnectionPhase = "neutral" | "el_nino" | "la_nina" | "positive_iod" | "negative_iod";

interface KoppenZone {
  code: string;
  nameEn: string;
  nameHi: string;
  regionsEn: string;
  regionsHi: string;
  rainfallEn: string;
  rainfallHi: string;
  color: string;
}

const KOPPEN_ZONES: KoppenZone[] = [
  {
    code: "Amw",
    nameEn: "Monsoon type with short dry winter",
    nameHi: "लघु शुष्क ऋतु वाला मानसूनी प्रकार",
    regionsEn: "Western coastal plain south of Goa (Konkan, Malabar coast).",
    regionsHi: "गोवा के दक्षिण में पश्चिमी तटीय मैदान (कोंकण, मालाबार तट)।",
    rainfallEn: "Over 300 cm annual rainfall; dense evergreen rainforests.",
    rainfallHi: "300 सेमी से अधिक वार्षिक वर्षा; सघन सदाबहार वर्षावन।",
    color: "#059669",
  },
  {
    code: "As",
    nameEn: "Monsoon with dry summer",
    nameHi: "शुष्क ग्रीष्म ऋतु वाला मानसूनी प्रकार",
    regionsEn: "Coromandel coast of Tamil Nadu and adjoining coastal Andhra Pradesh.",
    regionsHi: "तमिलनाडु का कोरोमंडल तट तथा संलग्न तटीय आंध्र प्रदेश।",
    rainfallEn: "75–100 cm rainfall; predominantly receives rainfall during retreating NE monsoon (Oct–Dec).",
    rainfallHi: "75–100 सेमी वर्षा; मुख्य रूप से लौटते उत्तर-पूर्वी मानसून (अक्टूबर-दिसंबर) से वर्षा।",
    color: "#0284c7",
  },
  {
    code: "Aw",
    nameEn: "Tropical Savannah",
    nameHi: "उष्णकटिबंधीय सवाना प्रकार",
    regionsEn: "Most of the Peninsular plateau south of Tropic of Cancer (excluding Western Ghats).",
    regionsHi: "कर्क रेखा के दक्षिण में अधिकांश प्रायद्वीपीय पठार (पश्चिमी घाट को छोड़कर)।",
    rainfallEn: "75–150 cm; dry winter season with tall grasses and deciduous forests.",
    rainfallHi: "75–150 सेमी; शुष्क शीत ऋतु, लंबी घास एवं पर्णपाती वन।",
    color: "#eab308",
  },
  {
    code: "BShw",
    nameEn: "Semi-arid Steppe climate",
    nameHi: "अर्ध-शुष्क स्टेपी जलवायु",
    regionsEn: "Rain shadow zone of Western Ghats (parts of Maharashtra, Karnataka, Andhra) and parts of Gujarat/Haryana.",
    regionsHi: "पश्चिमी घाट का वृष्टि छाया क्षेत्र (महाराष्ट्र, कर्नाटक का आंतरिक भाग) तथा पश्चिमी हरियाणा/राजस्थान सीमा।",
    rainfallEn: "35–75 cm; thorny scrub and short grasses; chronic drought-prone zone.",
    rainfallHi: "35–75 सेमी; कांटेदार झाड़ियां एवं छोटी घास; सूखा प्रवण क्षेत्र।",
    color: "#f97316",
  },
  {
    code: "BWhw",
    nameEn: "Hot Desert climate",
    nameHi: "गर्म मरुस्थलीय जलवायु",
    regionsEn: "Extreme western Rajasthan (Thar Desert: Jaisalmer, Bikaner, Barmer).",
    regionsHi: "सुदूर पश्चिमी राजस्थान (थार मरुस्थल: जैसलमेर, बीकानेर, बाड़मेर)।",
    rainfallEn: "Scanty rainfall (<15–20 cm); extreme summer diurnal range of temperature.",
    rainfallHi: "अल्प वर्षा (<15–20 सेमी); अत्यधिक दैनिक तापांतर एवं बालू के टिब्बे।",
    color: "#ef4444",
  },
  {
    code: "Cwg",
    nameEn: "Monsoon type with dry winter (Ganga Type)",
    nameHi: "शुष्क शीत ऋतु वाला मानसूनी प्रकार (गंगा तुल्य)",
    regionsEn: "Northern plains of India (Punjab, Haryana, UP, Bihar, parts of Rajasthan & Bengal).",
    regionsHi: "उत्तरी भारत का विशाल मैदान (पंजाब, हरियाणा, उत्तर प्रदेश, बिहार, पं. बंगाल)।",
    rainfallEn: "60–150 cm decreasing from east to west; hot summer, cool dry winter.",
    rainfallHi: "60–150 सेमी (पूर्व से पश्चिम घटती हुई); गर्म ग्रीष्म, ठंडी शुष्क शीत ऋतु।",
    color: "#10b981",
  },
  {
    code: "Dfc",
    nameEn: "Cold humid winter with short summer",
    nameHi: "लघु ग्रीष्म वाली शीत आर्द्र जलवायु",
    regionsEn: "Arunachal Pradesh, Sikkim, and northern parts of Assam.",
    regionsHi: "अरुणाचल प्रदेश, सिक्किम तथा असम का उत्तरी भाग।",
    rainfallEn: "Over 200 cm; damp, overcast skies; temperate conifer vegetation.",
    rainfallHi: "200 सेमी से अधिक; नम वातावरण एवं शीतोष्ण शंकुधारी वन।",
    color: "#6366f1",
  },
  {
    code: "E",
    nameEn: "Polar / Alpine Mountain climate",
    nameHi: "ध्रुवीय अथवा टुंड्रा पर्वतीय जलवायु",
    regionsEn: "Higher reaches of Jammu & Kashmir, Ladakh, Himachal Pradesh, Uttarakhand.",
    regionsHi: "जम्मू-कश्मीर, लद्दाख, हिमाचल प्रदेश तथा उत्तराखंड की उच्च पर्वत श्रृंखलाएं।",
    rainfallEn: "Precipitation primarily as winter snowfall from Western Disturbances; alpine meadows.",
    rainfallHi: "पश्चिमी विक्षोभों से मुख्य रूप से हिमपात के रूप में वर्षण; अल्पाइन चारागाह।",
    color: "#a855f7",
  },
];

export default function MonsoonCirculationLab({
  onClose,
  lang = "en",
}: MonsoonCirculationLabProps) {
  const [activeMode, setActiveMode] = useState<MonsoonMode>("dynamic_mechanism");
  const [season, setSeason] = useState<MonsoonSeason>("summer_sw");
  const [teleconnection, setTeleconnection] = useState<TeleconnectionPhase>("neutral");
  const [selectedBranch, setSelectedBranch] = useState<"arabian_sea" | "bay_of_bengal">("arabian_sea");
  const [selectedKoppen, setSelectedKoppen] = useState<KoppenZone>(KOPPEN_ZONES[0]);

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 select-none overflow-hidden font-sans">
      {/* Top Navigation & Mastermind Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400">
            <Wind className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white tracking-wide">
                {lang === "hi"
                  ? "भारतीय मानसून एवं वायुमंडलीय परिसंचरण मास्टर लैब"
                  : "Indian Monsoon Dynamics & Atmospheric Circulation Master Lab"}
              </h2>
              <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30">
                Class XI India · Ch 4 (Full Standard)
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {lang === "hi"
                ? "तिब्बत का तापन, सोमाली जेट, आईटीसीजेड, अल नीनो (ENSO), वर्षा प्रवणता एवं कोपेन जलवायु"
                : "Tibetan Heat Chimney, Somali Jet, ITCZ Trough, ENSO/IOD Teleconnections & Köppen Classification"}
            </p>
          </div>
        </div>

        {/* Mastermind Tab Switcher */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveMode("dynamic_mechanism")}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeMode === "dynamic_mechanism"
                ? "bg-sky-600 text-white shadow-md font-bold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            🌀 {lang === "hi" ? "आधुनिक क्रियाविधि (जेट)" : "Dynamic Mechanism (Jets)"}
          </button>
          <button
            onClick={() => setActiveMode("branching_rainfall")}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeMode === "branching_rainfall"
                ? "bg-sky-600 text-white shadow-md font-bold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            🌧️ {lang === "hi" ? "मानसूनी शाखाएं व वर्षा" : "Branches & Rainfall"}
          </button>
          <button
            onClick={() => setActiveMode("teleconnections_enso")}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeMode === "teleconnections_enso"
                ? "bg-sky-600 text-white shadow-md font-bold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            🌊 {lang === "hi" ? "अल नीनो / ला नीना / IOD" : "ENSO & IOD Engine"}
          </button>
          <button
            onClick={() => setActiveMode("koppen_climates")}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeMode === "koppen_climates"
                ? "bg-sky-600 text-white shadow-md font-bold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            🗺️ {lang === "hi" ? "कोपेन जलवायु (8 क्षेत्र)" : "Köppen Climates (8 Zones)"}
          </button>
          <button
            onClick={() => setActiveMode("retreating_monsoon")}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeMode === "retreating_monsoon"
                ? "bg-sky-600 text-white shadow-md font-bold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            🍂 {lang === "hi" ? "लौटता मानसून व क्वार उमस" : "Retreating & Oct Heat"}
          </button>
        </div>

        <button
          onClick={onClose}
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition"
          title="Close Monsoon Lab"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Mobile Mode Switcher */}
      <div className="lg:hidden flex overflow-x-auto gap-1 p-2 bg-slate-900 border-b border-slate-800 text-xs font-semibold">
        {[
          { id: "dynamic_mechanism", label: "🌀 Dynamics" },
          { id: "branching_rainfall", label: "🌧️ Rainfall" },
          { id: "teleconnections_enso", label: "🌊 ENSO" },
          { id: "koppen_climates", label: "🗺️ Köppen" },
          { id: "retreating_monsoon", label: "🍂 Retreat" },
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => setActiveMode(m.id as any)}
            className={`px-3 py-1 rounded-lg whitespace-nowrap transition ${
              activeMode === m.id ? "bg-sky-600 text-white font-bold" : "text-slate-400 bg-slate-800"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Main Studio Body */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* ========================================================= */}
        {/* MODE 1: DYNAMIC MECHANISM & JET STREAM UPPER-AIR DYNAMICS */}
        {/* ========================================================= */}
        {activeMode === "dynamic_mechanism" && (
          <>
            <div className="flex-1 flex flex-col p-4 bg-slate-950 border-b md:border-b-0 md:border-r border-slate-800 overflow-y-auto custom-scrollbar">
              {/* Season Toggle Ribbon */}
              <div className="flex items-center justify-between bg-slate-900 p-3 rounded-2xl border border-slate-800 mb-3 shrink-0 text-xs">
                <span className="font-bold text-slate-300">
                  {lang === "hi" ? "ऋतु एवं वायुमंडलीय अवस्था:" : "Seasonal Synoptic State:"}
                </span>
                <div className="flex gap-2 font-semibold">
                  <button
                    onClick={() => setSeason("summer_sw")}
                    className={`px-3 py-1 rounded-xl transition ${
                      season === "summer_sw"
                        ? "bg-amber-500 text-slate-950 font-bold shadow"
                        : "bg-slate-950 text-slate-400 hover:text-white"
                    }`}
                  >
                    ☀️ {lang === "hi" ? "ग्रीष्मकालीन दक्षिण-पश्चिम मानसून (जुलाई)" : "Summer SW Monsoon (July)"}
                  </button>
                  <button
                    onClick={() => setSeason("winter_ne")}
                    className={`px-3 py-1 rounded-xl transition ${
                      season === "winter_ne"
                        ? "bg-sky-600 text-white font-bold shadow"
                        : "bg-slate-950 text-slate-400 hover:text-white"
                    }`}
                  >
                    ❄️ {lang === "hi" ? "शीतकालीन उत्तर-पूर्व मानसून (जनवरी)" : "Winter NE Monsoon (January)"}
                  </button>
                </div>
              </div>

              {/* Master Meteorological Atmospheric Canvas */}
              <div className="flex-1 min-h-[340px] bg-slate-900 rounded-2xl border border-slate-800 p-4 relative flex items-center justify-center overflow-hidden">
                <svg viewBox="0 0 600 360" className="w-full h-full max-h-[360px]">
                  <rect x="0" y="0" width="600" height="360" fill="#080e1b" />

                  {/* Indian Subcontinent Silhouette */}
                  <path
                    d="M 120,40 L 480,40 L 430,120 L 490,175 L 440,240 L 320,335 L 220,240 L 155,180 L 185,120 Z"
                    fill="#1e293b"
                    stroke="#334155"
                    strokeWidth="2"
                  />

                  {/* Equator & Tropic of Cancer */}
                  <line x1="20" y1="340" x2="580" y2="340" stroke="#475569" strokeDasharray="4 4" strokeWidth="1" />
                  <text x="30" y="335" fill="#64748b" fontSize="9">Equator (0°)</text>

                  <line x1="20" y1="180" x2="580" y2="180" stroke="#f59e0b" strokeDasharray="3 3" strokeWidth="1" opacity="0.6" />
                  <text x="30" y="175" fill="#f59e0b" fontSize="9">Tropic of Cancer (23.5°N)</text>

                  {season === "summer_sw" ? (
                    <>
                      {/* Tibetan Heat Chimney & Upper Anticyclone */}
                      <circle cx="360" cy="70" r="34" fill="rgba(239, 68, 68, 0.25)" stroke="#ef4444" strokeWidth="2" />
                      <text x="360" y="65" textAnchor="middle" fill="#f87171" fontSize="12" fontWeight="bold">TIBET LOW (तापीय गर्त)</text>
                      <text x="360" y="79" textAnchor="middle" fill="#fecaca" fontSize="9">4,000m Thermal Chimney</text>

                      {/* ITCZ Trough line (20-25°N) */}
                      <path d="M 140,115 Q 300,95 460,115" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="6 4" />
                      <text x="470" y="117" fill="#f59e0b" fontSize="10" fontWeight="bold">ITCZ (Monsoon Trough)</text>

                      {/* Tropical Easterly Jet (TEJ at 14°N) */}
                      <path d="M 480,155 L 130,155" fill="none" stroke="#a855f7" strokeWidth="3.5" />
                      <text x="300" y="147" textAnchor="middle" fill="#c084fc" fontSize="11" fontWeight="bold">
                        ← Tropical Easterly Jet (TEJ ~14°N at 150 hPa)
                      </text>

                      {/* Mascarene High off Madagascar */}
                      <circle cx="95" cy="330" r="28" fill="rgba(14, 165, 233, 0.2)" stroke="#0ea5e9" strokeWidth="2" />
                      <text x="95" y="333" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="bold">HIGH (Mascarene)</text>

                      {/* Somali Jet Cross-Equatorial Flow */}
                      <path d="M 95,310 Q 140,250 220,230" fill="none" stroke="#0284c7" strokeWidth="4" />
                      <text x="135" y="265" fill="#38bdf8" fontSize="10" fontWeight="bold">Somali Jet (Findlater) →</text>

                      {/* Arabian Sea Branch hitting Western Ghats */}
                      <path d="M 220,230 Q 250,220 270,230" fill="none" stroke="#06b6d4" strokeWidth="3.5" />
                      <rect x="258" y="215" width="8" height="65" fill="#22c55e" rx="2" />
                      <text x="270" y="250" fill="#86efac" fontSize="9" fontWeight="bold">Western Ghats Barrier</text>

                      {/* Bay of Bengal Branch towards Assam / Ganga */}
                      <path d="M 330,290 Q 430,220 430,120" fill="none" stroke="#0284c7" strokeWidth="3" />
                      <circle cx="435" cy="110" r="6" fill="#ef4444" />
                      <text x="445" y="113" fill="#fca5a5" fontSize="9" fontWeight="bold">Mawsynram (1,187 cm)</text>
                    </>
                  ) : (
                    <>
                      {/* Siberian & Tibetan Cold High in Winter */}
                      <circle cx="360" cy="60" r="32" fill="rgba(14, 165, 233, 0.25)" stroke="#0ea5e9" strokeWidth="2" />
                      <text x="360" y="56" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="bold">HIGH (साइबेरिया/तिब्बत)</text>
                      <text x="360" y="70" textAnchor="middle" fill="#bae6fd" fontSize="9">Intense Cold Subsidence</text>

                      {/* Subtropical Westerly Jet bifurcated south of Himalayas */}
                      <path d="M 110,80 L 490,80" fill="none" stroke="#a855f7" strokeWidth="3.5" />
                      <text x="300" y="72" textAnchor="middle" fill="#c084fc" fontSize="11" fontWeight="bold">
                        → Subtropical Westerly Jet (STWJ at 200 hPa)
                      </text>

                      {/* Dry Continental NE Winds */}
                      <path d="M 340,110 L 260,180" fill="none" stroke="#64748b" strokeWidth="2.5" />
                      <path d="M 380,130 L 320,210" fill="none" stroke="#64748b" strokeWidth="2.5" />
                      <text x="280" y="150" fill="#94a3b8" fontSize="10">Dry Continental NE Winds</text>

                      {/* Coromandel Coast Rain */}
                      <path d="M 420,200 Q 370,250 330,270" fill="none" stroke="#06b6d4" strokeWidth="3" />
                      <text x="340" y="285" fill="#38bdf8" fontSize="10" fontWeight="bold">Coromandel Coast (Winter Rain)</text>
                    </>
                  )}
                </svg>
              </div>

              {/* Dynamic Synopsis Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 shrink-0 text-xs font-mono">
                <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl">
                  <span className="text-[10px] text-slate-400 block uppercase">ITCZ Latitude</span>
                  <span className="text-amber-400 font-bold text-sm">
                    {season === "summer_sw" ? "20°–25°N (Monsoon Trough)" : "5°–10°S (Southern Equator)"}
                  </span>
                </div>
                <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl">
                  <span className="text-[10px] text-slate-400 block uppercase">Dominant Jet</span>
                  <span className="text-purple-400 font-bold text-sm">
                    {season === "summer_sw" ? "Easterly Jet (TEJ 14°N)" : "Westerly Jet (STWJ)"}
                  </span>
                </div>
                <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl">
                  <span className="text-[10px] text-slate-400 block uppercase">Somali Jet Speed</span>
                  <span className="text-sky-400 font-bold text-sm">
                    {season === "summer_sw" ? "40–50 Knots (Active)" : "Inactive / Reversing"}
                  </span>
                </div>
                <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl">
                  <span className="text-[10px] text-slate-400 block uppercase">Rainfall Primary Focus</span>
                  <span className="text-emerald-400 font-bold text-sm">
                    {season === "summer_sw" ? "Ghats & Gangetic Plains" : "Coastal Tamil Nadu"}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Pedagogy Column */}
            <div className="w-full md:w-80 bg-slate-900/60 p-4 space-y-4 overflow-y-auto custom-scrollbar shrink-0 text-xs">
              <div className="p-4 bg-slate-900 border border-sky-500/30 rounded-2xl space-y-2">
                <span className="font-bold text-sky-400 text-sm">
                  {lang === "hi" ? "आधुनिक जेट स्ट्रीम सिद्धांत" : "Modern Jet Stream Dynamics"}
                </span>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  {season === "summer_sw"
                    ? lang === "hi"
                      ? "मई के अंत में उपोष्ण पछुआ जेट (STWJ) अचानक हिमालय के उत्तर में खिसक जाता है, तथा तिब्बत के तापीय अपसरण से उत्पन्न उष्णकटिबंधीय पूर्वी जेट (TEJ ~14°N) सक्रिय होता है। यह बदलाव सोमाली जेट को खींचकर मानसून प्रस्फोट (Burst) लाता है।"
                      : "In late May, the Subtropical Westerly Jet (STWJ) abruptly shifts north of the Tibetan Plateau. Concurrently, the Tropical Easterly Jet (TEJ at 14°N) emerges from Tibetan anticyclone outflow, steering cross-equatorial Somali flow into the sudden monsoon burst."
                    : lang === "hi"
                    ? "शीतकाल में तिब्बत का पठार अत्यधिक ठंडा होकर उच्च दाब बनाता है। उपोष्ण पछुआ जेट हिमालय के दक्षिण में बहने लगता है, जो भूमध्य सागर से पश्चिमी विक्षोभ लाकर उत्तर-पश्चिम भारत में गेहूं की रबी फसल हेतु अमृत समान वर्षा कराता है।"
                    : "In winter, severe cold over Tibet forms a continental high. The STWJ bifurcates south of the Himalayas across the Gangetic plain, advecting Mediterranean cyclonic depressions (Western Disturbances) vital for North Indian Rabi wheat."}
                </p>
              </div>

              <div className="p-3.5 bg-amber-500/10 border border-amber-500/20 rounded-xl space-y-1.5 text-[11px]">
                <span className="font-bold text-amber-300 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  <span>{lang === "hi" ? "सीबीएसई 5-अंक प्रश्न कुंजी:" : "CBSE 5-Mark Marking Key:"}</span>
                </span>
                <p className="text-slate-300 leading-relaxed">
                  &quot;Explain the modern mechanism of Indian Monsoon.&quot; Full marks require: (1) Tibetan thermal chimney, (2) TEJ vs STWJ seasonal shift, (3) ITCZ Monsoon Trough, (4) Somali Jet & Mascarene High, and (5) ENSO teleconnection.
                </p>
              </div>
            </div>
          </>
        )}

        {/* ========================================================= */}
        {/* MODE 2: BRANCHING & OROGRAPHIC RAINFALL DISTRIBUTION      */}
        {/* ========================================================= */}
        {activeMode === "branching_rainfall" && (
          <div className="flex-1 p-5 overflow-y-auto custom-scrollbar space-y-4">
            {/* Branch Selector */}
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedBranch("arabian_sea")}
                className={`flex-1 py-2 rounded-xl text-xs font-bold border transition ${
                  selectedBranch === "arabian_sea"
                    ? "bg-sky-500 text-slate-950 border-sky-400 shadow-md"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                🌊 {lang === "hi" ? "अरब सागर शाखा (3 धाराएं)" : "Arabian Sea Branch (3 Streams)"}
              </button>
              <button
                onClick={() => setSelectedBranch("bay_of_bengal")}
                className={`flex-1 py-2 rounded-xl text-xs font-bold border transition ${
                  selectedBranch === "bay_of_bengal"
                    ? "bg-sky-500 text-slate-950 border-sky-400 shadow-md"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                🌊 {lang === "hi" ? "बंगाल की खाड़ी शाखा (2 धाराएं)" : "Bay of Bengal Branch (2 Streams)"}
              </button>
            </div>

            {selectedBranch === "arabian_sea" ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-4 bg-slate-900 border border-emerald-500/30 rounded-2xl space-y-2">
                  <span className="font-bold text-emerald-400 text-sm block">1st Stream: Western Ghats Barrier</span>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    Strikes Sahyadri perpendicular to windward slope. Moisture rises to 900–1200m, depositing <strong>250–400 cm</strong> rain along Konkan/Malabar coast (Mumbai, Mahabaleshwar). Descends leeward slope into Deccan rain shadow (Pune: 65 cm).
                  </p>
                </div>

                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
                  <span className="font-bold text-sky-400 text-sm block">2nd Stream: Narmada-Tapi Trough</span>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    Enters through Narmada and Tapi rift valleys, unobstructed by Western Ghats. Penetrates deep into Central India, Satpura ranges, and Chota Nagpur plateau (depositing <strong>100–120 cm</strong>).
                  </p>
                </div>

                <div className="p-4 bg-slate-900 border border-amber-500/30 rounded-2xl space-y-2">
                  <span className="font-bold text-amber-400 text-sm block">3rd Stream: Aravalli Parallel Track</span>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    Blows across Saurashtra and Kachchh. Aligns parallel to Aravalli Range direction (SW-NE); hence encounters no orographic barrier, leaving Western Rajasthan completely arid (<strong>&lt;15 cm</strong> Thar Desert).
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-slate-900 border border-sky-500/30 rounded-2xl space-y-2">
                  <span className="font-bold text-sky-400 text-sm block">1st Stream: Arakan Yoma & Meghalaya Funnel</span>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    Deflected by Arakan Yoma mountains of Myanmar towards the north-west. Trapped in the horseshoe funnel of Garo, Khasi, and Jaintia Hills. Rising air creates world-record orographic precipitation at <strong>Mawsynram (1,187 cm)</strong> and Cherrapunji.
                  </p>
                </div>

                <div className="p-4 bg-slate-900 border border-emerald-500/30 rounded-2xl space-y-2">
                  <span className="font-bold text-emerald-400 text-sm block">2nd Stream: Indo-Gangetic East-to-West Gradient</span>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    Deflected westward along the Himalayan wall through the monsoon trough. As winds travel inland, moisture decreases progressively: <strong>Kolkata (160 cm) → Patna (105 cm) → Prayagraj (90 cm) → Delhi (65 cm) → Punjab (50 cm)</strong>.
                  </p>
                </div>
              </div>
            )}

            {/* Gangetic Plain Decreasing Rainfall Gradient Chart */}
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
              <span className="font-bold text-slate-200 text-xs block">
                East-to-West Decreasing Rainfall Gradient (गंगा मैदान में पूर्व से पश्चिम वर्षा ह्रास):
              </span>
              <div className="space-y-1.5 font-mono text-[11px]">
                {[
                  { city: "Kolkata (WB)", rain: 160, pct: 100 },
                  { city: "Patna (Bihar)", rain: 105, pct: 65 },
                  { city: "Prayagraj (UP)", rain: 90, pct: 56 },
                  { city: "Delhi (NCR)", rain: 65, pct: 40 },
                  { city: "Firozpur (Punjab)", rain: 45, pct: 28 },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="w-32 text-slate-400">{item.city}</span>
                    <div className="flex-1 bg-slate-950 h-5 rounded overflow-hidden flex items-center">
                      <div className="h-full bg-sky-500" style={{ width: `${item.pct}%` }} />
                    </div>
                    <span className="w-16 font-bold text-sky-300">{item.rain} cm</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* MODE 3: GLOBAL TELECONNECTIONS (ENSO & IOD SIMULATOR)     */}
        {/* ========================================================= */}
        {activeMode === "teleconnections_enso" && (
          <div className="flex-1 p-5 overflow-y-auto custom-scrollbar space-y-4 text-xs">
            {/* Phase Selector Chips */}
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "neutral", label: "Neutral Walker Cell" },
                  { id: "el_nino", label: "El Niño (Warm Pacific / Drought)" },
                  { id: "la_nina", label: "La Niña (Cold Pacific / Heavy Rain)" },
                  { id: "positive_iod", label: "+ve IOD (Indian Niño Boost)" },
                  { id: "negative_iod", label: "-ve IOD (Suppressed Rain)" },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  onClick={() => setTeleconnection(p.id)}
                  className={`px-3 py-1.5 rounded-xl border font-semibold transition ${
                    teleconnection === p.id
                      ? p.id === "el_nino" || p.id === "negative_iod"
                        ? "bg-rose-500 text-white border-rose-400 shadow"
                        : "bg-emerald-500 text-slate-950 border-emerald-400 shadow"
                      : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Teleconnection Explanatory Box */}
            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-bold text-sm text-amber-400">
                  {teleconnection === "neutral" && "Normal Tropical Walker Circulation (सामान्य वॉकर परिसंचरण)"}
                  {teleconnection === "el_nino" && "El Niño Southern Oscillation (अल नीनो - सूखा कारक)"}
                  {teleconnection === "la_nina" && "La Niña (ला नीना - अतिवृष्टि कारक)"}
                  {teleconnection === "positive_iod" && "Positive Indian Ocean Dipole (+IOD / हिंद महासागरीय द्विध्रुव)"}
                  {teleconnection === "negative_iod" && "Negative Indian Ocean Dipole (-IOD)"}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">ENSO / IOD Teleconnection</span>
              </div>

              <p className="text-slate-300 leading-relaxed text-xs">
                {teleconnection === "el_nino" &&
                  "Warm equatorial counter-current replaces cold Peruvian (Humboldt) current off Peru coast. The rising arm of Walker Cell shifts to central Pacific. Descending dry air over India weakens monsoon trough and causes severe country-wide droughts (e.g. 2002, 2009, 2014, 2015)."}
                {teleconnection === "la_nina" &&
                  "Exceptionally cold sea surface temperatures along equatorial Pacific. Walker circulation intensifies over western Pacific and Maritime Continent, driving vigorous cross-equatorial monsoon winds and surplus rainfall across India."}
                {teleconnection === "positive_iod" &&
                  "Arabian Sea (Western Indian Ocean) becomes warmer than eastern Indian Ocean. Enhanced evaporation and convection off the African coast supercharge the Somali Jet and pump massive moisture into India, often neutralizing an El Niño event (e.g. 2019 monsoon)."}
                {teleconnection === "negative_iod" &&
                  "Warmer waters pool near Indonesia while Arabian Sea remains cooler. Moisture is drawn eastward towards Australia/Indonesia, depriving India of expected monsoon rains."}
                {teleconnection === "neutral" &&
                  "Normal thermal gradient maintains regular Walker cell across Pacific and Indian Ocean basin, delivering standard 88 cm all-India average rainfall."}
              </p>

              <div className="p-3 bg-slate-950 rounded-xl text-[11px] text-slate-400 font-mono">
                Historical Board Data: 6 out of 10 major Indian droughts over the past 50 years coincided with moderate to strong El Niño episodes.
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* MODE 4: KÖPPEN'S CLIMATIC CLASSIFICATION OF INDIA         */}
        {/* ========================================================= */}
        {activeMode === "koppen_climates" && (
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            {/* List of 8 Zones */}
            <div className="w-full md:w-80 bg-slate-950 p-3 space-y-2 border-b md:border-b-0 md:border-r border-slate-800 overflow-y-auto custom-scrollbar shrink-0 text-xs">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                8 Official NCERT Climatic Types:
              </span>
              {KOPPEN_ZONES.map((zone) => (
                <button
                  key={zone.code}
                  onClick={() => setSelectedKoppen(zone)}
                  className={`w-full text-left p-3 rounded-xl border transition space-y-1 ${
                    selectedKoppen.code === zone.code
                      ? "bg-slate-900 border-sky-400 shadow-md"
                      : "bg-slate-900/60 hover:bg-slate-900 border-slate-800"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-sm" style={{ color: zone.color }}>
                      {zone.code}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">NCERT Code</span>
                  </div>
                  <h4 className="font-semibold text-slate-200 text-xs">
                    {lang === "hi" ? zone.nameHi : zone.nameEn}
                  </h4>
                </button>
              ))}
            </div>

            {/* Selected Zone Deep Dive */}
            <div className="flex-1 p-5 overflow-y-auto custom-scrollbar space-y-4 text-xs">
              <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                <div className="flex items-center gap-3 border-b border-slate-800 pb-2">
                  <span className="text-2xl font-mono font-bold" style={{ color: selectedKoppen.color }}>
                    {selectedKoppen.code}
                  </span>
                  <div>
                    <h3 className="font-bold text-base text-white">
                      {lang === "hi" ? selectedKoppen.nameHi : selectedKoppen.nameEn}
                    </h3>
                    <span className="text-slate-400 text-xs">Köppen Scheme for India (Class 11 Ch 4)</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="font-bold text-slate-400 block mb-0.5">Geographical Regions:</span>
                    <p className="text-slate-200 leading-relaxed">
                      {lang === "hi" ? selectedKoppen.regionsHi : selectedKoppen.regionsEn}
                    </p>
                  </div>

                  <div>
                    <span className="font-bold text-slate-400 block mb-0.5">Rainfall & Temperature Regime:</span>
                    <p className="text-slate-200 leading-relaxed">
                      {lang === "hi" ? selectedKoppen.rainfallHi : selectedKoppen.rainfallEn}
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl text-[11px] text-slate-400 font-mono">
                  Board Tip: &quot;As&quot; type (dry summer, winter rain) is exclusive to Tamil Nadu Coromandel coast; most common MCQ item!
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* MODE 5: RETREAT OF MONSOON & OCTOBER HEAT                 */}
        {/* ========================================================= */}
        {activeMode === "retreating_monsoon" && (
          <div className="flex-1 p-5 overflow-y-auto custom-scrollbar space-y-4 text-xs">
            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
              <span className="font-bold text-amber-400 text-sm block">
                The Season of Retreating Monsoon (लौटता हुआ मानसून · अक्टूबर-नवंबर)
              </span>

              <p className="text-slate-300 leading-relaxed text-xs">
                By September 1, the monsoon begins to withdraw from northwestern India as the ITCZ starts its southward journey towards the equator. By October 15, it completely vacates northern India.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                <div className="p-4 bg-slate-950 rounded-xl border border-amber-500/30 space-y-1.5">
                  <span className="font-bold text-amber-400 text-xs block">October Heat (क्वार की उमस / अक्टूबर की गर्मी)</span>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Clear cloudless skies, high daytime temperature (~35°C), and high moisture remaining in waterlogged soil create oppressive sultry heat known colloquially as &apos;October Heat&apos;.
                  </p>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-sky-500/30 space-y-1.5">
                  <span className="font-bold text-sky-400 text-xs block">Tropical Cyclones in Bay of Bengal</span>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Shift of low pressure to Bay of Bengal spawns destructive severe cyclonic storms hitting Odisha, Andhra, and Tamil Nadu deltaic coasts during October and November.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
