"use client";

import React, { useState } from "react";
import {
  Mountain,
  Waves,
  Wind,
  Droplets,
  Layers,
  X,
  Play,
  RotateCcw,
  Sparkles,
  Info,
  ExternalLink,
} from "lucide-react";

interface LandformEvolutionLabProps {
  onClose: () => void;
  lang?: "en" | "hi";
}

type GeomorphicAgent = "fluvial" | "glacial" | "aeolian" | "karst" | "coastal";
type CycleStage = "youth" | "maturity" | "old_age";

interface LandformFeature {
  id: string;
  nameEn: string;
  nameHi: string;
  type: "erosional" | "depositional";
  stage: CycleStage;
  descEn: string;
  descHi: string;
  examFrequency: "High" | "Guaranteed Board Item";
}

const AGENTS: Array<{
  id: GeomorphicAgent;
  nameEn: string;
  nameHi: string;
  icon: React.ElementType;
}> = [
  { id: "fluvial", nameEn: "Running Water (Fluvial)", nameHi: "प्रवाही जल (नदी तंत्र)", icon: Droplets },
  { id: "glacial", nameEn: "Glaciers (हिमनद)", nameHi: "हिमनद एवं परिहिमानी", icon: Mountain },
  { id: "aeolian", nameEn: "Wind (Aeolian / Desert)", nameHi: "पवन (मरुस्थलीय भूरूप)", icon: Wind },
  { id: "karst", nameEn: "Groundwater (Karst)", nameHi: "भूमिगत जल (कार्स्ट भूरूप)", icon: Layers },
  { id: "coastal", nameEn: "Waves & Currents (Coastal)", nameHi: "तरंगें एवं धाराएं (तटीय)", icon: Waves },
];

