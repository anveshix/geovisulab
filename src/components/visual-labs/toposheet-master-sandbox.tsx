"use client";

import React, { useState } from "react";
import {
  Map,
  Compass,
  Ruler,
  Layers,
  Crosshair,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  X,
  Maximize2,
  Sparkles,
  Info,
  ChevronRight,
  Calculator,
} from "lucide-react";

interface ToposheetMasterSandboxProps {
  onClose?: () => void;
  lang?: "en" | "hi";
}

// 10 Official Relief Landforms for CBSE Class XI Practical Toposheets
export type TopoLandformId =
  | "conical_hill"
  | "plateau"
  | "v_valley"
  | "u_valley"
  | "ridge"
  | "col_saddle"
  | "cliff"
  | "waterfall"
  | "spur"
  | "convex_slope";

interface TopoLandformMeta {
  id: TopoLandformId;
  nameEn: string;
  nameHi: string;
  category: "Relief Feature" | "Slope Type" | "Drainage / Valley";
  contourCharacteristicsEn: string;
  contourCharacteristicsHi: string;
  vi: number; // Vertical Interval in meters
  he: number; // Horizontal Equivalent in meters
  examTipEn: string;
  examTipHi: string;
}

export const TOPO_LANDFORMS_CATALOGUE: TopoLandformMeta[] = [
  {
    id: "conical_hill",
    nameEn: "Conical Hill (शंक्वाकार पहाड़ी)",
    nameHi: "शंक्वाकार पहाड़ी",
    category: "Relief Feature",
    contourCharacteristicsEn:
      "Concentric circular or nearly circular contours spaced uniformly around a single central summit.",
    contourCharacteristicsHi:
      "समान अंतराल पर खींची गई संकेन्द्री वृत्ताकार समोच्च रेखाएं जो एक केंद्रीय शिखर की ओर ऊंचाई दर्शाती हैं।",
    vi: 20,
    he: 300,
    examTipEn: "If spacing is uniform, slopes are equal in all directions. Value increases inwards.",
    examTipHi: "यदि समोच्च रेखाओं का फासला बराबर है तो सभी दिशाओं में ढाल एक समान होगा।",
  },
  {
    id: "plateau",
    nameEn: "Plateau / Tableland (पठार)",
    nameHi: "पठार अथवा मेजनुमा भूमि",
    category: "Relief Feature",
    contourCharacteristicsEn:
      "Closely spaced contours around the perimeter indicating steep scarps, with a vast contour-free central tableland.",
    contourCharacteristicsHi:
      "किनारों पर अत्यंत पास-पास समोच्च रेखाएं (तीव्र कगार) तथा मध्य में विस्तृत समोच्च-विहीन समतल शीर्ष।",
    vi: 20,
    he: 600,
    examTipEn: "Lack of contours in the center confirms a flat undulating summit above 300–600m.",
    examTipHi: "मध्य भाग में समोच्च रेखाओं की अनुपस्थिति पठार के चपटे शिखर को सिद्ध करती है।",
  },
  {
    id: "v_valley",
    nameEn: "V-Shaped River Valley (V-आकार की नदी घाटी)",
    nameHi: "V-आकार की नदी घाटी",
    category: "Drainage / Valley",
    contourCharacteristicsEn:
      "V-shaped contours pointing upstream towards higher elevation. The river stream cuts through the apex of the 'V'.",
    contourCharacteristicsHi:
      "V-आकार की समोच्च रेखाएं जिनका नुकीला सिरा नदी उद्गम/उच्च धरातल की ओर होता है।",
    vi: 20,
    he: 250,
    examTipEn: "Golden Rule: Contours point UPSTREAM (towards source). Water flows down the opening of the V.",
    examTipHi: "स्वर्णिम नियम: V का सिरा हमेशा उद्गम (ऊंचाई) की ओर इंगित करता है। नदी खुले सिरे की ओर बहती है।",
  },
  {
    id: "u_valley",
    nameEn: "U-Shaped Glacial Valley (U-आकार की घाटी)",
    nameHi: "U-आकार की घाटी",
    category: "Drainage / Valley",
    contourCharacteristicsEn:
      "Contours run parallel along valley sides with steep walls, while the valley floor is broad and flat.",
    contourCharacteristicsHi:
      "घाटी के दोनों किनारों पर समानांतर सघन समोच्च रेखाएं तथा तल पर चौड़ा सपाट मैदान।",
    vi: 20,
    he: 400,
    examTipEn: "Distinguished from V-valley by its wide flat trough floor and hanging valley contours on sides.",
    examTipHi: "चौड़े समतल तल तथा खड़े पार्श्व ढालों द्वारा इसे V-घाटी से अलग पहचाना जाता है।",
  },
  {
    id: "ridge",
    nameEn: "Ridge / Water Divide (कटक / जल विभाजक)",
    nameHi: "कटक अथवा जल विभाजक",
    category: "Relief Feature",
    contourCharacteristicsEn:
      "Long, narrow, elliptical contours aligned in a definite direction with steep drops on both lateral sides.",
    contourCharacteristicsHi:
      "एक निश्चित दिशा में फैली दीर्घवृत्ताकार समोच्च रेखाएं जिनके दोनों ओर तीव्र ढाल होता है।",
    vi: 20,
    he: 350,
    examTipEn: "Acts as a watershed / drainage divide separating two river basins on a toposheet.",
    examTipHi: "टोपोशीट पर यह दो नदी घाटियों को पृथक करने वाले जल विभाजक का कार्य करता है।",
  },
  {
    id: "col_saddle",
    nameEn: "Col / Saddle / Pass (कोल / सैडल / दर्रा)",
    nameHi: "कोल अथवा सैडल (पर्वतीय दर्रा)",
    category: "Relief Feature",
    contourCharacteristicsEn:
      "A dip or shallow depression lying between two mountain peaks on a continuous ridge.",
    contourCharacteristicsHi:
      "एक ही कटक पर दो उच्च शिखरों के मध्य स्थित निचला धंसाव या पर्वतीय मार्ग।",
    vi: 20,
    he: 500,
    examTipEn: "Hourglass-shaped contours facing each other. Important transport routes pass through saddles.",
    examTipHi: "डमरू के आकार में आमने-सामने स्थित समोच्च रेखाएं; प्रमुख मार्ग यहीं से गुजरते हैं।",
  },
  {
    id: "cliff",
    nameEn: "Cliff / Precipice (भृगु / खड़ा ढाल)",
    nameHi: "भृगु (खड़ा कगार)",
    category: "Slope Type",
    contourCharacteristicsEn:
      "Contours run so close together that they touch or merge into a single thick line, showing vertical drop.",
    contourCharacteristicsHi:
      "समोच्च रेखाएं इतनी पास आ जाती हैं कि वे आपस में मिल जाती हैं, जो लंबवत पाताल ढाल दर्शाती हैं।",
    vi: 20,
    he: 20,
    examTipEn: "Overhanging cliffs are the only exception where contours can cross each other (shown dashed).",
    examTipHi: "झूलते हुए भृगु एकमात्र अपवाद हैं जहाँ समोच्च रेखाएं एक-दूसरे को काटती हैं (टूटी रेखा में)।",
  },
  {
    id: "waterfall",
    nameEn: "Waterfall / Cascade (जलप्रपात)",
    nameHi: "जलप्रपात",
    category: "Drainage / Valley",
    contourCharacteristicsEn:
      "Contour lines merge directly across a blue stream line, followed by rapid spreading downstream.",
    contourCharacteristicsHi:
      "नदी की नीली रेखा के आर-पार समोच्च रेखाएं एक ही स्थान पर संयुक्त हो जाती हैं।",
    vi: 20,
    he: 40,
    examTipEn: "Toposheets mark height in feet or meters next to waterfalls (e.g. 'Fall 25m').",
    examTipHi: "टोपोशीट पर प्रपात के निकट जलप्रपात की ऊंचाई (जैसे 'Fall 25m') अंकित होती है।",
  },
  {
    id: "spur",
    nameEn: "Spur (प्रक्षेप / जिह्वाकार ढाल)",
    nameHi: "प्रक्षेप अथवा स्पर",
    category: "Relief Feature",
    contourCharacteristicsEn:
      "V-shaped contours pointing DOWNSTREAM towards lower ground (opposite direction of river valleys).",
    contourCharacteristicsHi:
      "V-आकार की समोच्च रेखाएं जिनका नुकीला सिरा निचले धरातल की ओर होता है (घाटी के विपरीत)।",
    vi: 20,
    he: 320,
    examTipEn: "Crucial exam distinction: Valley V points to high ground; Spur V points to low ground!",
    examTipHi: "अति महत्वपूर्ण अंतर: घाटी का V उच्च भूमि की ओर तथा स्पर का V निम्न भूमि की ओर होता है!",
  },
  {
    id: "convex_slope",
    nameEn: "Concave vs. Convex Slope (अवतल व उत्तल ढाल)",
    nameHi: "उत्तल एवं अवतल ढाल",
    category: "Slope Type",
    contourCharacteristicsEn:
      "Convex: widely spaced at top, closely spaced at base. Concave: closely spaced at top, wide at base.",
    contourCharacteristicsHi:
      "उत्तल ढाल: शीर्ष पर दूर-दूर, आधार पर पास-पास। अवतल ढाल: शीर्ष पर पास-पास, आधार पर दूर-दूर।",
    vi: 20,
    he: 450,
    examTipEn: "Concave slopes provide full intervisibility between two points; convex slopes block line of sight.",
    examTipHi: "अवतल ढाल में दोनों बिंदु आपस में दिखाई देते हैं (Intervisibility), उत्तल ढाल में दृष्टि बाधित होती है।",
  },
];

