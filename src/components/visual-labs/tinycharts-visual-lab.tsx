"use client";

import React, { useState } from "react";
import {
  Sparkles,
  X,
  Maximize2,
  ExternalLink,
  BookOpen,
  Waves,
  Flame,
  Sun,
  Layers,
  HelpCircle,
} from "lucide-react";

interface TinyChartsVisualLabProps {
  onClose: () => void;
  lang?: "en" | "hi";
}

interface VisualItem {
  id: string;
  file: string;
  titleEn: string;
  titleHi: string;
  chapter: string;
  descEn: string;
  descHi: string;
  icon: React.ElementType;
}

const VISUALS: VisualItem[] = [
  {
    id: "hydrological-cycle",
    file: "/tinycharts/hydrological-cycle.html",
    titleEn: "Hydrological Cycle",
    titleHi: "वैश्विक जल चक्र",
    chapter: "NCERT Class XI · Fundamentals of Physical Geography · Ch 13 & 14",
    descEn:
      "Interactive isometric closed-loop water cycle showing oceanic reservoirs, solar insolation, adiabatic cooling, orographic rainfall over peaks, surface river runoff, and subterranean aquifer percolation.",
    descHi:
      "हाथ से चित्रित आइसोमेट्रिक बंद जल चक्र जिसमें महासागरीय भंडार, सौर वाष्पीकरण, रुद्धोष्म संघनन, पर्वतीय वर्षण, धरातलीय अपवाह एवं भूमिगत जल अंतःस्रवण का वास्तविक प्रवाह प्रदर्शित है।",
    icon: Waves,
  },
  {
    id: "earth-interior",
    file: "/tinycharts/earth-interior.html",
    titleEn: "Earth's Internal Shells",
    titleHi: "पृथ्वी की आंतरिक परतें",
    chapter: "NCERT Class XI · Fundamentals of Physical Geography · Ch 3",
    descEn:
      "Exploded isometric cutaway from continental SIAL/SIMA crust down to solid NIFE inner core, detailing Mohorovičić (35 km), Repetti (700 km), Gutenberg (2,900 km), and Lehmann (5,150 km) discontinuities.",
    descHi:
      "भूपर्पटी से लेकर ठोस आंतरिक क्रोड (NIFE) तक का आइसोमेट्रिक कटअवे मॉडल, जिसमें मोहो (35 किमी), रेपेती (700 किमी), गुटेनबर्ग (2900 किमी) तथा लेहमैन (5150 किमी) असांतत्य प्रदर्शित हैं।",
    icon: Flame,
  },
  {
    id: "heat-budget",
    file: "/tinycharts/heat-budget.html",
    titleEn: "Global Heat Budget",
    titleHi: "पृथ्वी का ऊष्मा बजट",
    chapter: "NCERT Class XI · Fundamentals of Physical Geography · Ch 9",
    descEn:
      "100-Unit Sankey energy equilibrium: 35 albedo units reflected, 14 absorbed by atmosphere, 51 absorbed by surface, and 51 terrestrial radiation returning 100 units to space.",
    descHi:
      "100 इकाइयों का ऊष्मा संतुलन मॉडल: 35 इकाइयां परावर्तित ऐल्बीडो, 14 वायुमंडल द्वारा अवशोषित, 51 धरातल द्वारा अवशोषित, और 51 भौम विकिरण द्वारा अंतरिक्ष में 100 इकाइयों का पूर्ण संतुलन।",
    icon: Sun,
  },
  {
    id: "gallery",
    file: "/tinycharts/index.html",
    titleEn: "Unified TinyCharts Gallery",
    titleHi: "संपूर्ण आइसोमेट्रिक गैलरी",
    chapter: "CBSE Subject Code 029 Visual Compendium",
    descEn:
      "Full interactive multi-sheet gallery featuring hand-drawn statechart sheets with verified mathematical rules and event buttons.",
    descHi:
      "गणितीय रूप से सत्यापित नियमों और इंटरैक्टिव बटनों के साथ सभी आइसोमेट्रिक स्टेटचार्ट शीटों की संपूर्ण गैलरी।",
    icon: Layers,
  },
];