const LANDFORM_CATALOGUE: Record<GeomorphicAgent, LandformFeature[]> = {
  fluvial: [
    {
      id: "v_valley",
      nameEn: "V-Shaped Valley & Gorges",
      nameHi: "V-आकार की घाटी एवं गॉर्ज",
      type: "erosional",
      stage: "youth",
      descEn:
        "Vertical downcutting dominates over lateral erosion. Steep valley walls formed by rapid incision into bedrock (e.g. Indus Gorge in Nanga Parbat).",
      descHi:
        "उर्ध्वाधर अपरदन पार्श्व अपरदन से तीव्र होता है। तीव्र जलवेग कठोर चट्टानों को काटकर गहरी संकीर्ण घाटियां बनाता है।",
      examFrequency: "High",
    },
    {
      id: "waterfall",
      nameEn: "Waterfall & Rapid",
      nameHi: "जलप्रपात एवं क्षिप्रिका",
      type: "erosional",
      stage: "youth",
      descEn:
        "Sudden drop in river bed slope over resistant hard rock overlying softer strata, creating plunge pools at base (e.g. Jog Falls).",
      descHi:
        "कठोर एवं कोमल चट्टानों के क्रमिक स्तरों पर नदी तल में अचानक ढाल परिवर्तन से जल प्रपात बनता है।",
      examFrequency: "Guaranteed Board Item",
    },
    {
      id: "meander",
      nameEn: "Meanders & River Cliffs",
      nameHi: "नदी विसर्प एवं क्लिफ",
      type: "erosional",
      stage: "maturity",
      descEn:
        "Lateral erosion on the outer concave cut-bank balances deposition on the inner convex slip-off slope.",
      descHi:
        "नदी के बाहरी अवतल ढाल पर अपरदन एवं आंतरिक उत्तल ढाल पर बालू का निक्षेपण होने से घुमावदार विसर्प बनते हैं।",
      examFrequency: "Guaranteed Board Item",
    },
    {
      id: "oxbow",
      nameEn: "Ox-Bow Lake (गोखुर झील)",
      nameHi: "गोखुर झील (चापाकार झील)",
      type: "depositional",
      stage: "maturity",
      descEn:
        "During peak floods, meandering neck is breached directly. The abandoned looping loop is sealed off with sediment.",
      descHi:
        "बाढ़ के समय विसर्प की गर्दन कट जाती है और मुख्य नदी सीधी बहने लगती है, जिससे परित्यक्त मोड़ चापाकार झील बन जाता है।",
      examFrequency: "Guaranteed Board Item",
    },
    {
      id: "braided_channel",
      nameEn: "Braided Stream & Sand Bars",
      nameHi: "गुंफित नदी एवं बालू रोधिकाएं",
      type: "depositional",
      stage: "old_age",
      descEn:
        "Heavy bedload exceeds transporting capacity. River splits into multiple shallow interconnected channels (e.g. Brahmaputra in Assam).",
      descHi:
        "गाद एवं मलबे की अधिकता के कारण नदी कई परस्पर जुड़ी उथली उप-शाखाओं में विभाजित हो जाती है (जैसे असम में ब्रह्मपुत्र)।",
      examFrequency: "High",
    },
    {
      id: "delta",
      nameEn: "Bird's Foot / Arcuate Delta",
      nameHi: "चापाकार अथवा पंजाकार डेल्टा",
      type: "depositional",
      stage: "old_age",
      descEn:
        "Velocity drops to near zero at marine base level. Silt and clay deposit in triangular distributary fan (e.g. Sundarbans).",
      descHi:
        "समुद्र संगम पर नदी वेग शून्य होने से समस्त तलछट का त्रिकोणीय निक्षेपण होता है (जैसे गंगा-ब्रह्मपुत्र सुंदरबन डेल्टा)।",
      examFrequency: "Guaranteed Board Item",
    },
  ],
  glacial: [
    {
      id: "cirque",
      nameEn: "Cirque / Corrie (सर्क / हिमगह्वर)",
      nameHi: "सर्क अथवा हिमगह्वर",
      type: "erosional",
      stage: "youth",
      descEn:
        "Armchair-shaped steep-sided amphitheatre hollow quarried into mountain side by frost wedging and rotational plucking.",
      descHi:
        "पर्वतीय ढाल पर हिमनद के उत्पाटन एवं अपघर्षण द्वारा निर्मित आरामकुर्सी जैसी गहरी गर्त।",
      examFrequency: "Guaranteed Board Item",
    },
    {
      id: "u_valley",
      nameEn: "U-Shaped Glacial Trough",
      nameHi: "U-आकार की घाटी",
      type: "erosional",
      stage: "maturity",
      descEn:
        "Pre-existing V-shaped river valley broadened, deepened and straightened into steep vertical walls and flat floor.",
      descHi:
        "हिमनद द्वारा पूर्व-विद्यमान V-घाटी के तल तथा पार्श्वों का तीव्र अपघर्षण कर U-आकार की चौड़ी घाटी का निर्माण।",
      examFrequency: "Guaranteed Board Item",
    },
    {
      id: "moraine",
      nameEn: "Terminal & Lateral Moraines",
      nameHi: "अंतिम एवं पार्श्विक हिमोढ़",
      type: "depositional",
      stage: "old_age",
      descEn:
        "Unsorted glacial till dumped at snout (terminal) or valley sides (lateral) during melting retreat.",
      descHi:
        "हिमनद के पिघलने पर घाटी के सिरों एवं किनारों पर जमा होने वाला असंगठित मलबा एवं शिलाखंड।",
      examFrequency: "Guaranteed Board Item",
    },
  ],
  aeolian: [
    {
      id: "barchan",
      nameEn: "Barchan Sand Dune",
      nameHi: "बरखान (चापाकार बालुका स्तूप)",
      type: "depositional",
      stage: "maturity",
      descEn:
        "Crescent-shaped sand dunes with horns pointing downwind in areas of constant wind direction and moderate sand supply.",
      descHi:
        "चांद के आकार के बालू के टीले जिनके नुकीले सींग पवन की दिशा में आगे की ओर निकले होते हैं।",
      examFrequency: "Guaranteed Board Item",
    },
    {
      id: "mushroom_rock",
      nameEn: "Mushroom Rock / Pedestal Rock",
      nameHi: "छत्रक शिला",
      type: "erosional",
      stage: "youth",
      descEn:
        "Wind-blown sand grains concentrated within 1 meter of desert floor erode base faster than top.",
      descHi:
        "मरुस्थल में धरातल से 1 मीटर ऊंचाई तक उड़ने वाले बालू कण चट्टान के आधार को अधिक काटकर छत्र जैसी आकृति बनाते हैं।",
      examFrequency: "High",
    },
  ],
  karst: [
    {
      id: "sinkhole",
      nameEn: "Sinkhole & Doline (घोल रंध्र)",
      nameHi: "घोल रंध्र एवं डोलाइन",
      type: "erosional",
      stage: "youth",
      descEn:
        "Funnel-shaped depression formed on limestone surface by solution action of carbonic acid in groundwater.",
      descHi:
        "चूना पत्थर क्षेत्र में कार्बोनिक एसिड युक्त वर्षा जल द्वारा रासायनिक घुलन क्रिया से बना कीप-आकार का गड्ढा।",
      examFrequency: "Guaranteed Board Item",
    },
    {
      id: "stalactite",
      nameEn: "Stalactites & Stalagmites",
      nameHi: "स्टैलेक्टाइट एवं स्टैलेग्माइट (आकाशी व कंदरा स्तंभ)",
      type: "depositional",
      stage: "old_age",
      descEn:
        "Calcite precipitate dripping from cave ceiling (stalactite) meets upward growing mound from floor (stalagmite).",
      descHi:
        "गुफा की छत से टपकने वाले चूना युक्त जल के वाष्पीकरण से लटकते स्तंभ (आकाशी) एवं फर्श से उठने वाले स्तंभ।",
      examFrequency: "Guaranteed Board Item",
    },
  ],
  coastal: [
    {
      id: "sea_cliff",
      nameEn: "Sea Cliff & Wave-Cut Platform",
      nameHi: "भृगु (Sea Cliff) एवं तरंग-घर्षित मंच",
      type: "erosional",
      stage: "youth",
      descEn:
        "Hydraulic wave pounding notches cliff base until overhang collapses, leaving flat bedrock terrace.",
      descHi:
        "समुद्री तरंगों द्वारा तट के आधार पर लगातार प्रहार से कंदरा बनने एवं छत गिरने से निर्मित तीव्र भृगु ढाल।",
      examFrequency: "Guaranteed Board Item",
    },
    {
      id: "spit_lagoon",
      nameEn: "Spit, Bar & Lagoon (चिलिका झील)",
      nameHi: "स्पिट, रोधिका एवं लैगून",
      type: "depositional",
      stage: "old_age",
      descEn:
        "Longshore drift deposits sand ridge across bay mouth, enclosing shallow brackish water lagoon (e.g. Chilika Lake, Odisha).",
      descHi:
        "तटीय धाराओं द्वारा खाड़ी के मुहाने पर बालू की दीवार बनने से खारे पानी की लैगून झील का निर्माण (जैसे ओडिशा में चिलिका झील)।",
      examFrequency: "Guaranteed Board Item",
    },
  ],
};

