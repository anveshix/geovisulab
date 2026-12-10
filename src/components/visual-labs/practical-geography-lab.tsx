"use client";

import React, { useState } from "react";
import {
  Ruler,
  Layers,
  MapPin,
  Sparkles,
} from "lucide-react";

interface PracticalGeographyLabProps {
  onClose?: () => void;
  lang?: "en" | "hi";
}

export default function PracticalGeographyLab({
  onClose,
  lang = "en",
}: PracticalGeographyLabProps) {
  const [activeModule, setActiveModule] = useState<
    "scale" | "time" | "projection" | "contour" | "stats" | "gis" | "grid_ref" | "symbols"
  >("contour");

  // Module 1: Scale Converter State
  const [rfDenominator, setRfDenominator] = useState<number>(50000);
  const [mapDistanceCm, setMapDistanceCm] = useState<number>(6.4);

  // Module 2: Time Calculator State
  const [baseTimeHour, setBaseTimeHour] = useState<number>(12); // 12:00 PM GMT
  const [targetLongitude, setTargetLongitude] = useState<number>(82.5); // 82°30'E IST
  const [targetDirection, setTargetDirection] = useState<"E" | "W">("E");

  // Module 3: Map Projections
  const [selectedProjection, setSelectedProjection] = useState<"conic" | "mercator">("conic");

  // Module 4: Contour Cross-Section & Gradient
  const [selectedContourLandform, setSelectedContourLandform] = useState<
    "conical_hill" | "plateau" | "v_valley" | "u_valley" | "cliff" | "ridge"
  >("v_valley");
  const [viMeters, setViMeters] = useState<number>(40);
  const [heMeters, setHeMeters] = useState<number>(800);

  // Module 5: Statistics & Thematic Maps
  const [statNumbers, setStatNumbers] = useState<string>("24, 38, 42, 55, 61, 74, 85");

  // Module 6: GIS Buffer & Overlay
  const [gisBufferRadius, setGisBufferRadius] = useState<number>(5);
  const [isOverlayActive, setIsOverlayActive] = useState<boolean>(true);

  // Module 7: 4 & 6-Figure Grid Reference Solver
  const [eastingBase] = useState<number>(18);
  const [northingBase] = useState<number>(42);
  const [eastingTenth, setEastingTenth] = useState<number>(6);
  const [northingTenth, setNorthingTenth] = useState<number>(4);

  // Module 8: Survey of India Symbols Filter
  const [symbolFilter, setSymbolFilter] = useState<"all" | "transport" | "water" | "settlement" | "relief">("all");

  // Scale Calculations: 1 cm on map = (rfDenominator / 100,000) km
  const groundDistanceKm = ((mapDistanceCm * rfDenominator) / 100000).toFixed(2);
  const groundDistanceMeters = ((mapDistanceCm * rfDenominator) / 100).toFixed(0);

  // Time Calculations: 1 degree = 4 minutes
  const timeDifferenceMins = targetLongitude * 4;
  const timeDiffHours = (timeDifferenceMins / 60).toFixed(1);
  const calculatedTimeMinsTotal =
    targetDirection === "E"
      ? baseTimeHour * 60 + timeDifferenceMins
      : baseTimeHour * 60 - timeDifferenceMins;
  const normalizedMins = (calculatedTimeMinsTotal + 1440) % 1440;
  const normalizedHour = Math.floor(normalizedMins / 60);
  const normalizedMin = Math.round(normalizedMins % 60);

  // Gradient Math: Gradient = V.I. / H.E.
  const gradientDenom = viMeters > 0 ? (heMeters / viMeters).toFixed(0) : "0";
  const slopeAngleDeg = ((Math.atan(viMeters / (heMeters || 1)) * 180) / Math.PI).toFixed(1);

  // Statistical Math
  const parsedNumbers = statNumbers
    .split(",")
    .map((n) => parseFloat(n.trim()))
    .filter((n) => !isNaN(n));
  const calcSum = parsedNumbers.reduce((a, b) => a + b, 0);
  const calcMean = parsedNumbers.length > 0 ? (calcSum / parsedNumbers.length).toFixed(2) : "0";
  const sortedNumbers = [...parsedNumbers].sort((a, b) => a - b);
  const calcMedian =
    sortedNumbers.length > 0
      ? sortedNumbers.length % 2 === 0
        ? ((sortedNumbers[sortedNumbers.length / 2 - 1] + sortedNumbers[sortedNumbers.length / 2]) / 2).toFixed(2)
        : sortedNumbers[Math.floor(sortedNumbers.length / 2)].toFixed(2)
      : "0";

  // Survey of India Symbols Data
  const SOI_SYMBOLS = [
    { nameEn: "Metalled Road (पक्की सड़क)", cat: "transport", symbol: "═", color: "#f43f5e", desc: "Double parallel red line with solid infill" },
    { nameEn: "Unmetalled Road / Cart Track (कच्ची सड़क)", cat: "transport", symbol: "╍", color: "#f43f5e", desc: "Single broken or dashed red line" },
    { nameEn: "Perennial River / Stream (सदा नीरा नदी)", cat: "water", symbol: "〰", color: "#38bdf8", desc: "Solid blue ribbon indicating water year-round" },
    { nameEn: "Dry / Seasonal Stream (शुष्क नाला)", cat: "water", symbol: "╌", color: "#000000", desc: "Black broken line indicating monsoon-only flow" },
    { nameEn: "Nucleated Settlement (सघन बस्ती)", cat: "settlement", symbol: "■■", color: "#f43f5e", desc: "Solid red squares clustered near roads or wells" },
    { nameEn: "Spot Height (स्थानिक ऊंचाई, e.g. · 452)", cat: "relief", symbol: "· 452", color: "#cbd5e1", desc: "Exact elevation above MSL determined by levelling" },
    { nameEn: "Triangulation Station (त्रिकोणीय स्टेशन ▲ 512)", cat: "relief", symbol: "▲ 512", color: "#cbd5e1", desc: "Trigonometrical survey apex on prominent peaks" },
    { nameEn: "Bench Mark (तल चिह्न BM 224)", cat: "relief", symbol: "BM 224", color: "#cbd5e1", desc: "Permanent mark etched on stone or public masonry" },
  ];

  const filteredSymbols = symbolFilter === "all" ? SOI_SYMBOLS : SOI_SYMBOLS.filter((s) => s.cat === symbolFilter);

  return (
    <div className="w-full h-full bg-slate-950 text-slate-100 flex flex-col overflow-hidden select-none">
      {/* Top Header */}
      <div className="p-3.5 border-b border-slate-800 bg-slate-900/60 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-lg">
            <Ruler className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-sm text-white">
                {lang === "hi"
                  ? "सीबीएसई भूगोल प्रयोगात्मक कार्य एवं टोपोशीट प्रयोगशाला"
                  : "CBSE Practical Geography Lab & Toposheet System"}
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/20 text-sky-300 border border-sky-500/30">
                Class XI & XII Practical (30 Marks)
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Survey of India 1:50,000 toposheet grid solver, contour gradient math, scale conversion, and GIS buffer
            </p>
          </div>
        </div>

        {/* Module Selector Pills */}
        <div className="flex flex-wrap items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveModule("contour")}
            className={`px-2.5 py-1.5 rounded-lg transition ${
              activeModule === "contour" ? "bg-emerald-500 text-slate-950 font-bold shadow" : "text-slate-400 hover:text-white"
            }`}
          >
            🏔️ {lang === "hi" ? "समोच्च ढाल" : "Contours & Slope"}
          </button>
          <button
            onClick={() => setActiveModule("grid_ref")}
            className={`px-2.5 py-1.5 rounded-lg transition ${
              activeModule === "grid_ref" ? "bg-emerald-500 text-slate-950 font-bold shadow" : "text-slate-400 hover:text-white"
            }`}
          >
            🎯 {lang === "hi" ? "ग्रिड संदर्भ (4 व 6 अंक)" : "Grid Ref (4 & 6)"}
          </button>
          <button
            onClick={() => setActiveModule("symbols")}
            className={`px-2.5 py-1.5 rounded-lg transition ${
              activeModule === "symbols" ? "bg-emerald-500 text-slate-950 font-bold shadow" : "text-slate-400 hover:text-white"
            }`}
          >
            🗺️ {lang === "hi" ? "रूढ़ चिह्न" : "SOI Symbols"}
          </button>
          <button
            onClick={() => setActiveModule("scale")}
            className={`px-2.5 py-1.5 rounded-lg transition ${
              activeModule === "scale" ? "bg-emerald-500 text-slate-950 font-bold shadow" : "text-slate-400 hover:text-white"
            }`}
          >
            📏 {lang === "hi" ? "मापनी" : "Scale Math"}
          </button>
          <button
            onClick={() => setActiveModule("time")}
            className={`px-2.5 py-1.5 rounded-lg transition ${
              activeModule === "time" ? "bg-emerald-500 text-slate-950 font-bold shadow" : "text-slate-400 hover:text-white"
            }`}
          >
            ⏰ {lang === "hi" ? "देशांतर व समय" : "Time Calc"}
          </button>
          <button
            onClick={() => setActiveModule("gis")}
            className={`px-2.5 py-1.5 rounded-lg transition ${
              activeModule === "gis" ? "bg-emerald-500 text-slate-950 font-bold shadow" : "text-slate-400 hover:text-white"
            }`}
          >
            🛰️ {lang === "hi" ? "जीआईएस बफर" : "GIS Buffer"}
          </button>
        </div>

        {onClose && (
          <button onClick={onClose} className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 ml-2">
            ✕
          </button>
        )}
      </div>

      {/* Main Interactive Stage */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        <div className="flex-1 bg-slate-950 p-4 flex items-center justify-center overflow-auto custom-scrollbar">
          {/* Module 4: Contours & Slope Gradient */}
          {activeModule === "contour" && (
            <div className="w-full max-w-xl space-y-4">
              <div className="relative w-full aspect-[540/340] max-w-xl bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                <svg viewBox="0 0 540 340" className="w-full h-full">
                  <rect x="20" y="20" width="500" height="150" fill="#0f172a" rx="8" stroke="#334155" />
                  <text x="35" y="42" fill="#38bdf8" fontSize="10" fontWeight="bold">
                    Topographic Contour Pattern (Plan View)
                  </text>

                  <line x1="50" y1="100" x2="490" y2="100" stroke="#f43f5e" strokeWidth="2" strokeDasharray="5,3" />
                  <text x="40" y="104" fill="#f43f5e" fontSize="12" fontWeight="bold">A</text>
                  <text x="495" y="104" fill="#f43f5e" fontSize="12" fontWeight="bold">B</text>

                  <rect x="20" y="190" width="500" height="140" fill="#1e293b" rx="8" stroke="#334155" />
                  <text x="35" y="210" fill="#34d399" fontSize="10" fontWeight="bold">
                    Generated Profile along Section A-B (Elevation in Meters)
                  </text>

                  <line x1="50" y1="310" x2="490" y2="310" stroke="#475569" strokeWidth="1" />
                  <text x="495" y="314" fill="#64748b" fontSize="8">100m</text>
                  <line x1="50" y1="270" x2="490" y2="270" stroke="#334155" strokeDasharray="3,3" />
                  <text x="495" y="274" fill="#64748b" fontSize="8">200m</text>
                  <line x1="50" y1="230" x2="490" y2="230" stroke="#334155" strokeDasharray="3,3" />
                  <text x="495" y="234" fill="#64748b" fontSize="8">300m</text>

                  {selectedContourLandform === "v_valley" && (
                    <g>
                      <path d="M 120,40 Q 230,100 120,160" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <path d="M 180,45 Q 260,100 180,155" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <path d="M 240,50 Q 290,100 240,150" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <line x1="100" y1="100" x2="450" y2="100" stroke="#06b6d4" strokeWidth="3" />
                      <text x="350" y="90" fill="#06b6d4" fontSize="9" fontWeight="bold">River Flow →</text>
                      <path d="M 50,220 L 270,310 L 490,220 L 490,310 L 50,310 Z" fill="rgba(16, 185, 129, 0.3)" stroke="#10b981" strokeWidth="2.5" />
                      <text x="270" y="295" fill="#34d399" fontSize="10" fontWeight="bold" textAnchor="middle">Deep V-Shaped Valley Floor</text>
                    </g>
                  )}

                  {selectedContourLandform === "conical_hill" && (
                    <g>
                      <circle cx="270" cy="100" r="60" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <circle cx="270" cy="100" r="40" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <circle cx="270" cy="100" r="20" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <path d="M 120,310 Q 270,210 420,310 Z" fill="rgba(245, 158, 11, 0.3)" stroke="#f59e0b" strokeWidth="2.5" />
                      <text x="270" y="240" fill="#fbbf24" fontSize="10" fontWeight="bold" textAnchor="middle">Conical Hill Summit</text>
                    </g>
                  )}

                  {selectedContourLandform === "plateau" && (
                    <g>
                      <ellipse cx="270" cy="100" rx="90" ry="50" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <ellipse cx="270" cy="100" rx="60" ry="30" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <path d="M 100,310 L 190,230 L 350,230 L 440,310 Z" fill="rgba(14, 165, 233, 0.3)" stroke="#0ea5e9" strokeWidth="2.5" />
                      <text x="270" y="220" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle">Flat Tableland / Plateau Top</text>
                    </g>
                  )}

                  {selectedContourLandform === "cliff" && (
                    <g>
                      <line x1="280" y1="35" x2="280" y2="165" stroke="#ef4444" strokeWidth="4" />
                      <path d="M 120,310 L 280,210 L 280,310 L 440,310 Z" fill="rgba(239, 68, 68, 0.3)" stroke="#ef4444" strokeWidth="2.5" />
                      <text x="280" y="195" fill="#f87171" fontSize="10" fontWeight="bold" textAnchor="middle">Vertical Precipice / Cliff Edge</text>
                    </g>
                  )}
                </svg>
              </div>

              {/* Slope Gradient Math Banner */}
              <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 font-mono uppercase block">CBSE Gradient Formula</span>
                  <span className="font-bold text-amber-400">Gradient = V.I. / H.E.</span>
                  <span className="text-slate-300 ml-2">({viMeters}m / {heMeters}m)</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-emerald-400 font-mono">1 in {gradientDenom}</span>
                  <span className="text-[10px] text-slate-400 block font-mono">{slopeAngleDeg}° slope angle</span>
                </div>
              </div>
            </div>
          )}

          {/* Module 7: Grid Reference Solver (4 & 6 Figure) */}
          {activeModule === "grid_ref" && (
            <div className="w-full max-w-lg space-y-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2 text-xs">
                  <span className="font-bold text-white flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-emerald-400" /> Survey of India 1:50,000 Grid Square
                  </span>
                  <span className="font-mono text-emerald-400 text-xs">Eastings: 18-19 | Northings: 42-43</span>
                </div>

                {/* Interactive 10x10 Grid Square */}
                <div className="relative w-full aspect-square max-w-[280px] mx-auto bg-slate-950 border-2 border-emerald-500/50 rounded-xl overflow-hidden p-2">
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
                          title={`Tenths: Easting ${ex}, Northing ${ny}`}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Grid Reference Results */}
                <div className="grid grid-cols-2 gap-3 text-xs pt-1">
                  <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase font-mono">4-Figure Grid Ref:</span>
                    <div className="text-xl font-bold text-amber-400 font-mono">
                      {eastingBase}{northingBase}
                    </div>
                    <span className="text-[10px] text-slate-400">Designates the entire 1 km² square</span>
                  </div>

                  <div className="p-3 bg-slate-950 border border-emerald-500/30 rounded-xl space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase font-mono">6-Figure Grid Ref:</span>
                    <div className="text-xl font-bold text-emerald-400 font-mono">
                      {eastingBase}{eastingTenth}{northingBase}{northingTenth}
                    </div>
                    <span className="text-[10px] text-slate-400">PIN-points object to within 100m</span>
                  </div>
                </div>

                <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-[11px] text-emerald-300">
                  💡 <strong>Survey of India Rule:</strong> Always read Eastings first (left to right), then Northings (bottom to top) — <em>&quot;Walk along the corridor, then climb the stairs!&quot;</em>
                </div>
              </div>
            </div>
          )}

          {/* Module 8: Survey of India Conventional Signs */}
          {activeModule === "symbols" && (
            <div className="w-full max-w-lg space-y-3">
              <div className="flex gap-1.5 overflow-x-auto pb-1 text-xs">
                {(["all", "transport", "water", "settlement", "relief"] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSymbolFilter(cat)}
                    className={`px-3 py-1 rounded-lg capitalize font-semibold transition ${
                      symbolFilter === cat ? "bg-emerald-500 text-slate-950" : "bg-slate-900 text-slate-400"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {filteredSymbols.map((item, idx) => (
                  <div key={idx} className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{item.nameEn}</span>
                      <span className="font-mono text-sm font-bold" style={{ color: item.color }}>
                        {item.symbol}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Module 1: Scale Converter */}
          {activeModule === "scale" && (
            <div className="w-full max-w-md bg-slate-900/90 border border-slate-700 p-5 rounded-2xl shadow-xl space-y-4 text-xs">
              <h3 className="font-bold text-sm text-emerald-400">
                Representative Fraction (R.F.) Distance Lab
              </h3>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-400">Current Cartographic Scale:</span>
                <div className="text-base font-bold text-white font-mono">
                  1 : {rfDenominator.toLocaleString()}
                </div>
                <div className="text-[11px] text-slate-400">
                  1 cm on map = {(rfDenominator / 100000).toFixed(2)} km on ground
                </div>
              </div>

              <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl space-y-1">
                <div className="text-[11px] text-emerald-300 font-semibold">
                  Measurement Calculation Result:
                </div>
                <div className="text-base font-bold text-white">
                  {mapDistanceCm} cm on map = <span className="text-emerald-400">{groundDistanceKm} km</span> ({groundDistanceMeters} m)
                </div>
              </div>
            </div>
          )}

          {/* Module 2: Time Calculator */}
          {activeModule === "time" && (
            <div className="w-full max-w-md bg-slate-900/90 border border-slate-700 p-5 rounded-2xl shadow-xl space-y-4 text-xs">
              <h3 className="font-bold text-sm text-sky-400">
                Longitude to Local Time Calculator (1° = 4 mins)
              </h3>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Prime Meridian (0° GMT):</span>
                  <span className="font-bold text-white font-mono">{baseTimeHour}:00 (12:00 PM Noon)</span>
                </div>
                <div className="flex justify-between border-t border-slate-800 pt-1">
                  <span className="text-slate-400">Selected Meridian:</span>
                  <span className="font-bold text-emerald-400 font-mono">
                    {targetLongitude}° {targetDirection}
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-800 pt-1">
                  <span className="text-slate-400">Time Difference:</span>
                  <span className="font-bold text-amber-400 font-mono">
                    {timeDiffHours} Hours ({timeDifferenceMins} minutes)
                  </span>
                </div>
              </div>

              <div className="p-3.5 bg-sky-500/10 border border-sky-500/30 rounded-xl">
                <span className="text-[11px] text-sky-300 font-semibold block">Calculated Local Time:</span>
                <div className="text-xl font-bold text-white font-mono mt-0.5">
                  {String(normalizedHour).padStart(2, "0")}:{String(normalizedMin).padStart(2, "0")}{" "}
                  {normalizedHour >= 12 ? "PM" : "AM"}
                </div>
                {targetLongitude === 82.5 && targetDirection === "E" && (
                  <span className="text-[10px] text-emerald-400 font-semibold mt-1 block">
                    ✓ Matches Indian Standard Time (IST = GMT + 5:30)
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Module 6: GIS Buffer */}
          {activeModule === "gis" && (
            <div className="w-full max-w-md bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-3 text-xs">
              <span className="font-bold text-emerald-400 text-sm block">Vector GIS Proximity Buffer</span>
              <p className="text-slate-300 text-[11px]">
                Calculates Euclidean buffer zone polygon around linear river vectors to determine flood risk zones for settlements.
              </p>
              <div className="p-3 bg-slate-950 rounded-xl font-mono text-xs text-slate-300 space-y-1">
                <div>Buffer Radius: <span className="text-emerald-400 font-bold">{gisBufferRadius} km</span></div>
                <div>Overlay Grid: <span className="text-amber-400">{isOverlayActive ? "Active" : "Inactive"}</span></div>
              </div>
            </div>
          )}
        </div>

        {/* Right Controls Column */}
        <div className="w-full lg:w-80 border-t lg:border-t-0 lg:border-l border-slate-800 bg-slate-900/80 p-4 overflow-y-auto space-y-4 text-xs">
          {activeModule === "contour" && (
            <div className="space-y-3">
              <h3 className="font-bold text-sm text-white">Relief Landform:</h3>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: "v_valley", label: "V-Shaped Valley" },
                  { id: "conical_hill", label: "Conical Hill" },
                  { id: "plateau", label: "Plateau" },
                  { id: "cliff", label: "Cliff / Precipice" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedContourLandform(item.id as any)}
                    className={`p-2 rounded-xl text-left border text-[11px] font-semibold transition ${
                      selectedContourLandform === item.id
                        ? "bg-emerald-500/20 border-emerald-500 text-emerald-300"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="pt-2 space-y-2">
                <span className="font-bold text-slate-300 block">Gradient Parameters:</span>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Vertical Interval (V.I.):</span>
                  <span className="font-mono text-emerald-400 font-bold">{viMeters} m</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  step="20"
                  value={viMeters}
                  onChange={(e) => setViMeters(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />

                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Horizontal Equivalent (H.E.):</span>
                  <span className="font-mono text-amber-400 font-bold">{heMeters} m</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="2000"
                  step="100"
                  value={heMeters}
                  onChange={(e) => setHeMeters(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
            </div>
          )}

          {activeModule === "grid_ref" && (
            <div className="space-y-3">
              <h3 className="font-bold text-sm text-white">Grid Reference Controls:</h3>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Click any cell on the 10×10 grid square to the left to update tenths coordinates.
              </p>
              <div className="p-3 bg-slate-950 rounded-xl space-y-2 border border-slate-800">
                <div className="flex justify-between">
                  <span className="text-slate-400">Easting Tenth:</span>
                  <span className="font-mono font-bold text-emerald-400">.{eastingTenth}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Northing Tenth:</span>
                  <span className="font-mono font-bold text-emerald-400">.{northingTenth}</span>
                </div>
              </div>
            </div>
          )}

          {activeModule === "scale" && (
            <div className="space-y-3">
              <h3 className="font-bold text-sm text-white">Scale Slider Controls:</h3>
              <div>
                <span className="text-slate-400 block mb-1">R.F. Denominator: 1:{rfDenominator}</span>
                <input
                  type="range"
                  min="10000"
                  max="250000"
                  step="10000"
                  value={rfDenominator}
                  onChange={(e) => setRfDenominator(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>
              <div>
                <span className="text-slate-400 block mb-1">Map Distance: {mapDistanceCm} cm</span>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="0.5"
                  value={mapDistanceCm}
                  onChange={(e) => setMapDistanceCm(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>
            </div>
          )}

          {activeModule === "time" && (
            <div className="space-y-3">
              <h3 className="font-bold text-sm text-white">Longitude Setting:</h3>
              <input
                type="range"
                min="0"
                max="180"
                step="0.5"
                value={targetLongitude}
                onChange={(e) => setTargetLongitude(Number(e.target.value))}
                className="w-full accent-sky-500"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => setTargetDirection("E")}
                  className={`flex-1 py-1.5 rounded-lg font-bold border transition ${
                    targetDirection === "E" ? "bg-sky-500 text-slate-950" : "bg-slate-950 text-slate-400"
                  }`}
                >
                  East (Ahead)
                </button>
                <button
                  onClick={() => setTargetDirection("W")}
                  className={`flex-1 py-1.5 rounded-lg font-bold border transition ${
                    targetDirection === "W" ? "bg-sky-500 text-slate-950" : "bg-slate-950 text-slate-400"
                  }`}
                >
                  West (Behind)
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
