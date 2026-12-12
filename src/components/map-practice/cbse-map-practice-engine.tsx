"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  MapPin,
  Award,
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Eye,
  EyeOff,
  Clock,
  Compass,
  ArrowRight,
  Crosshair,
  Filter,
  Layers,
  Ruler,
  AlertTriangle,
  Target,
  BookOpen,
  Info,
  Maximize2,
} from "lucide-react";
import confetti from "canvas-confetti";
import {
  CBSE_MAP_PRACTICE_ITEMS,
  CBSE_EXTENDED_MAP_ITEMS,
  MapPracticeItem,
} from "@/data/cbse-map-practice-data";
import {
  calculateHaversineDistanceKm,
  calculateMapErrorMm,
  evaluateCbseMarkingTolerance,
  getCorrectiveDirectionHint,
  projectIndiaToSvg,
  unprojectSvgToIndia,
  projectWorldToSvg,
  unprojectSvgToWorld,
  CbseMarkingEvaluation,
  CBSE_MARKING_RULES,
  CBSE_MAP_SCALES,
} from "@/lib/map/cbse-tolerance-engine";

interface CbseMapPracticeEngineProps {
  onFlyToLocation?: (coords: { lat: number; lng: number; zoom?: number }) => void;
  onClose?: () => void;
  lang?: "en" | "hi";
}

// Key polygon control points for India outline [lat, lng]
const INDIA_OUTLINE_POINTS: [number, number][] = [
  [37.1, 76.8], // Indira Col apex
  [35.5, 77.8], // Karakoram Pass
  [34.5, 78.8], // Aksai Chin ridge
  [33.7, 78.9], // Pangong Tso
  [32.7, 79.3], // Demchok
  [31.8, 78.7], // Shipki La
  [30.2, 81.0], // Lipulekh
  [29.0, 81.5], // Nepal frontier
  [28.8, 83.5], // Central Nepal crest
  [27.7, 88.1], // Kanchenjunga / Sikkim border
  [27.4, 88.8], // Nathu La
  [28.1, 91.5], // Bhutan frontier
  [27.6, 92.0], // Tawang
  [28.2, 97.4], // Kibithu eastern apex
  [26.0, 95.0], // Patkai Range
  [24.5, 94.2], // Manipur frontier
  [21.9, 92.9], // Mizoram southern loop
  [23.8, 91.3], // Tripura salient
  [25.1, 91.0], // Meghalaya escarpment
  [25.0, 88.5], // Bengal frontier
  [21.6, 88.2], // Sundarbans coast
  [20.3, 86.7], // Mahanadi mouth
  [19.7, 85.3], // Chilika Lake
  [17.7, 83.3], // Visakhapatnam
  [16.2, 81.5], // Krishna-Godavari Delta
  [13.1, 80.3], // Chennai coast
  [10.3, 79.8], // Point Calimere
  [9.3, 79.1],  // Palk Strait
  [8.08, 77.54], // Kanyakumari cape
  [8.5, 76.9],  // Thiruvananthapuram
  [9.9, 76.2],  // Kochi (Malabar)
  [11.2, 75.8], // Kozhikode
  [12.9, 74.8], // Mangalore
  [15.4, 73.8], // Marmagao (Goa)
  [17.0, 73.3], // Ratnagiri
  [18.9, 72.8], // Mumbai
  [20.4, 72.8], // Daman
  [20.7, 70.9], // Somnath / Diu
  [22.2, 69.0], // Dwarka
  [22.9, 70.2], // Kandla (Gulf of Kachchh)
  [23.7, 68.2], // Great Rann of Kachchh
  [25.7, 71.3], // Barmer
  [27.0, 70.9], // Jaisalmer
  [29.9, 73.8], // Ganganagar
  [31.6, 74.6], // Amritsar / Wagah
  [32.7, 74.8], // Jammu
  [34.0, 74.2], // Pir Panjal / Baramulla
  [36.0, 75.0], // Hunza / Karakoram
  [37.1, 76.8], // Return to Indira Col
];

// Combined dataset for rich practice
const ALL_PRACTICE_ITEMS = [...CBSE_MAP_PRACTICE_ITEMS, ...CBSE_EXTENDED_MAP_ITEMS];