export default function LandformEvolutionLab({
  onClose,
  lang = "en",
}: LandformEvolutionLabProps) {
  const [activeAgent, setActiveAgent] = useState<GeomorphicAgent>("fluvial");
  const [activeStage, setActiveStage] = useState<CycleStage>("youth");
  const [selectedFeature, setSelectedFeature] = useState<LandformFeature>(
    LANDFORM_CATALOGUE.fluvial[0]
  );

  const features = LANDFORM_CATALOGUE[activeAgent];

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 select-none overflow-hidden">
      {/* Top Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
            <Mountain className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white tracking-wide">
                {lang === "hi" ? "भूरूप विकास प्रयोगशाला" : "Landforms & Their Evolution Lab"}
              </h2>
              <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                Class XI · Ch 7
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {lang === "hi"
                ? "अपरदनात्मक एवं निक्षेपणात्मक स्थलाकृतियां · डेविस का अपरदन चक्र"
                : "Erosional & Depositional Landforms · Davisian Geomorphic Cycle"}
            </p>
          </div>
        </div>

        {/* Agent Switcher */}
        <div className="hidden lg:flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-semibold">
          {AGENTS.map((ag) => {
            const Icon = ag.icon;
            const isActive = activeAgent === ag.id;
            return (
              <button
                key={ag.id}
                onClick={() => {
                  setActiveAgent(ag.id);
                  setSelectedFeature(LANDFORM_CATALOGUE[ag.id][0]);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition ${
                  isActive
                    ? "bg-cyan-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{lang === "hi" ? ag.nameHi.split(" ")[0] : ag.nameEn.split(" ")[0]}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={onClose}
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition"
          title="Close Lab"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Mobile Agent Selector */}
      <div className="lg:hidden flex overflow-x-auto gap-1 p-2 bg-slate-900 border-b border-slate-800">
        {AGENTS.map((ag) => {
          const Icon = ag.icon;
          const isActive = activeAgent === ag.id;
          return (
            <button
              key={ag.id}
              onClick={() => {
                setActiveAgent(ag.id);
                setSelectedFeature(LANDFORM_CATALOGUE[ag.id][0]);
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                isActive ? "bg-cyan-600 text-white" : "text-slate-400 bg-slate-800"
              }`}
            >
              <Icon className="w-3 h-3" />
              <span>{lang === "hi" ? ag.nameHi.split(" ")[0] : ag.nameEn.split(" ")[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Main Studio View */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Interactive SVG Cross-Section Stage */}
        <div className="flex-1 flex flex-col p-4 bg-slate-950 border-b md:border-b-0 md:border-r border-slate-800 overflow-y-auto">
          {/* Stage Progress Bar (Davisian Cycle) */}
          <div className="flex items-center justify-between bg-slate-900 p-3 rounded-2xl border border-slate-800 mb-4 shrink-0">
            <span className="text-xs font-bold text-slate-300">
              {lang === "hi" ? "अपरदन चक्र की अवस्था:" : "Geomorphic Cycle Stage:"}
            </span>
            <div className="flex gap-2">
              {(["youth", "maturity", "old_age"] as CycleStage[]).map((st) => (
                <button
                  key={st}
                  onClick={() => setActiveStage(st)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold uppercase tracking-wider transition ${
                    activeStage === st
                      ? "bg-cyan-500 text-slate-950 font-bold shadow-md"
                      : "bg-slate-950 text-slate-400 hover:text-white"
                  }`}
                >
                  {st.replace("_", " ")}
                </button>
              ))}
            </div>
          </div>

          {/* Morphometric Parameters Display */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4 shrink-0 text-xs">
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono">Stream Gradient</span>
              <p className="text-sm font-bold text-cyan-400">
                {activeStage === "youth" ? "Steep (1:12)" : activeStage === "maturity" ? "Moderate (1:120)" : "Near Flat (1:2000)"}
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono">Erosion Dominance</span>
              <p className="text-sm font-bold text-emerald-400">
                {activeStage === "youth" ? "Vertical Incision" : activeStage === "maturity" ? "Lateral Planation" : "Deposition & Peneplain"}
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono">Kinetic Energy</span>
              <p className="text-sm font-bold text-amber-400">
                {activeStage === "youth" ? "Maximum (Turbulent)" : activeStage === "maturity" ? "Intermediate" : "Minimum (Sluggish)"}
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono">Valley Profile</span>
              <p className="text-sm font-bold text-purple-400">
                {activeStage === "youth" ? "Narrow V-Gorge" : activeStage === "maturity" ? "Broad Floodplain" : "Braided Delta Base"}
              </p>
            </div>
          </div>

          {/* Animated SVG Valley Cross-Section */}
          <div className="flex-1 min-h-[260px] bg-slate-900 rounded-2xl border border-slate-800 p-4 relative flex items-center justify-center overflow-hidden">
            <svg viewBox="0 0 600 300" className="w-full h-full max-h-[300px]">
              {/* Sky Background */}
              <rect x="0" y="0" width="600" height="300" fill="#090d16" />

              {/* Dynamic Bedrock Relief Path depending on Stage */}
              {activeStage === "youth" && (
                <>
                  {/* Steep youthful mountain valley */}
                  <path d="M 0,20 L 180,240 L 260,280 L 340,280 L 420,240 L 600,20 L 600,300 L 0,300 Z" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                  {/* Rapids and waterfall plunge */}
                  <path d="M 260,280 L 340,280 L 320,295 L 280,295 Z" fill="#06b6d4" opacity="0.8" />
                  <text x="300" y="250" textAnchor="middle" fill="#38bdf8" fontSize="13" fontWeight="bold">V-Shaped Incision (गॉर्ज)</text>
                  <text x="300" y="140" textAnchor="middle" fill="#94a3b8" fontSize="11">Steep Vertical Downcutting Dominates</text>
                </>
              )}

              {activeStage === "maturity" && (
                <>
                  {/* Mature broader valley with floodplain and meanders */}
                  <path d="M 0,100 Q 140,210 210,230 L 390,230 Q 460,210 600,100 L 600,300 L 0,300 Z" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                  {/* Floodplain sediment layer */}
                  <rect x="180" y="230" width="240" height="20" fill="#334155" />
                  {/* Meandering river channel */}
                  <path d="M 210,240 Q 250,225 300,240 T 390,240" fill="none" stroke="#06b6d4" strokeWidth="12" strokeLinecap="round" />
                  <text x="300" y="190" textAnchor="middle" fill="#38bdf8" fontSize="13" fontWeight="bold">Floodplain & Meanders (विसर्प)</text>
                  <text x="300" y="140" textAnchor="middle" fill="#94a3b8" fontSize="11">Lateral Planation Exceeds Downcutting</text>
                </>
              )}

              {activeStage === "old_age" && (
                <>
                  {/* Old age almost flat peneplain and deltaic distributaries */}
                  <path d="M 0,180 Q 200,240 300,245 Q 400,240 600,180 L 600,300 L 0,300 Z" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                  {/* Braided stream branches */}
                  <path d="M 50,250 Q 150,240 280,255 T 550,250" fill="none" stroke="#06b6d4" strokeWidth="8" opacity="0.7" />
                  <path d="M 80,265 Q 220,255 350,265 T 520,260" fill="none" stroke="#0284c7" strokeWidth="6" opacity="0.6" />
                  {/* Sand bars / Monadnocks */}
                  <ellipse cx="220" cy="248" rx="28" ry="6" fill="#e2e8f0" opacity="0.3" />
                  <ellipse cx="380" cy="256" rx="35" ry="8" fill="#e2e8f0" opacity="0.3" />
                  <text x="300" y="190" textAnchor="middle" fill="#38bdf8" fontSize="13" fontWeight="bold">Peneplain & Delta Base (डेल्टा एवं संप्राय मैदान)</text>
                  <text x="300" y="140" textAnchor="middle" fill="#94a3b8" fontSize="11">Sluggish Braided Channels with Monadnocks</text>
                </>
              )}
            </svg>
          </div>
        </div>

        {/* Right Feature Catalog & NCERT Deep Dive */}
        <div className="w-full md:w-80 bg-slate-900/60 p-4 space-y-4 overflow-y-auto custom-scrollbar shrink-0">
          <div>
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">
              {lang === "hi" ? "प्रमुख भूरूप सूची (एनसीईआरटी)" : "Prescribed NCERT Features"}
            </h3>
            <div className="space-y-2">
              {features.map((feat) => {
                const isSelected = selectedFeature.id === feat.id;
                return (
                  <button
                    key={feat.id}
                    onClick={() => {
                      setSelectedFeature(feat);
                      setActiveStage(feat.stage);
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition space-y-1 ${
                      isSelected
                        ? "bg-cyan-500/15 border-cyan-500/50 shadow-md"
                        : "bg-slate-900 hover:bg-slate-800 border-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-100">
                        {lang === "hi" ? feat.nameHi : feat.nameEn}
                      </span>
                      <span
                        className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase font-mono ${
                          feat.type === "erosional"
                            ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                            : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        }`}
                      >
                        {feat.type}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 line-clamp-2">
                      {lang === "hi" ? feat.descHi : feat.descEn}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Feature Detailed Card */}
          <div className="p-4 bg-slate-900 border border-cyan-500/30 rounded-2xl space-y-2 text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-cyan-400">
                {lang === "hi" ? selectedFeature.nameHi : selectedFeature.nameEn}
              </span>
              <span className="text-[10px] text-amber-400 font-mono">
                {selectedFeature.examFrequency}
              </span>
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              {lang === "hi" ? selectedFeature.descHi : selectedFeature.descEn}
            </p>
            <div className="pt-1 text-[10px] text-slate-400">
              <span className="font-bold text-slate-300">Davisian Stage:</span>{" "}
              {selectedFeature.stage.toUpperCase().replace("_", " ")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