export default function ToposheetMasterSandbox({
  onClose,
  lang = "en",
}: ToposheetMasterSandboxProps) {
  const [activeTab, setActiveTab] = useState<
    "contour_profiles" | "grid_reference" | "gradient_calculator" | "soi_legend" | "intervisibility"
  >("contour_profiles");

  // Selected Landform
  const [selectedLandformId, setSelectedLandformId] = useState<TopoLandformId>("conical_hill");
  const landform =
    TOPO_LANDFORMS_CATALOGUE.find((l) => l.id === selectedLandformId) ||
    TOPO_LANDFORMS_CATALOGUE[0];

  // Grid Reference Coordinates State
  const [eastingBase] = useState<number>(24);
  const [northingBase] = useState<number>(68);
  const [eastingTenth, setEastingTenth] = useState<number>(7);
  const [northingTenth, setNorthingTenth] = useState<number>(3);

  // Gradient Math Interactive State
  const [gradientVI, setGradientVI] = useState<number>(60); // 60 meters vertical interval
  const [gradientHE, setGradientHE] = useState<number>(1200); // 1200 meters horizontal ground distance

  // Intervisibility Simulation State
  const [pointAElevation, setPointAElevation] = useState<number>(450);
  const [pointBElevation, setPointBElevation] = useState<number>(250);
  const [obstacleElevation, setObstacleElevation] = useState<number>(380);

  // Math Calculations
  const gradientDenominator = gradientVI > 0 ? (gradientHE / gradientVI).toFixed(0) : "0";
  const slopeAngle = ((Math.atan(gradientVI / (gradientHE || 1)) * 180) / Math.PI).toFixed(1);
  const verticalExaggeration = (50000 / 2000).toFixed(1); // 1:50,000 horizontal vs 1:2,000 vertical = 25x

  const midpointSightElevation = (pointAElevation + pointBElevation) / 2;
  const isIntervisible = obstacleElevation < midpointSightElevation;
  const elevationClearance = Math.abs(midpointSightElevation - obstacleElevation);

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 select-none overflow-hidden font-sans">
      {/* Top Navigation & Mastermind Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <Map className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white tracking-wide">
                {lang === "hi"
                  ? "सर्वे ऑफ इंडिया 1:50,000 टोपोशीट मास्टर सैंडबॉक्स"
                  : "Survey of India 1:50,000 Toposheet Master Sandbox"}
              </h2>
              <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                CBSE 30-Mark Practical
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {lang === "hi"
                ? "समोच्च रेखाओं से 3D उच्चावच प्रोफाइल, ढाल प्रवणता, 6-अंकीय ग्रिड संदर्भ एवं अंतर्दृश्यता"
                : "Contour-to-Relief Profiles, Slope Gradient Math, 6-Figure Grid Reference & Intervisibility"}
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="hidden lg:flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab("contour_profiles")}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeTab === "contour_profiles"
                ? "bg-emerald-500 text-slate-950 font-bold shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            🏔️ {lang === "hi" ? "समोच्च प्रोफाइल (10 भूरूप)" : "Contour Profiles (10 Landforms)"}
          </button>
          <button
            onClick={() => setActiveTab("grid_reference")}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeTab === "grid_reference"
                ? "bg-emerald-500 text-slate-950 font-bold shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            🎯 {lang === "hi" ? "ग्रिड संदर्भ (4 व 6 अंक)" : "Grid Ref (4 & 6 Figure)"}
          </button>
          <button
            onClick={() => setActiveTab("gradient_calculator")}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeTab === "gradient_calculator"
                ? "bg-emerald-500 text-slate-950 font-bold shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            📐 {lang === "hi" ? "प्रवणता एवं अतिशयोक्ति" : "Gradient & V.E. Math"}
          </button>
          <button
            onClick={() => setActiveTab("intervisibility")}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeTab === "intervisibility"
                ? "bg-emerald-500 text-slate-950 font-bold shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            👁️ {lang === "hi" ? "अंतर्दृश्यता (Intervisibility)" : "Intervisibility"}
          </button>
          <button
            onClick={() => setActiveTab("soi_legend")}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeTab === "soi_legend"
                ? "bg-emerald-500 text-slate-950 font-bold shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            🗺️ {lang === "hi" ? "रूढ़ चिह्न गाइड" : "SOI Conventional Signs"}
          </button>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition"
            title="Close Toposheet Sandbox"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Mobile Tab Selector */}
      <div className="lg:hidden flex overflow-x-auto gap-1 p-2 bg-slate-900 border-b border-slate-800 text-xs font-semibold">
        {[
          { id: "contour_profiles", label: "🏔️ Contours" },
          { id: "grid_reference", label: "🎯 Grid Ref" },
          { id: "gradient_calculator", label: "📐 Gradient" },
          { id: "intervisibility", label: "👁️ Visibility" },
          { id: "soi_legend", label: "🗺️ Signs" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id as any)}
            className={`px-3 py-1 rounded-lg whitespace-nowrap transition ${
              activeTab === t.id ? "bg-emerald-500 text-slate-950 font-bold" : "text-slate-400 bg-slate-800"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Main Studio Body */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* TAB 1: 10 CONTOUR RELIEF LANDFORMS PROFILE ENGINE */}
        {activeTab === "contour_profiles" && (
          <>
            {/* Left SVG Stage: Topographic Plan View + Cross-Section Profile */}
            <div className="flex-1 flex flex-col p-4 bg-slate-950 border-b md:border-b-0 md:border-r border-slate-800 overflow-y-auto custom-scrollbar">
              {/* Landform Selector Chips */}
              <div className="flex gap-1.5 overflow-x-auto pb-2 mb-3 shrink-0 text-xs font-semibold">
                {TOPO_LANDFORMS_CATALOGUE.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedLandformId(item.id)}
                    className={`px-3 py-1.5 rounded-xl whitespace-nowrap border transition ${
                      selectedLandformId === item.id
                        ? "bg-emerald-500 text-slate-950 border-emerald-400 font-bold shadow"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                    }`}
                  >
                    {lang === "hi" ? item.nameHi : item.nameEn.split(" (")[0]}
                  </button>
                ))}
              </div>

              {/* Master SVG Canvas */}
              <div className="flex-1 min-h-[320px] bg-slate-900 rounded-2xl border border-slate-800 p-4 relative flex items-center justify-center overflow-hidden">
                <svg viewBox="0 0 600 360" className="w-full h-full max-h-[360px]">
                  {/* Top Area: Plan View Contours */}
                  <rect x="20" y="15" width="560" height="155" fill="#090f1d" rx="10" stroke="#334155" />
                  <text x="35" y="38" fill="#38bdf8" fontSize="11" fontWeight="bold">
                    1:50,000 Survey of India Sheet (Contour Plan View · V.I. = 20m)
                  </text>

                  {/* Section Line A-B */}
                  <line x1="60" y1="95" x2="540" y2="95" stroke="#f43f5e" strokeWidth="2" strokeDasharray="6 3" />
                  <circle cx="60" cy="95" r="4" fill="#f43f5e" />
                  <circle cx="540" cy="95" r="4" fill="#f43f5e" />
                  <text x="45" y="100" fill="#f43f5e" fontSize="13" fontWeight="bold">A</text>
                  <text x="548" y="100" fill="#f43f5e" fontSize="13" fontWeight="bold">B</text>

                  {/* Dynamic Topo Contour Patterns */}
                  {selectedLandformId === "conical_hill" && (
                    <g>
                      <circle cx="300" cy="95" r="65" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <circle cx="300" cy="95" r="45" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <circle cx="300" cy="95" r="25" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <circle cx="300" cy="95" r="8" fill="#f59e0b" />
                      <text x="300" y="99" textAnchor="middle" fill="#1e293b" fontSize="8" fontWeight="bold">·460</text>
                      <text x="370" y="100" fill="#f59e0b" fontSize="9">400m</text>
                      <text x="350" y="80" fill="#f59e0b" fontSize="9">420m</text>
                      <text x="330" y="65" fill="#f59e0b" fontSize="9">440m</text>
                    </g>
                  )}

                  {selectedLandformId === "plateau" && (
                    <g>
                      <ellipse cx="300" cy="95" rx="120" ry="55" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                      <ellipse cx="300" cy="95" rx="100" ry="42" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <ellipse cx="300" cy="95" rx="80" ry="30" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
                      <text x="300" y="100" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="bold">Flat Summit (500m Tableland)</text>
                      <text x="425" y="98" fill="#f59e0b" fontSize="9">460m</text>
                      <text x="405" y="85" fill="#f59e0b" fontSize="9">480m</text>
                    </g>
                  )}

                  {selectedLandformId === "v_valley" && (
                    <g>
                      <path d="M 160,40 Q 300,95 160,150" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                      <path d="M 220,45 Q 330,95 220,145" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <path d="M 280,50 Q 360,95 280,140" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
                      <line x1="120" y1="95" x2="480" y2="95" stroke="#06b6d4" strokeWidth="3.5" />
                      <text x="440" y="85" fill="#06b6d4" fontSize="10" fontWeight="bold">River Flow →</text>
                      <text x="140" y="45" fill="#f59e0b" fontSize="9">200m</text>
                      <text x="200" y="48" fill="#f59e0b" fontSize="9">220m</text>
                      <text x="260" y="52" fill="#f59e0b" fontSize="9">240m</text>
                    </g>
                  )}

                  {selectedLandformId === "cliff" && (
                    <g>
                      <path d="M 180,35 Q 260,95 180,155" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <path d="M 240,35 Q 290,95 240,155" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      {/* Coalescing vertical drop */}
                      <line x1="310" y1="35" x2="310" y2="155" stroke="#ef4444" strokeWidth="5" />
                      <text x="320" y="80" fill="#f87171" fontSize="10" fontWeight="bold">Contours Coalesce (Cliff Edge)</text>
                      <path d="M 380,35 Q 340,95 380,155" fill="none" stroke="#f59e0b" strokeWidth="2" />
                    </g>
                  )}

                  {/* Fallback for other landforms: Ridge, Waterfall, etc. */}
                  {!["conical_hill", "plateau", "v_valley", "cliff"].includes(selectedLandformId) && (
                    <g>
                      <path d="M 140,50 Q 300,70 460,50" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <path d="M 180,80 Q 300,95 420,80" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                      <path d="M 220,110 Q 300,120 380,110" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <text x="300" y="100" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="bold">
                        {landform.nameEn.split(" (")[0]} Contours
                      </text>
                    </g>
                  )}

                  {/* Bottom Area: Generated Elevation Cross-Section Profile */}
                  <rect x="20" y="185" width="560" height="160" fill="#1e293b" rx="10" stroke="#334155" />
                  <text x="35" y="208" fill="#34d399" fontSize="11" fontWeight="bold">
                    Elevation Profile along Section A–B (Reconstructed Relief)
                  </text>

                  {/* Elevation Grid Lines */}
                  {[320, 280, 240].map((y, i) => (
                    <g key={i}>
                      <line x1="50" y1={y} x2="550" y2={y} stroke="#334155" strokeDasharray="3 3" />
                      <text x="555" y={y + 3} fill="#64748b" fontSize="9 font-mono">
                        {(i + 1) * 100 + 100}m
                      </text>
                    </g>
                  ))}

                  {/* Profile Curve */}
                  {selectedLandformId === "conical_hill" && (
                    <path
                      d="M 60,320 Q 300,215 540,320 Z"
                      fill="rgba(245, 158, 11, 0.25)"
                      stroke="#f59e0b"
                      strokeWidth="3"
                    />
                  )}

                  {selectedLandformId === "plateau" && (
                    <path
                      d="M 60,320 L 180,240 L 420,240 L 540,320 Z"
                      fill="rgba(56, 189, 248, 0.25)"
                      stroke="#38bdf8"
                      strokeWidth="3"
                    />
                  )}

                  {selectedLandformId === "v_valley" && (
                    <path
                      d="M 60,230 L 300,320 L 540,230 L 540,320 L 60,320 Z"
                      fill="rgba(16, 185, 129, 0.25)"
                      stroke="#10b981"
                      strokeWidth="3"
                    />
                  )}

                  {selectedLandformId === "cliff" && (
                    <path
                      d="M 60,320 L 310,210 L 310,320 L 540,320 Z"
                      fill="rgba(239, 68, 68, 0.25)"
                      stroke="#ef4444"
                      strokeWidth="3"
                    />
                  )}

                  {!["conical_hill", "plateau", "v_valley", "cliff"].includes(selectedLandformId) && (
                    <path
                      d="M 60,310 Q 180,240 300,260 T 540,310 Z"
                      fill="rgba(168, 85, 247, 0.25)"
                      stroke="#a855f7"
                      strokeWidth="3"
                    />
                  )}

                  <text x="300" y="300" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
                    {landform.nameEn}
                  </text>
                </svg>
              </div>

              {/* Live Morphometry & Slope Card */}
              <div className="mt-3 p-3.5 bg-slate-900 border border-slate-800 rounded-2xl flex flex-wrap items-center justify-between text-xs shrink-0">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Relief Classification</span>
                  <span className="font-bold text-amber-400 text-sm">{landform.nameEn}</span>
                  <span className="text-slate-400 text-[11px] block mt-0.5">
                    {lang === "hi" ? landform.contourCharacteristicsHi : landform.contourCharacteristicsEn}
                  </span>
                </div>
                <div className="text-right font-mono text-[11px] text-emerald-400 font-bold">
                  <div>V.I. = 20 Meters</div>
                  <div>H.E. = {landform.he} Meters</div>
                </div>
              </div>
            </div>

            {/* Right Pedagogy Column */}
            <div className="w-full md:w-80 bg-slate-900/60 p-4 space-y-4 overflow-y-auto custom-scrollbar shrink-0 text-xs">
              <div className="p-4 bg-slate-900 border border-emerald-500/30 rounded-2xl space-y-2">
                <span className="font-bold text-emerald-400 text-sm">
                  {lang === "hi" ? "समोच्च रेखा नियम" : "Golden Contour Rules"}
                </span>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  {lang === "hi"
                    ? "1. समोच्च रेखाएं कभी एक-दूसरे को नहीं काटतीं (अपवाद: ओवरहैंगिंग क्लिफ)। 2. समोच्च रेखाएं जितनी पास होंगी, ढाल उतना तीव्र होगा। 3. दूर-दूर समोच्च रेखाएं मंद ढाल दर्शाती हैं। 4. V-आकार की समोच्च रेखाएं नदी घाटी दर्शाती हैं जो उद्गम की ओर इंगित करती हैं।"
                    : "1. Contours never cross or intersect each other (only exception: overhanging cliff). 2. Close contours signify steep slope. 3. Widely spaced contours signify gentle slope. 4. V-contours point upstream (towards source)."}
                </p>
              </div>

              <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                <span className="text-[10px] text-slate-400 font-mono uppercase">CBSE Toposheet Question Type:</span>
                <p className="text-slate-200 font-semibold text-[11px]">
                  &quot;Draw a cross-section profile between points A and B and identify the landform.&quot;
                </p>
              </div>

              <div className="p-3.5 bg-amber-500/10 border border-amber-500/20 rounded-xl space-y-1 text-[11px]">
                <span className="font-bold text-amber-300 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{lang === "hi" ? "पीजीटी परीक्षक टिप:" : "PGT Examiner Secret:"}</span>
                </span>
                <p className="text-slate-300 leading-relaxed">
                  {lang === "hi" ? landform.examTipHi : landform.examTipEn}
                </p>
              </div>
            </div>
          </>
        )}

        {/* TAB 2: 4-FIGURE & 6-FIGURE GRID REFERENCE ENGINE */}
        {activeTab === "grid_reference" && (
          <div className="flex-1 p-6 flex flex-col lg:flex-row items-center justify-center gap-8 overflow-y-auto">
            {/* 10x10 Grid Square Canvas */}
            <div className="w-full max-w-sm bg-slate-900 border-2 border-emerald-500/50 rounded-2xl p-5 shadow-2xl space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2 text-xs">
                <span className="font-bold text-white flex items-center gap-1.5">
                  <Crosshair className="w-4 h-4 text-emerald-400" />
                  <span>1 km² Grid Square (Eastings: 24–25, Northings: 68–69)</span>
                </span>
              </div>

              <div className="relative aspect-square w-full bg-slate-950 border border-slate-700 rounded-xl p-2">
                <div className="grid grid-cols-10 grid-rows-10 w-full h-full gap-0.5">
                  {Array.from({ length: 100 }, (_, idx) => {
                    const ex = idx % 10;
                    const ny = 9 - Math.floor(idx / 10);
                    const isSelected = ex === eastingTenth && ny === northingTenth;
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          setEastingTenth(ex);
                          setNorthingTenth(ny);
                        }}
                        className={`w-full h-full rounded-sm transition ${
                          isSelected
                            ? "bg-rose-500 text-white animate-pulse"
                            : "bg-slate-900/60 hover:bg-slate-800 border border-slate-800/40"
                        }`}
                        title={`Easting ${ex}, Northing ${ny}`}
                      />
                    );
                  })}
                </div>
              </div>

              <p className="text-[11px] text-center text-slate-400">
                Click any cell in the 10×10 grid above to pin-point a feature to within 100 meters.
              </p>
            </div>

            {/* Calculations & Readouts */}
            <div className="w-full max-w-md space-y-4 text-xs">
              <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                <span className="text-sm font-bold text-emerald-400 block">
                  Grid Reference Coordinates Breakdown
                </span>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase font-mono">4-Figure Grid Reference:</span>
                  <div className="text-2xl font-bold text-amber-400 font-mono">
                    {eastingBase}{northingBase}
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Designates the bottom-left corner of the entire 1 sq. km survey square.
                  </p>
                </div>

                <div className="p-3.5 bg-slate-950 rounded-xl border border-emerald-500/40 space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase font-mono">6-Figure Grid Reference:</span>
                  <div className="text-3xl font-bold text-emerald-400 font-mono tracking-wider">
                    {eastingBase}<span className="text-amber-400">{eastingTenth}</span> {northingBase}<span className="text-amber-400">{northingTenth}</span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Pinpoints the exact point within 100 meters resolution on ground.
                  </p>
                </div>

                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-[11px] text-emerald-300 leading-relaxed">
                  📖 <strong>Mnemonic Rule:</strong> Eastings increase to the East (read first); Northings increase to the North (read second). <em>&quot;Walk along the corridor first, then climb the stairs!&quot;</em>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: GRADIENT & VERTICAL EXAGGERATION CALCULATOR */}
        {activeTab === "gradient_calculator" && (
          <div className="flex-1 p-6 flex flex-col md:flex-row items-center justify-center gap-6 overflow-y-auto">
            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 text-xs">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm border-b border-slate-800 pb-2">
                <Calculator className="w-4 h-4" />
                <span>Slope Gradient Mathematical Formula</span>
              </div>

              <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl font-mono text-center space-y-1">
                <div className="text-xs text-slate-400">Gradient = Vertical Interval (V.I.) / Horizontal Equivalent (H.E.)</div>
                <div className="text-lg font-bold text-amber-400">
                  {gradientVI}m / {gradientHE}m
                </div>
              </div>

              {/* Sliders */}
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span className="text-slate-300">Vertical Interval (V.I.):</span>
                    <span className="font-mono text-emerald-400 font-bold">{gradientVI} meters</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="200"
                    step="20"
                    value={gradientVI}
                    onChange={(e) => setGradientVI(Number(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span className="text-slate-300">Horizontal Equivalent (H.E.):</span>
                    <span className="font-mono text-sky-400 font-bold">{gradientHE} meters</span>
                  </div>
                  <input
                    type="range"
                    min="200"
                    max="3000"
                    step="100"
                    value={gradientHE}
                    onChange={(e) => setGradientHE(Number(e.target.value))}
                    className="w-full accent-sky-500"
                  />
                </div>
              </div>

              {/* Output */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <div className="p-3 bg-slate-950 rounded-xl border border-emerald-500/30 text-center">
                  <span className="text-[10px] text-slate-400 font-mono uppercase block">Gradient Ratio</span>
                  <span className="text-xl font-bold text-emerald-400 font-mono">1 in {gradientDenominator}</span>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-sky-500/30 text-center">
                  <span className="text-[10px] text-slate-400 font-mono uppercase block">Slope Angle</span>
                  <span className="text-xl font-bold text-sky-400 font-mono">{slopeAngle}°</span>
                </div>
              </div>
            </div>

            {/* Vertical Exaggeration Explanation Card */}
            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 text-xs">
              <span className="text-sm font-bold text-amber-400 block">Vertical Exaggeration (V.E.) Formula</span>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                In relief cross-sections, vertical relief is greatly magnified compared to horizontal ground distance to make gentle topographic variations clearly discernible.
              </p>
              <div className="p-3 bg-slate-950 rounded-xl font-mono space-y-1">
                <div>Horizontal Scale: 1:50,000 (1 cm = 500 m)</div>
                <div>Vertical Scale: 1:2,000 (1 cm = 20 m)</div>
                <div className="text-amber-400 font-bold pt-1">
                  V.E. = 50,000 / 2,000 = {verticalExaggeration}× Exaggeration
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: INTERVISIBILITY SIMULATION */}
        {activeTab === "intervisibility" && (
          <div className="flex-1 p-6 flex flex-col md:flex-row items-center justify-center gap-6 overflow-y-auto">
            <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 text-xs">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <span className="font-bold text-emerald-400 text-sm">Line of Sight / Intervisibility</span>
                <span
                  className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] ${
                    isIntervisible
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                      : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                  }`}
                >
                  {isIntervisible ? "Points Are Intervisible" : "Line of Sight Obstructed"}
                </span>
              </div>

              {/* Sight Line Diagram */}
              <div className="h-44 bg-slate-950 rounded-xl border border-slate-800 relative overflow-hidden flex items-center justify-center p-3">
                <svg viewBox="0 0 400 130" className="w-full h-full">
                  {/* Base Line */}
                  <line x1="20" y1="110" x2="380" y2="110" stroke="#334155" strokeWidth="1" strokeDasharray="3,3" />

                  {/* Obstacle Hill */}
                  {(() => {
                    const hillPeakY = Math.max(15, 110 - ((obstacleElevation - 100) / 450) * 85);
                    const ptAY = Math.max(15, 110 - ((pointAElevation - 100) / 450) * 85);
                    const ptBY = Math.max(15, 110 - ((pointBElevation - 100) / 450) * 85);
                    return (
                      <>
                        <path
                          d={`M 130,110 Q 200,${hillPeakY} 270,110 Z`}
                          fill="#1e293b"
                          stroke={isIntervisible ? "#64748b" : "#f43f5e"}
                          strokeWidth="2"
                        />
                        <text x="200" y={Math.max(22, hillPeakY - 6)} textAnchor="middle" fill="#facc15" fontSize="10" fontWeight="bold">
                          Hill ({obstacleElevation}m)
                        </text>

                        {/* Point A */}
                        <circle cx="40" cy={ptAY} r="6" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
                        <text x="40" y={ptAY - 10} textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="bold">
                          A ({pointAElevation}m)
                        </text>

                        {/* Point B */}
                        <circle cx="360" cy={ptBY} r="6" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
                        <text x="360" y={ptBY - 10} textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="bold">
                          B ({pointBElevation}m)
                        </text>

                        {/* Sight Ray */}
                        <line
                          x1="40"
                          y1={ptAY}
                          x2="360"
                          y2={ptBY}
                          stroke={isIntervisible ? "#10b981" : "#ef4444"}
                          strokeWidth="2.5"
                          strokeDasharray={isIntervisible ? "none" : "5 3"}
                        />
                      </>
                    );
                  })()}
                </svg>
              </div>

              {/* Interactive Elevation Sliders */}
              <div className="space-y-2.5">
                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span className="text-emerald-400">Station A Elevation:</span>
                    <span className="font-mono text-emerald-400 font-bold">{pointAElevation} m</span>
                  </div>
                  <input
                    type="range"
                    min="200"
                    max="550"
                    step="25"
                    value={pointAElevation}
                    onChange={(e) => setPointAElevation(Number(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span className="text-amber-400">Intermediate Obstacle Hill:</span>
                    <span className="font-mono text-amber-400 font-bold">{obstacleElevation} m</span>
                  </div>
                  <input
                    type="range"
                    min="150"
                    max="500"
                    step="10"
                    value={obstacleElevation}
                    onChange={(e) => setObstacleElevation(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span className="text-sky-400">Station B Elevation:</span>
                    <span className="font-mono text-sky-400 font-bold">{pointBElevation} m</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="500"
                    step="25"
                    value={pointBElevation}
                    onChange={(e) => setPointBElevation(Number(e.target.value))}
                    className="w-full accent-sky-500"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl text-[11px] text-slate-300 leading-relaxed border border-slate-800 space-y-1">
                <div className="flex justify-between font-mono text-[10px] text-slate-400 border-b border-slate-800 pb-1">
                  <span>Midpoint Sight Line: <strong>{midpointSightElevation.toFixed(0)}m</strong></span>
                  <span>
                    Status:{" "}
                    <strong className={isIntervisible ? "text-emerald-400" : "text-rose-400"}>
                      {isIntervisible
                        ? `Clears by ${elevationClearance.toFixed(0)}m`
                        : `Blocked by ${elevationClearance.toFixed(0)}m`}
                    </strong>
                  </span>
                </div>
                <div>
                  💡 <strong>CBSE Board Rule:</strong> Two stations A and B on a toposheet are intervisible only if no intermediate contour ridge exceeds the elevation of the straight line joining them.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: SURVEY OF INDIA CONVENTIONAL SIGNS */}
        {activeTab === "soi_legend" && (
          <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
            <div className="max-w-4xl mx-auto space-y-4">
              <div className="border-b border-slate-800 pb-2 flex justify-between items-center text-xs">
                <span className="font-bold text-white text-sm">Official Survey of India Conventional Signs Legend</span>
                <span className="text-slate-400 font-mono">1:50,000 Metric Specification</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                {[
                  { name: "Metalled Road (पक्की सड़क)", sym: "═", col: "#ef4444", desc: "Two red parallel lines with solid infill; primary vehicular artery." },
                  { name: "Unmetalled Road / Track (कच्ची सड़क)", sym: "╍", col: "#ef4444", desc: "Dashed red lines; dry-season cart and tractor traffic." },
                  { name: "Perennial River (सदा नीरा नदी)", sym: "〰", col: "#38bdf8", desc: "Blue tinted stream indicating continuous surface water flow." },
                  { name: "Dry Seasonal Stream (शुष्क नाला)", sym: "╌", col: "#94a3b8", desc: "Broken black line; water flows only during rainy monsoon months." },
                  { name: "Nucleated Settlement (सघन बस्ती)", sym: "■■", col: "#ef4444", desc: "Dense cluster of red squares indicating permanent residential brick houses." },
                  { name: "Spot Height (e.g. · 452)", sym: "· 452", col: "#f8fafc", desc: "Exact elevation point above MSL determined by precise field levelling." },
                  { name: "Triangulation Station (▲ 512)", sym: "▲ 512", col: "#f8fafc", desc: "Apex of primary trigonometrical survey pillar on mountain summit." },
                  { name: "Bench Mark (BM 224)", sym: "BM", col: "#f8fafc", desc: "Permanent surveyor height engraved on public masonry or bridges." },
                  { name: "Relative Height (e.g. 25r)", sym: "25r", col: "#38bdf8", desc: "Height difference between top and base of tank, sand dune or river bank." },
                  { name: "Dense Jungle (सघन वन)", sym: "♣♣", col: "#22c55e", desc: "Green color wash indicating reserved forest and dense tree cover." },
                  { name: "Cultivable Land (कृषि भूमि)", sym: "🌾", col: "#eab308", desc: "Yellow color wash indicating cultivated agricultural farmlands." },
                  { name: "Barren Land (बंजर भूमि)", sym: "◻", col: "#cbd5e1", desc: "White color wash indicating stony waste, sheet rock and uncultivated soil." },
                ].map((s, idx) => (
                  <div key={idx} className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-xs">{s.name}</span>
                      <span className="font-mono text-base font-bold" style={{ color: s.col }}>{s.sym}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
