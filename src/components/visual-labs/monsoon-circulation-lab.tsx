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
} from "lucide-react";

interface MonsoonCirculationLabProps {
  onClose: () => void;
  lang?: "en" | "hi";
}

type MonsoonSeason = "summer_sw" | "winter_ne";
type TeleconnectionMode = "neutral" | "el_nino" | "positive_iod";

export default function MonsoonCirculationLab({
  onClose,
  lang = "en",
}: MonsoonCirculationLabProps) {
  const [season, setSeason] = useState<MonsoonSeason>("summer_sw");
  const [teleconnection, setTeleconnection] = useState<TeleconnectionMode>("neutral");
  const [activeBranch, setActiveBranch] = useState<"arabian_sea" | "bay_of_bengal">("arabian_sea");

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 select-none overflow-hidden">
      {/* Top Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400">
            <Wind className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white tracking-wide">
                {lang === "hi"
                  ? "भारतीय मानसून क्रियाविधि एवं जेट स्ट्रीम प्रयोगशाला"
                  : "Indian Monsoon Mechanism & Jet Stream Lab"}
              </h2>
              <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30">
                Class XI India · Ch 4
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {lang === "hi"
                ? "तिब्बत का तापन, सोमाली जेट, आईटीसीजेड विस्थापन, अल नीनो एवं वर्षा वितरण"
                : "Tibetan Plateau Heating, Somali Jet, ITCZ Migration, ENSO Teleconnections & Rainfall"}
            </p>
          </div>
        </div>

        {/* Season Selector */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setSeason("summer_sw")}
            className={`px-3 py-1.5 rounded-lg transition ${
              season === "summer_sw"
                ? "bg-sky-600 text-white shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            ☀️ {lang === "hi" ? "दक्षिण-पश्चिम मानसून (ग्रीष्म)" : "SW Monsoon (Summer)"}
          </button>
          <button
            onClick={() => setSeason("winter_ne")}
            className={`px-3 py-1.5 rounded-lg transition ${
              season === "winter_ne"
                ? "bg-sky-600 text-white shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            ❄️ {lang === "hi" ? "उत्तर-पूर्व मानसून (शीत)" : "NE Monsoon (Winter)"}
          </button>
        </div>

        <button
          onClick={onClose}
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition"
          title="Close Simulator"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main Studio View */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Column: Interactive Atmospheric Map & Wind Trajectories */}
        <div className="flex-1 flex flex-col p-4 bg-slate-950 border-b md:border-b-0 md:border-r border-slate-800 overflow-y-auto custom-scrollbar">
          {/* Teleconnection Controls Banner */}
          <div className="flex items-center justify-between bg-slate-900 p-3 rounded-2xl border border-slate-800 mb-3 shrink-0 text-xs">
            <span className="font-bold text-slate-300">
              {lang === "hi" ? "वैश्विक जलवायु संबंध (Teleconnections):" : "Oceanic Teleconnections:"}
            </span>
            <div className="flex gap-1.5 font-semibold">
              {(["neutral", "el_nino", "positive_iod"] as TeleconnectionMode[]).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setTeleconnection(mode)}
                  className={`px-2.5 py-1 rounded-lg transition ${
                    teleconnection === mode
                      ? mode === "el_nino"
                        ? "bg-rose-500 text-white font-bold"
                        : "bg-emerald-500 text-slate-950 font-bold"
                      : "bg-slate-950 text-slate-400 hover:text-white"
                  }`}
                >
                  {mode === "neutral" ? "Neutral Walker" : mode === "el_nino" ? "El Niño (Drought Risk)" : "+ve IOD (Enhanced Rain)"}
                </button>
              ))}
            </div>
          </div>

          {/* Meteorological Pressure & Wind SVG Map */}
          <div className="flex-1 min-h-[300px] bg-slate-900 rounded-2xl border border-slate-800 p-4 relative flex items-center justify-center overflow-hidden">
            <svg viewBox="0 0 600 360" className="w-full h-full max-h-[360px]">
              {/* Oceanic Background */}
              <rect x="0" y="0" width="600" height="360" fill="#0b1322" />

              {/* Schematic Indian Subcontinent Outline */}
              <path
                d="M 120,40 L 480,40 L 420,120 L 480,180 L 430,240 L 320,330 L 220,240 L 160,180 L 190,120 Z"
                fill="#1e293b"
                stroke="#334155"
                strokeWidth="2"
              />

              {/* Equator Line */}
              <line x1="20" y1="340" x2="580" y2="340" stroke="#475569" strokeDasharray="4 4" strokeWidth="1" />
              <text x="30" y="335" fill="#64748b" fontSize="10">Equator (0°)</text>

              {season === "summer_sw" ? (
                <>
                  {/* Tibetan Plateau Thermal Low */}
                  <circle cx="360" cy="70" r="32" fill="rgba(244, 63, 94, 0.2)" stroke="#f43f5e" strokeWidth="2" />
                  <text x="360" y="66" textAnchor="middle" fill="#f43f5e" fontSize="12" fontWeight="bold">LOW (तिब्बत)</text>
                  <text x="360" y="80" textAnchor="middle" fill="#fda4af" fontSize="9">Intense Thermal Heating</text>

                  {/* ITCZ Trough line (20-25°N) */}
                  <path d="M 150,110 Q 300,95 450,110" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="6 4" />
                  <text x="460" y="112" fill="#f59e0b" fontSize="10" fontWeight="bold">ITCZ (Monsoon Trough)</text>

                  {/* Tropical Easterly Jet (TEJ at 14°N) */}
                  <path d="M 460,160 L 140,160" fill="none" stroke="#a855f7" strokeWidth="3" />
                  <text x="300" y="152" textAnchor="middle" fill="#c084fc" fontSize="11" fontWeight="bold">← Tropical Easterly Jet (TEJ ~14°N)</text>

                  {/* Mascarene High off Madagascar */}
                  <circle cx="100" cy="330" r="28" fill="rgba(14, 165, 233, 0.2)" stroke="#0ea5e9" strokeWidth="2" />
                  <text x="100" y="333" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="bold">HIGH (Mascarene)</text>

                  {/* Somali Jet & Cross-Equatorial SW Winds */}
                  <path d="M 100,310 Q 140,260 220,230" fill="none" stroke="#0284c7" strokeWidth="4" />
                  <text x="130" y="270" fill="#38bdf8" fontSize="10" fontWeight="bold">Somali Jet →</text>

                  {/* Arabian Sea Branch hitting Western Ghats */}
                  <path d="M 220,230 Q 250,220 270,230" fill="none" stroke="#06b6d4" strokeWidth="3.5" />
                  <text x="210" y="210" fill="#06b6d4" fontSize="10" fontWeight="bold">Arabian Sea Branch</text>
                  <rect x="260" y="220" width="8" height="60" fill="#22c55e" rx="2" />
                  <text x="272" y="250" fill="#86efac" fontSize="9">Western Ghats (Orographic Rain)</text>

                  {/* Bay of Bengal Branch towards NE India */}
                  <path d="M 330,290 Q 420,230 420,130" fill="none" stroke="#0284c7" strokeWidth="3" />
                  <text x="430" y="180" fill="#38bdf8" fontSize="10" fontWeight="bold">Bay of Bengal Branch →</text>
                  <circle cx="430" cy="115" r="6" fill="#f43f5e" />
                  <text x="440" y="118" fill="#fda4af" fontSize="9" fontWeight="bold">Mawsynram (1,187 cm)</text>
                </>
              ) : (
                <>
                  {/* Siberian / Tibetan High in Winter */}
                  <circle cx="360" cy="60" r="30" fill="rgba(14, 165, 233, 0.2)" stroke="#0ea5e9" strokeWidth="2" />
                  <text x="360" y="56" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="bold">HIGH (साइबेरिया)</text>
                  <text x="360" y="70" textAnchor="middle" fill="#bae6fd" fontSize="9">Intense Cold High Pressure</text>

                  {/* Subtropical Westerly Jet bifurcating south of Himalayas */}
                  <path d="M 120,80 L 480,80" fill="none" stroke="#a855f7" strokeWidth="3" />
                  <text x="300" y="72" textAnchor="middle" fill="#c084fc" fontSize="11" fontWeight="bold">→ Subtropical Westerly Jet (STWJ)</text>

                  {/* Offshore Dry NE Winds */}
                  <path d="M 340,110 L 260,180" fill="none" stroke="#64748b" strokeWidth="2.5" />
                  <path d="M 380,130 L 320,210" fill="none" stroke="#64748b" strokeWidth="2.5" />
                  <text x="280" y="150" fill="#94a3b8" fontSize="10">Dry Continental NE Winds</text>

                  {/* Coromandel Coast Rain from Bay of Bengal moisture */}
                  <path d="M 410,210 Q 360,250 330,270" fill="none" stroke="#06b6d4" strokeWidth="3" />
                  <text x="340" y="285" fill="#38bdf8" fontSize="10" fontWeight="bold">Coromandel Coast (Winter Rain)</text>
                </>
              )}
            </svg>
          </div>

          {/* Orographic Rain Cross-Section: Western Ghats vs Deccan Rain Shadow */}
          <div className="mt-3 p-3 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-between text-xs shrink-0">
            <div>
              <span className="font-bold text-sky-400 block">Orographic Relief Barrier (Western Ghats):</span>
              <p className="text-[11px] text-slate-300 mt-0.5">
                Windward Coast (Mumbai/Konkan): <strong className="text-emerald-400">250–350 cm</strong> rainfall vs. Leeward Rain Shadow (Deccan/Pune): <strong className="text-amber-400">50–70 cm</strong>.
              </p>
            </div>
            <div className="text-right font-mono text-[11px] text-slate-400">
              <div>Vapor Lapse: ~6.5°C / km</div>
              <div>Adiabatic Condensation</div>
            </div>
          </div>
        </div>

        {/* Right Column: NCERT Mechanism & Exam Keys */}
        <div className="w-full md:w-80 bg-slate-900/60 p-4 space-y-4 overflow-y-auto custom-scrollbar shrink-0 text-xs">
          <div className="p-4 bg-slate-900 border border-sky-500/30 rounded-2xl space-y-2">
            <span className="font-bold text-sky-400 text-sm">
              {season === "summer_sw"
                ? lang === "hi"
                  ? "दक्षिण-पश्चिम मानसून का प्रस्फोट (Burst)"
                  : "Onset & Burst of SW Monsoon"
                : lang === "hi"
                ? "लौटता मानसून एवं शीतकालीन वर्षा"
                : "Retreating NE Monsoon"}
            </span>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              {season === "summer_sw"
                ? lang === "hi"
                  ? "मई के अंत में तिब्बत के पठार के तीव्र तापन से उत्पन्न तापीय निम्न दाब तथा सोमाली जेट के प्रभाव से दक्षिण-पूर्वी व्यापारिक पवनें विषुवत वृत्त पार कर कोरियालिस बल द्वारा मुड़कर दक्षिण-पश्चिमी मानसून बन जाती हैं।"
                  : "Intense summer insolation over Tibetan Plateau sets up an upper-level anticyclone and surface low. Somali Jet pulls cross-equatorial trade winds deflected rightward into the SW monsoon burst."
                : lang === "hi"
                ? "अक्टूबर-नवंबर में सूर्य के दक्षिणायन होने से आईटीसीजेड दक्षिण की ओर खिसकता है। उत्तर-पूर्वी पवनें बंगाल की खाड़ी से आर्द्रता ग्रहण कर तमिलनाडु के कोरोमंडल तट पर भारी शीतकालीन वर्षा करती हैं।"
                : "In Oct-Nov, southward migration of the ITCZ triggers monsoon retreat. Dry NE continental winds pick up moisture over Bay of Bengal and deposit winter rainfall along Tamil Nadu's Coromandel coast."}
            </p>
          </div>

          {/* Teleconnection Impact Card */}
          <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl space-y-1.5">
            <span className="font-bold text-amber-400 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4" />
              <span>
                {teleconnection === "neutral"
                  ? "Normal Walker Circulation"
                  : teleconnection === "el_nino"
                  ? "El Niño Southern Oscillation (ENSO)"
                  : "Positive Indian Ocean Dipole (+IOD)"}
              </span>
            </span>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              {teleconnection === "el_nino"
                ? "Warm equatorial Pacific waters weaken the Walker Cell and displace the monsoon trough eastward, historically causing severe droughts in India (e.g. 2002, 2009, 2014)."
                : teleconnection === "positive_iod"
                ? "Warmer sea surface temperatures in the western Indian Ocean (Arabian Sea) strengthen moisture convergence, frequently neutralizing adverse El Niño impacts."
                : "Normal pressure gradient between Mascarene High and Gangetic Low drives typical 880 mm seasonal rainfall across India."}
            </p>
          </div>

          {/* CBSE Board Exam Pointers */}
          <div className="p-3.5 bg-sky-500/10 border border-sky-500/20 rounded-xl space-y-1 text-[11px]">
            <span className="font-bold text-sky-300">📌 CBSE 5-Mark Question Key:</span>
            <p className="text-slate-300 leading-relaxed">
              &quot;Explain the modern mechanism of Indian Monsoon.&quot; Must cover: (1) Thermal heating of Tibet, (2) Role of Jet Streams (TEJ & STWJ), (3) Shift of ITCZ, (4) Somali Jet & Mascarene High, and (5) ENSO teleconnection.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