export default function CbseMapPracticeEngine({
  onFlyToLocation,
  onClose,
  lang = "en",
}: CbseMapPracticeEngineProps) {
  // Practice Modes:
  // "pinpoint": Interactive Click Pinpointing with ±1.5 mm tolerance evaluation
  // "identify": CBSE Section E Board Identification (A, B, C, D)
  // "catalog": NCERT Syllabus & Marking Keys Reference Catalog
  const [activeEngineMode, setActiveEngineMode] = useState<"pinpoint" | "identify" | "catalog">("pinpoint");

  const [selectedCategory, setSelectedCategory] = useState<
    "CLASS_XI_WORLD" | "CLASS_XI_INDIA" | "CLASS_XII_WORLD" | "CLASS_XII_INDIA"
  >("CLASS_XII_INDIA");

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [mistakes, setMistakes] = useState<MapPracticeItem[]>([]);
  const [timerSeconds, setTimerSeconds] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(true);

  // Pinpoint interactive state
  const [userClickCoords, setUserClickCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [toleranceEvaluation, setToleranceEvaluation] = useState<CbseMarkingEvaluation | null>(null);
  const [hoverCoords, setHoverCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [showReferenceLines, setShowReferenceLines] = useState(true);
  const [showToleranceHalo, setShowToleranceHalo] = useState(true);
  const [catalogSearch, setCatalogSearch] = useState("");

  const svgMapRef = useRef<SVGSVGElement | null>(null);

  // Filter items for current category
  const currentItems = ALL_PRACTICE_ITEMS.filter(
    (item) => item.category === selectedCategory
  );
  const currentItem = currentItems[currentIndex] || currentItems[0];

  const isIndiaCategory = selectedCategory.includes("INDIA");

  // Timer countdown for identification mode
  useEffect(() => {
    if (!isTimerActive || completed || isAnswerRevealed || activeEngineMode !== "identify") return;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          setIsAnswerRevealed(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerActive, completed, isAnswerRevealed, currentIndex, activeEngineMode]);

  // Handle map click in Pinpointing Mode
  const handleMapCanvasClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (isAnswerRevealed || !svgMapRef.current) return;

    const rect = svgMapRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // SVG viewBox dimensions are 540 x 580
    const scaleX = 540 / rect.width;
    const scaleY = 580 / rect.height;
    const svgX = clickX * scaleX;
    const svgY = clickY * scaleY;

    const [userLat, userLng] = isIndiaCategory
      ? unprojectSvgToIndia(svgX, svgY, 540, 580)
      : unprojectSvgToWorld(svgX, svgY, 540, 580);
    setUserClickCoords({ lat: userLat, lng: userLng });

    // Calculate Haversine distance from target
    const targetLat = currentItem.coordinates[0];
    const targetLng = currentItem.coordinates[1];
    const distanceKm = calculateHaversineDistanceKm(userLat, userLng, targetLat, targetLng);

    // Evaluate against CBSE board ±1.5 mm stencil tolerance
    const scale = isIndiaCategory ? CBSE_MAP_SCALES.BOARD_EXAM_SHEET : CBSE_MAP_SCALES.PRACTICE_ATLAS;
    const evalResult = evaluateCbseMarkingTolerance(distanceKm, scale);
    setToleranceEvaluation(evalResult);
    setIsAnswerRevealed(true);

    if (evalResult.marksAwarded === 1.0) {
      setScore((s) => s + 1);
      try {
        confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
      } catch (e) {
        // ignore
      }
    } else if (evalResult.marksAwarded === 0.5) {
      setScore((s) => s + 0.5);
    } else {
      setMistakes((prev) => [...prev, currentItem]);
    }
  };

  // Track hover coordinate
  const handleMapMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgMapRef.current) return;
    const rect = svgMapRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    const scaleX = 540 / rect.width;
    const scaleY = 580 / rect.height;
    const svgX = clickX * scaleX;
    const svgY = clickY * scaleY;

    const [lat, lng] = isIndiaCategory
      ? unprojectSvgToIndia(svgX, svgY, 540, 580)
      : unprojectSvgToWorld(svgX, svgY, 540, 580);
    setHoverCoords({ lat, lng });
  };

  const handleSelectOption = (option: string) => {
    if (isAnswerRevealed) return;
    setSelectedAnswer(option);
    setIsAnswerRevealed(true);

    const isCorrect =
      option === currentItem.nameEn || option === currentItem.nameHi;

    if (isCorrect) {
      setScore((s) => s + 1);
    } else {
      setMistakes((prev) => [...prev, currentItem]);
    }

    if (onFlyToLocation && currentItem.coordinates) {
      onFlyToLocation({
        lat: currentItem.coordinates[0],
        lng: currentItem.coordinates[1],
        zoom: currentItem.category.includes("INDIA") ? 7 : 4,
      });
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < currentItems.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
      setUserClickCoords(null);
      setToleranceEvaluation(null);
      setIsAnswerRevealed(false);
      setTimerSeconds(30);
    } else {
      setCompleted(true);
      if (score >= currentItems.length * 0.7) {
        try {
          confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        } catch (e) {
          // ignore
        }
      }
    }
  };

  const handleReset = (cat = selectedCategory) => {
    setSelectedCategory(cat);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setUserClickCoords(null);
    setToleranceEvaluation(null);
    setIsAnswerRevealed(false);
    setScore(0);
    setCompleted(false);
    setMistakes([]);
    setTimerSeconds(30);
  };

  // Convert India boundary points to SVG path
  const svgIndiaOutlinePath = INDIA_OUTLINE_POINTS.map(([lat, lng], idx) => {
    const [x, y] = projectIndiaToSvg(lat, lng, 540, 580);
    return `${idx === 0 ? "M" : "L"} ${x},${y}`;
  }).join(" ") + " Z";

  // Coordinates of current landmark projected
  const [targetSvgX, targetSvgY] = currentItem
    ? isIndiaCategory
      ? projectIndiaToSvg(currentItem.coordinates[0], currentItem.coordinates[1], 540, 580)
      : projectWorldToSvg(currentItem.coordinates[0], currentItem.coordinates[1], 540, 580)
    : [270, 290];

  // User click projected
  const [userSvgX, userSvgY] = userClickCoords
    ? isIndiaCategory
      ? projectIndiaToSvg(userClickCoords.lat, userClickCoords.lng, 540, 580)
      : projectWorldToSvg(userClickCoords.lat, userClickCoords.lng, 540, 580)
    : [0, 0];

  // Tolerance radius in SVG pixels:
  // Tolerance is 1.5 mm at 1:15,000,000 = 22.5 km.
  // Full India height in km is ~3214 km, mapped to ~500 SVG pixels.
  // So 22.5 km = ~3.5 SVG pixels; for high-DPI visibility, we draw with minimum radius ~8-12px.
  const toleranceCircleRadius = Math.max(8, Math.round((22.5 / 3214) * 500 * 2));

  // Tropic of Cancer (23.5°N) endpoints
  const [tocStartX, tocStartY] = projectIndiaToSvg(23.5, 68.5, 540, 580);
  const [tocEndX, tocEndY] = projectIndiaToSvg(23.5, 93.0, 540, 580);

  // Standard Meridian (82.5°E) endpoints
  const [smStartX, smStartY] = projectIndiaToSvg(36.0, 82.5, 540, 580);
  const [smEndX, smEndY] = projectIndiaToSvg(9.0, 82.5, 540, 580);

  return (
    <div className="w-full h-full bg-slate-950 text-slate-100 flex flex-col overflow-hidden select-none">
      {/* Top Header */}
      <div className="p-3.5 border-b border-slate-800 bg-slate-900/80 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-sky-500 flex items-center justify-center text-white shadow-lg">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-sm text-white">
                {lang === "hi"
                  ? "सीबीएसई बोर्ड मानचित्र परिशुद्धता एवं अंकन मूल्यांकन इंजन"
                  : "CBSE Board Map Precision Engine & Marking Keys"}
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                ±1.5 mm Tolerance Verified
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Official CBSE Subject Code 029 Evaluator Marking Scheme with Millimeter Radial Error Feedback
            </p>
          </div>
        </div>

        {/* Engine Mode Tabs & Category Selector */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Mode Switcher */}
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-semibold">
            <button
              onClick={() => setActiveEngineMode("pinpoint")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition ${
                activeEngineMode === "pinpoint"
                  ? "bg-emerald-600 text-white shadow"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Crosshair className="w-3.5 h-3.5" />
              <span>{lang === "hi" ? "अंकन परीक्षा (±1.5 मिमी)" : "Pinpoint Mode (±1.5mm)"}</span>
            </button>
            <button
              onClick={() => setActiveEngineMode("identify")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition ${
                activeEngineMode === "identify"
                  ? "bg-amber-600 text-white shadow"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>{lang === "hi" ? "पहचान (खंड ई)" : "Identify Mode (Section E)"}</span>
            </button>
            <button
              onClick={() => setActiveEngineMode("catalog")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition ${
                activeEngineMode === "catalog"
                  ? "bg-sky-600 text-white shadow"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{lang === "hi" ? "अंकन कुंजी सूची" : "Marking Keys Vault"}</span>
            </button>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => handleReset("CLASS_XII_INDIA")}
              className={`px-2.5 py-1 rounded-lg font-medium transition ${
                selectedCategory === "CLASS_XII_INDIA"
                  ? "bg-slate-800 text-emerald-400 font-bold border border-emerald-500/40"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              XII India
            </button>
            <button
              onClick={() => handleReset("CLASS_XI_INDIA")}
              className={`px-2.5 py-1 rounded-lg font-medium transition ${
                selectedCategory === "CLASS_XI_INDIA"
                  ? "bg-slate-800 text-emerald-400 font-bold border border-emerald-500/40"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              XI India
            </button>
            <button
              onClick={() => handleReset("CLASS_XII_WORLD")}
              className={`px-2.5 py-1 rounded-lg font-medium transition ${
                selectedCategory === "CLASS_XII_WORLD"
                  ? "bg-slate-800 text-emerald-400 font-bold border border-emerald-500/40"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              XII World
            </button>
            <button
              onClick={() => handleReset("CLASS_XI_WORLD")}
              className={`px-2.5 py-1 rounded-lg font-medium transition ${
                selectedCategory === "CLASS_XI_WORLD"
                  ? "bg-slate-800 text-emerald-400 font-bold border border-emerald-500/40"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              XI World
            </button>
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
        {/* Left Side: Interactive SVG Outline Map Canvas */}
        <div className="flex-1 relative bg-slate-950 flex flex-col items-center justify-center p-3 border-r border-slate-800 overflow-hidden">
          {/* Map Top Controls Bar */}
          <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between text-xs pointer-events-none">
            <div className="flex items-center gap-2 pointer-events-auto bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700/80 shadow-lg">
              <span className="text-[11px] font-mono text-emerald-400 font-semibold">
                {isIndiaCategory ? "India Outline Map (1:15M Sheet)" : "World Outline Map (Mercator)"}
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-[10px] text-slate-300 font-mono">
                Cursor: {hoverCoords ? `${hoverCoords.lat.toFixed(1)}°N, ${hoverCoords.lng.toFixed(1)}°E` : "Hover over map"}
              </span>
            </div>

            <div className="flex items-center gap-1 pointer-events-auto bg-slate-900/90 backdrop-blur-md p-1 rounded-xl border border-slate-700/80 text-[11px]">
              <button
                onClick={() => setShowReferenceLines(!showReferenceLines)}
                className={`px-2 py-0.5 rounded-lg transition font-medium ${
                  showReferenceLines ? "bg-slate-800 text-amber-300" : "text-slate-400 hover:text-white"
                }`}
                title="Toggle Tropic of Cancer (23.5°N) and Standard Meridian (82.5°E)"
              >
                23.5°N / 82.5°E
              </button>
              <button
                onClick={() => setShowToleranceHalo(!showToleranceHalo)}
                className={`px-2 py-0.5 rounded-lg transition font-medium ${
                  showToleranceHalo ? "bg-slate-800 text-emerald-300" : "text-slate-400 hover:text-white"
                }`}
                title="Toggle CBSE ±1.5 mm scoring stencil ring"
              >
                ±1.5mm Stencil
              </button>
            </div>
          </div>

          {/* SVG Canvas */}
          <div className="w-full h-full max-w-[540px] max-h-[580px] flex items-center justify-center relative">
            <svg
              ref={svgMapRef}
              viewBox="0 0 540 580"
              className={`w-full h-full max-h-[580px] filter drop-shadow-2xl ${
                activeEngineMode === "pinpoint" && !isAnswerRevealed
                  ? "cursor-crosshair"
                  : "cursor-default"
              }`}
              onClick={handleMapCanvasClick}
              onMouseMove={handleMapMouseMove}
            >
              <defs>
                {/* Radial Gradient for CBSE Target Stencil */}
                <radialGradient id="targetToleranceGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                  <stop offset="70%" stopColor="#10b981" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </radialGradient>

                <radialGradient id="userClickPulse" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.1" />
                </radialGradient>

                {/* Grid Pattern */}
                <pattern id="cartoGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(148, 163, 184, 0.05)" strokeWidth="1" />
                </pattern>
              </defs>

              {/* Background Cartographic Grid */}
              <rect width="540" height="580" fill="#030712" />
              <rect width="540" height="580" fill="url(#cartoGrid)" />

              {/* Ocean Tint */}
              <rect width="540" height="580" fill="#0f172a" opacity="0.4" />

              {isIndiaCategory ? (
                <>
                  {/* India Landmass Polygonal Outline */}
                  <path
                    d={svgIndiaOutlinePath}
                    fill="#1e293b"
                    stroke="#475569"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                    className="transition-colors hover:fill-slate-800/80"
                  />

                  {/* Andaman & Nicobar Islands */}
                  <g fill="#334155" stroke="#475569" strokeWidth="1.2">
                    <circle cx="452" cy="415" r="5" />
                    <circle cx="456" cy="435" r="4.5" />
                    <circle cx="462" cy="465" r="6" />
                    <circle cx="466" cy="495" r="7" />
                    <text x="460" y="405" fill="#64748b" fontSize="8" textAnchor="middle">Andaman & Nicobar</text>
                  </g>

                  {/* Lakshadweep Islands */}
                  <g fill="#334155" stroke="#475569" strokeWidth="1.2">
                    <circle cx="115" cy="425" r="3.5" />
                    <circle cx="118" cy="445" r="4" />
                    <circle cx="125" cy="495" r="3" />
                    <text x="115" y="415" fill="#64748b" fontSize="8" textAnchor="middle">Lakshadweep</text>
                  </g>

                  {/* Reference Lines (Tropic of Cancer & Standard Meridian) */}
                  {showReferenceLines && (
                    <>
                      {/* Tropic of Cancer (23.5°N) */}
                      <g>
                        <line
                          x1={tocStartX}
                          y1={tocStartY}
                          x2={tocEndX}
                          y2={tocEndY}
                          stroke="#f59e0b"
                          strokeWidth="1.6"
                          strokeDasharray="5,4"
                          opacity="0.75"
                        />
                        <text
                          x={tocEndX + 6}
                          y={tocEndY + 3}
                          fill="#f59e0b"
                          fontSize="9"
                          fontWeight="bold"
                          fontFamily="monospace"
                        >
                          23.5°N (कर्क रेखा)
                        </text>
                      </g>

                      {/* Standard Meridian (82.5°E) */}
                      <g>
                        <line
                          x1={smStartX}
                          y1={smStartY}
                          x2={smEndX}
                          y2={smEndY}
                          stroke="#38bdf8"
                          strokeWidth="1.6"
                          strokeDasharray="5,4"
                          opacity="0.75"
                        />
                        <text
                          x={smStartX + 4}
                          y={smStartY + 10}
                          fill="#38bdf8"
                          fontSize="9"
                          fontWeight="bold"
                          fontFamily="monospace"
                        >
                          82°30&apos;E (मानक याम्योत्तर)
                        </text>
                      </g>
                    </>
                  )}

                  {/* Section E Mode Letters (A, B, C, D, E) or Current Target Bullseye */}
                  {activeEngineMode === "identify" && !isAnswerRevealed && (
                    <g transform={`translate(${targetSvgX}, ${targetSvgY})`} className="animate-bounce">
                      <circle r="14" fill="#f59e0b" stroke="#ffffff" strokeWidth="2.5" className="shadow-lg" />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="#0f172a"
                        fontSize="12"
                        fontWeight="900"
                        fontFamily="sans-serif"
                      >
                        A
                      </text>
                      <circle r="22" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.8" />
                    </g>
                  )}

                  {/* Target Landmark Bullseye & Tolerance Circle (when revealed) */}
                  {isAnswerRevealed && (
                    <g>
                      {/* ±1.5 mm Tolerance Circle stencil */}
                      {showToleranceHalo && (
                        <g>
                          <circle
                            cx={targetSvgX}
                            cy={targetSvgY}
                            r={toleranceCircleRadius}
                            fill="url(#targetToleranceGlow)"
                            stroke="#10b981"
                            strokeWidth="1.8"
                            strokeDasharray="4,3"
                          />
                          <text
                            x={targetSvgX}
                            y={targetSvgY - toleranceCircleRadius - 4}
                            textAnchor="middle"
                            fill="#10b981"
                            fontSize="9"
                            fontWeight="bold"
                          >
                            CBSE ±1.5 mm Circle
                          </text>
                        </g>
                      )}

                      {/* Official Landmark Bullseye Star */}
                      <g transform={`translate(${targetSvgX}, ${targetSvgY})`}>
                        <circle r="7" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
                        <circle r="2.5" fill="#ffffff" />
                      </g>

                      {/* Conventional Symbol Label */}
                      <text
                        x={targetSvgX + 12}
                        y={targetSvgY + 4}
                        fill="#ffffff"
                        fontSize="11"
                        fontWeight="bold"
                        className="drop-shadow"
                      >
                        {currentItem.markingRubric?.symbolUnicode || "▲"} {currentItem.nameEn}
                      </text>
                    </g>
                  )}

                  {/* User Click Pin & Error Vector (Pinpoint Mode) */}
                  {userClickCoords && (
                    <g>
                      {/* Error Vector connecting user pin to true location */}
                      <line
                        x1={userSvgX}
                        y1={userSvgY}
                        x2={targetSvgX}
                        y2={targetSvgY}
                        stroke="#f43f5e"
                        strokeWidth="2.2"
                        strokeDasharray="4,4"
                      />

                      {/* Distance Badge along vector */}
                      {toleranceEvaluation && (
                        <g transform={`translate(${(userSvgX + targetSvgX) / 2}, ${(userSvgY + targetSvgY) / 2})`}>
                          <rect
                            x="-38"
                            y="-11"
                            width="76"
                            height="22"
                            rx="5"
                            fill="#0f172a"
                            stroke="#f43f5e"
                            strokeWidth="1.2"
                          />
                          <text
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill="#f43f5e"
                            fontSize="10"
                            fontWeight="bold"
                            fontFamily="monospace"
                          >
                            {toleranceEvaluation.errorOffsetMm}mm ({toleranceEvaluation.errorDistanceKm}km)
                          </text>
                        </g>
                      )}

                      {/* User's Dropped Pin */}
                      <g transform={`translate(${userSvgX}, ${userSvgY})`}>
                        <circle r="12" fill="url(#userClickPulse)" />
                        <circle r="6" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
                        <circle r="2" fill="#0f172a" />
                      </g>
                    </g>
                  )}
                </>
              ) : (
                /* Interactive Schematic World Map Canvas for Classes XI & XII World */
                <g>
                  {/* World Ocean Background */}
                  <rect x="25" y="45" width="490" height="490" rx="14" fill="#0f172a" stroke="#334155" strokeWidth="2" />

                  {/* Equator & Meridians */}
                  <line x1="25" y1="290" x2="515" y2="290" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,4" opacity="0.4" />
                  <text x="35" y="285" fill="#f59e0b" fontSize="8" opacity="0.6">0° Equator</text>

                  <line x1="270" y1="45" x2="270" y2="535" stroke="#38bdf8" strokeWidth="1" strokeDasharray="4,4" opacity="0.4" />
                  <text x="275" y="60" fill="#38bdf8" fontSize="8" opacity="0.6">0° Prime Meridian</text>

                  {/* Continents (Simplified Geo Schematics) */}
                  {/* North America */}
                  <path d="M 60,90 L 170,90 L 160,180 L 120,240 L 90,200 L 60,130 Z" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                  <text x="110" y="140" fill="#64748b" fontSize="9" textAnchor="middle">North America</text>

                  {/* South America */}
                  <path d="M 125,270 L 180,280 L 165,390 L 145,430 L 120,330 Z" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                  <text x="145" y="340" fill="#64748b" fontSize="9" textAnchor="middle">South America</text>

                  {/* Eurasia */}
                  <path d="M 230,80 L 470,80 L 480,180 L 400,240 L 330,190 L 260,130 Z" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                  <text x="360" y="130" fill="#64748b" fontSize="9" textAnchor="middle">Eurasia</text>

                  {/* Africa */}
                  <path d="M 240,200 L 310,210 L 315,350 L 280,390 L 245,280 Z" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                  <text x="280" y="280" fill="#64748b" fontSize="9" textAnchor="middle">Africa</text>

                  {/* Australia */}
                  <path d="M 400,340 L 475,340 L 470,410 L 410,410 Z" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                  <text x="440" y="380" fill="#64748b" fontSize="8" textAnchor="middle">Australia</text>

                  {/* Section E Mode Letter Marker */}
                  {activeEngineMode === "identify" && !isAnswerRevealed && (
                    <g transform={`translate(${targetSvgX}, ${targetSvgY})`} className="animate-bounce">
                      <circle r="14" fill="#f59e0b" stroke="#ffffff" strokeWidth="2.5" className="shadow-lg" />
                      <text textAnchor="middle" dominantBaseline="central" fill="#0f172a" fontSize="12" fontWeight="900">
                        A
                      </text>
                      <circle r="22" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.8" />
                    </g>
                  )}

                  {/* Target Landmark Bullseye & Tolerance Circle (when revealed) */}
                  {isAnswerRevealed && (
                    <g>
                      <circle
                        cx={targetSvgX}
                        cy={targetSvgY}
                        r={16}
                        fill="rgba(16, 185, 129, 0.2)"
                        stroke="#10b981"
                        strokeWidth="1.8"
                        strokeDasharray="4,3"
                      />
                      <g transform={`translate(${targetSvgX}, ${targetSvgY})`}>
                        <circle r="7" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
                        <circle r="2.5" fill="#ffffff" />
                      </g>
                      <text
                        x={targetSvgX + 10}
                        y={targetSvgY - 8}
                        fill="#ffffff"
                        fontSize="11"
                        fontWeight="bold"
                        className="drop-shadow"
                      >
                        {currentItem.markingRubric?.symbolUnicode || "★"} {currentItem.nameEn}
                      </text>
                    </g>
                  )}

                  {/* User Click Pin & Error Vector for World Map */}
                  {userClickCoords && (
                    <g>
                      <line
                        x1={userSvgX}
                        y1={userSvgY}
                        x2={targetSvgX}
                        y2={targetSvgY}
                        stroke="#f43f5e"
                        strokeWidth="2.2"
                        strokeDasharray="4,4"
                      />

                      {toleranceEvaluation && (
                        <g transform={`translate(${(userSvgX + targetSvgX) / 2}, ${(userSvgY + targetSvgY) / 2})`}>
                          <rect x="-38" y="-11" width="76" height="22" rx="5" fill="#0f172a" stroke="#f43f5e" strokeWidth="1.2" />
                          <text textAnchor="middle" dominantBaseline="central" fill="#f43f5e" fontSize="10" fontWeight="bold" fontFamily="monospace">
                            {toleranceEvaluation.errorOffsetMm}mm ({toleranceEvaluation.errorDistanceKm}km)
                          </text>
                        </g>
                      )}

                      <g transform={`translate(${userSvgX}, ${userSvgY})`}>
                        <circle r="12" fill="url(#userClickPulse)" />
                        <circle r="6" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
                        <circle r="2" fill="#0f172a" />
                      </g>
                    </g>
                  )}
                </g>
              )}
            </svg>
          </div>

          {/* Bottom Interactive Instructions Overlay */}
          <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between text-xs pointer-events-none">
            <div className="bg-slate-900/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-slate-700/80 text-slate-300 text-[11px] shadow-lg pointer-events-auto flex items-center gap-2">
              <Crosshair className="w-3.5 h-3.5 text-emerald-400" />
              <span>
                {activeEngineMode === "pinpoint"
                  ? isAnswerRevealed
                    ? "Click 'Next Landmark' to continue assessment"
                    : "Click directly on the outline map where this landmark is situated"
                  : "Review the question prompt on the right and select the correct feature"}
              </span>
            </div>

            <div className="bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700/80 text-[11px] font-mono text-amber-300 pointer-events-auto">
              CBSE Code: 029 Map Section E
            </div>
          </div>
        </div>

        {/* Right Side: Questions, Tolerances & Marking Scheme Panel */}
        <div className="w-full md:w-96 lg:w-[420px] bg-slate-900/95 border-t md:border-t-0 md:border-l border-slate-800 p-5 overflow-y-auto flex flex-col justify-between shrink-0 space-y-4">
          {activeEngineMode === "catalog" ? (
            /* Catalog / Marking Keys Vault Browser */
            <div className="space-y-4 flex-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-sky-400" />
                  <h3 className="font-bold text-sm text-white">CBSE Marking Keys Vault</h3>
                </div>
                <span className="text-[10px] font-mono text-slate-400">{ALL_PRACTICE_ITEMS.length} Items</span>
              </div>

              {/* Search Filter */}
              <input
                type="text"
                placeholder="Search mines, ports, oilfields, peaks..."
                value={catalogSearch}
                onChange={(e) => setCatalogSearch(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500"
              />

              {/* Landmark List */}
              <div className="space-y-2.5 max-h-[70vh] overflow-y-auto pr-1">
                {ALL_PRACTICE_ITEMS.filter((item) =>
                  catalogSearch === "" ||
                  item.nameEn.toLowerCase().includes(catalogSearch.toLowerCase()) ||
                  item.subCategory.toLowerCase().includes(catalogSearch.toLowerCase()) ||
                  item.stateEn?.toLowerCase().includes(catalogSearch.toLowerCase())
                ).map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 space-y-2 text-xs transition"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-bold text-white flex items-center gap-1.5">
                          <span className="text-amber-400 text-sm">
                            {item.markingRubric?.symbolUnicode || "▲"}
                          </span>
                          <span>{item.nameEn}</span>
                        </div>
                        <div className="text-[11px] text-slate-400 font-hindi">{item.nameHi}</div>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/25 shrink-0">
                        {item.examFrequency}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400 bg-slate-900/60 p-2 rounded-lg border border-slate-800/80">
                      <div>
                        <span className="text-slate-500 block">Location / State:</span>
                        <strong className="text-slate-200">{item.stateEn || "National"}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block">CBSE Symbol:</span>
                        <strong className="text-emerald-300">{item.markingRubric?.correctSymbol || "Conventional Sign"}</strong>
                      </div>
                    </div>

                    {item.markingRubric && (
                      <div className="p-2 rounded-lg bg-emerald-950/20 border border-emerald-800/30 text-[10px] space-y-1">
                        <div className="text-emerald-300 font-semibold">
                          CBSE Marking Key: Locating ({item.markingRubric.locatingMarks}) + Symbol ({item.markingRubric.symbolLabelMarks}) = 1.0 Mark
                        </div>
                        <div className="text-slate-300 leading-relaxed">
                          {item.markingRubric.markingRuleEn}
                        </div>
                        <div className="text-rose-300/90 text-[10px]">
                          <strong>Common Pitfall:</strong> {item.markingRubric.commonPitfallsEn}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : !completed ? (
            /* Question Assessment Panel */
            <div className="space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                {/* Header Progress & Score */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-emerald-400 font-bold font-mono">
                      {currentIndex + 1} / {currentItems.length}
                    </span>
                    <span className="text-slate-400">
                      Board Score: <strong className="text-emerald-400 text-sm font-mono">{score.toFixed(1)}</strong> / {currentItems.length}
                    </span>
                  </div>

                  {activeEngineMode === "identify" && (
                    <div className="flex items-center gap-1.5 font-mono text-amber-300">
                      <Clock className="w-3.5 h-3.5" />
                      <span className={timerSeconds <= 5 ? "text-rose-400 animate-pulse font-bold" : ""}>
                        00:{String(timerSeconds).padStart(2, "0")}s
                      </span>
                    </div>
                  )}
                </div>

                {/* Prompt Card */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                      {currentItem.subCategory}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      Target: {currentItem.coordinates[0].toFixed(2)}°N, {currentItem.coordinates[1].toFixed(2)}°E
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white leading-relaxed">
                    {activeEngineMode === "pinpoint" ? (
                      lang === "hi"
                        ? `मानचित्र पर दिए गए स्थान का अंकन करें: ${currentItem.nameHi} (${currentItem.descriptionHi})`
                        : `Locate and label on the outline map: ${currentItem.nameEn} (${currentItem.descriptionEn})`
                    ) : (
                      lang === "hi"
                        ? `मानचित्र पर अक्षर 'A' द्वारा दर्शाए गए स्थान की पहचान करें: ${currentItem.descriptionHi}`
                        : `Identify the feature marked by alphabet 'A' on the outline map: ${currentItem.descriptionEn}`
                    )}
                  </h3>
                </div>

                {/* Pinpoint Mode Tolerance Feedback Card (when clicked) */}
                {activeEngineMode === "pinpoint" && toleranceEvaluation && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs space-y-2 ${
                      toleranceEvaluation.status === "FULL_MARKS"
                        ? "bg-emerald-950/40 border-emerald-500/60 text-emerald-200"
                        : toleranceEvaluation.status === "BORDERLINE"
                        ? "bg-amber-950/40 border-amber-500/60 text-amber-200"
                        : "bg-rose-950/40 border-rose-500/60 text-rose-200"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold">
                      <span>{toleranceEvaluation.verdictTitleEn}</span>
                      <span className="font-mono text-sm">+{toleranceEvaluation.marksAwarded.toFixed(1)} Mark</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 p-2 rounded-lg bg-slate-950/60 border border-slate-800 text-[11px] font-mono">
                      <div>
                        <span className="text-slate-400 block text-[10px]">Real Distance Error:</span>
                        <strong>{toleranceEvaluation.errorDistanceKm} km</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">Map Deviation:</span>
                        <strong>{toleranceEvaluation.errorOffsetMm} mm (±1.5mm max)</strong>
                      </div>
                    </div>

                    <p className="text-[11px] leading-relaxed text-slate-200">
                      {toleranceEvaluation.verdictFeedbackEn}
                    </p>

                    {/* Corrective Hint */}
                    {userClickCoords && (
                      <div className="text-[11px] text-amber-300 font-semibold flex items-center gap-1">
                        <Compass className="w-3.5 h-3.5" />
                        <span>
                          {getCorrectiveDirectionHint(
                            userClickCoords.lat,
                            userClickCoords.lng,
                            currentItem.coordinates[0],
                            currentItem.coordinates[1]
                          ).hintEn}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Identification Mode Options (when in identify mode) */}
                {activeEngineMode === "identify" && (
                  <div className="space-y-2">
                    {(currentItem.options || [
                      currentItem.nameEn,
                      "Alternative Feature A",
                      "Alternative Feature B",
                      "Alternative Feature C",
                    ]).map((opt, i) => {
                      const isCorrect = opt === currentItem.nameEn;
                      const isUserChoice = selectedAnswer === opt;

                      let btnClass = "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700";
                      if (isAnswerRevealed) {
                        if (isCorrect) {
                          btnClass = "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold";
                        } else if (isUserChoice && !isCorrect) {
                          btnClass = "bg-rose-500/20 border-rose-500 text-rose-300";
                        }
                      }

                      return (
                        <button
                          key={i}
                          onClick={() => handleSelectOption(opt)}
                          disabled={isAnswerRevealed}
                          className={`w-full p-3 rounded-xl border text-xs text-left transition flex items-center justify-between ${btnClass}`}
                        >
                          <span>{opt}</span>
                          {isAnswerRevealed && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          )}
                          {isAnswerRevealed && isUserChoice && !isCorrect && (
                            <XCircle className="w-4 h-4 text-rose-400" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* CBSE Official Marking Scheme Explanatory Card */}
                {isAnswerRevealed && (
                  <div className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-amber-400 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>NCERT Landmark: {currentItem.nameEn}</span>
                      </span>

                      {onFlyToLocation && (
                        <button
                          onClick={() =>
                            onFlyToLocation({
                              lat: currentItem.coordinates[0],
                              lng: currentItem.coordinates[1],
                              zoom: isIndiaCategory ? 7 : 4,
                            })
                          }
                          className="text-[11px] text-sky-400 hover:underline flex items-center gap-1 font-semibold"
                        >
                          <Crosshair className="w-3 h-3" />
                          <span>3D Inspect</span>
                        </button>
                      )}
                    </div>

                    <div className="text-[11px] text-slate-300 leading-relaxed">
                      {lang === "hi" ? currentItem.descriptionHi : currentItem.descriptionEn}
                    </div>

                    {currentItem.markingRubric && (
                      <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[10px] space-y-1 text-slate-300">
                        <div className="font-bold text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Official Marking Scheme Key (Subject Code 029)</span>
                        </div>
                        <div>
                          <strong>Prescribed Cartographic Symbol:</strong>{" "}
                          <span className="text-amber-300">{currentItem.markingRubric.correctSymbol}</span>
                        </div>
                        <div>
                          <strong>Mark Distribution:</strong> Locating ({currentItem.markingRubric.locatingMarks}) + Labeling ({currentItem.markingRubric.symbolLabelMarks}) = 1.0 Mark
                        </div>
                        <div className="text-rose-400">
                          <strong>Common Candidate Pitfall:</strong> {currentItem.markingRubric.commonPitfallsEn}
                        </div>
                      </div>
                    )}

                    <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-800">
                      {currentItem.ncertChapter}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs">
                <button
                  onClick={() => setIsAnswerRevealed(!isAnswerRevealed)}
                  className="text-slate-400 hover:text-white flex items-center gap-1 text-[11px]"
                >
                  {isAnswerRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{isAnswerRevealed ? "Hide Solution" : "Reveal Marking Key"}</span>
                </button>

                <button
                  onClick={handleNext}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition flex items-center gap-1.5 shadow"
                >
                  <span>{currentIndex + 1 === currentItems.length ? "Finish Assessment" : "Next Landmark"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* Test Complete Results Card */
            <div className="w-full bg-slate-950/70 border border-slate-800 rounded-2xl p-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 mx-auto">
                <Award className="w-7 h-7" />
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-bold text-white">CBSE Map Examination Complete!</h3>
                <p className="text-xs text-slate-400">
                  Total Score: <strong className="text-emerald-400 text-base font-mono">{score.toFixed(1)}</strong> / {currentItems.length}
                </p>
                <p className="text-[11px] text-slate-400">
                  {score >= currentItems.length * 0.8
                    ? "🌟 Outstanding precision! Well within CBSE ±1.5 mm stencil accuracy."
                    : "⚠️ Good effort! Review highlighted landmarks and state boundary anchors."}
                </p>
              </div>

              {/* Mistakes Review */}
              {mistakes.length > 0 && (
                <div className="text-left bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-2 text-xs">
                  <span className="font-bold text-rose-400 text-[11px] block uppercase">
                    Landmarks to Revise ({mistakes.length}):
                  </span>
                  <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                    {mistakes.map((m) => (
                      <div key={m.id} className="text-[11px] text-slate-300 py-0.5 border-b border-slate-800/50">
                        <div className="font-semibold text-white">{m.nameEn}</div>
                        <div className="text-[10px] text-slate-400">{m.stateEn || m.subCategory} • {m.markingRubric?.correctSymbol || "Symbol"}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-center gap-2 pt-2">
                <button
                  onClick={() => handleReset()}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retry Category</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