export default function TinyChartsVisualLab({ onClose, lang = "en" }: TinyChartsVisualLabProps) {
  const [activeTab, setActiveTab] = useState<string>("hydrological-cycle");
  const [showPedagogyNote, setShowPedagogyNote] = useState<boolean>(true);

  const activeVisual = VISUALS.find((v) => v.id === activeTab) || VISUALS[0];

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 select-none overflow-hidden">
      {/* Top Navigation & Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white tracking-wide">
                {lang === "hi" ? "आइसोमेट्रिक विज़ुअल लैब (TinyCharts)" : "TinyCharts Isometric Visuals"}
              </h2>
              <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                NCERT Certified
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {lang === "hi"
                ? "हाथ से चित्रित आइसोमेट्रिक स्टेटचार्ट आरेख · गणितीय नियमों द्वारा सत्यापित"
                : "Hand-drawn isometric statechart diagrams · Formally verified logic rules"}
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="hidden md:flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
          {VISUALS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  isActive
                    ? "bg-amber-500 text-slate-950 shadow-md"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{lang === "hi" ? item.titleHi : item.titleEn}</span>
              </button>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href={activeVisual.file}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 hover:text-white border border-slate-700 transition"
            title="Open in standalone tab / full browser window"
          >
            <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
            <span>{lang === "hi" ? "नया टैब" : "Pop Out"}</span>
          </a>

          <button
            onClick={() => setShowPedagogyNote(!showPedagogyNote)}
            className={`p-2 rounded-lg border transition ${
              showPedagogyNote
                ? "bg-amber-500/20 border-amber-500/40 text-amber-300"
                : "bg-slate-800 border-slate-700 text-slate-400 hover:text-white"
            }`}
            title="Toggle Curriculum Pedagogy Notes"
          >
            <BookOpen className="w-4 h-4" />
          </button>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition"
            title="Close Visual Lab"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Tab Selector */}
      <div className="md:hidden flex overflow-x-auto gap-1 p-2 bg-slate-900 border-b border-slate-800">
        {VISUALS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                isActive
                  ? "bg-amber-500 text-slate-950"
                  : "text-slate-400 bg-slate-800 hover:text-white"
              }`}
            >
              <Icon className="w-3 h-3" />
              <span>{lang === "hi" ? item.titleHi : item.titleEn}</span>
            </button>
          );
        })}
      </div>

      {/* Collapsible Curriculum Reference Callout */}
      {showPedagogyNote && (
        <div className="px-4 py-2 bg-amber-500/10 border-b border-amber-500/20 text-xs flex items-center justify-between text-amber-200 shrink-0">
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="font-bold text-amber-400 shrink-0">{activeVisual.chapter}:</span>
            <span className="truncate text-slate-300">
              {lang === "hi" ? activeVisual.descHi : activeVisual.descEn}
            </span>
          </div>
          <button
            onClick={() => setShowPedagogyNote(false)}
            className="text-amber-400 hover:text-amber-200 ml-2 font-bold shrink-0"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Interactive Stage: Precompiled Self-Contained TinyCharts Sheet */}
      <div className="flex-1 relative w-full h-full bg-[#faf6ee] overflow-hidden">
        <iframe
          key={activeVisual.id}
          src={activeVisual.file}
          className="w-full h-full border-0"
          title={activeVisual.titleEn}
          allow="fullscreen"
        />
      </div>

      {/* Bottom Status Ribbon */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-t border-slate-800 text-[11px] text-slate-400 shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>
            {lang === "hi"
              ? "TinyCharts इंजन: यंग सेरिफ़ एवं गैगू टाइपफेस · पेले स्टेट मशीन लॉजिक"
              : "TinyCharts Engine: Young Serif & Gaegu hand-drawn typography · Verified State Machine"}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span>CBSE Subject Code 029 Blueprint</span>
          <span className="text-slate-600">|</span>
          <span className="text-amber-400 font-semibold">NCERT Classes XI & XII</span>
        </div>
      </div>
    </div>
  );
}
