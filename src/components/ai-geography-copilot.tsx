"use client";

import React, { useState } from "react";
import {
  Bot,
  Sparkles,
  Send,
  BookOpen,
  Award,
  HelpCircle,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  X,
  FileText,
  RotateCcw,
} from "lucide-react";

interface AiGeographyCopilotProps {
  onClose: () => void;
  lang?: "en" | "hi";
  initialTopic?: string;
}

type CopilotMode = "doubt_solver" | "board_evaluator" | "viva_examiner" | "hots_generator";

interface EvaluationResult {
  score: number;
  maxScore: number;
  grade: "A1" | "A2" | "B1" | "B2" | "C" | "Needs Improvement";
  keywordsFound: string[];
  missingKeywords: string[];
  feedbackEn: string;
  feedbackHi: string;
  modelAnswerEn: string;
  modelAnswerHi: string;
  diagramAdvised: boolean;
}

const PRESET_QUERIES = [
  {
    topic: "Monsoon Mechanism",
    qEn: "Explain the role of Tibetan Plateau heating and Somali Jet Stream in the onset of Indian Summer Monsoon.",
    qHi: "भारतीय ग्रीष्मकालीन मानसून के प्रस्फोट में तिब्बत के पठार के तापन तथा सोमाली जेट स्ट्रीम की भूमिका स्पष्ट कीजिए।",
  },
  {
    topic: "Demographic Transition Theory",
    qEn: "Differentiate between Stage II (Early Expanding) and Stage III (Late Expanding) of Demographic Transition with suitable country examples.",
    qHi: "जनांकिकीय संक्रमण सिद्धांत के द्वितीय (आरंभिक विस्तार) तथा तृतीय (उत्तर विस्तार) चरणों में उपयुक्त उदाहरणों सहित अंतर स्पष्ट कीजिए।",
  },
  {
    topic: "P & S Wave Shadow Zones",
    qEn: "Why is the S-wave shadow zone significantly larger than the P-wave shadow zone? State their exact angular boundaries according to NCERT.",
    qHi: "एस-तरंग छाया क्षेत्र पी-तरंग छाया क्षेत्र की तुलना में काफी बड़ा क्यों है? एनसीईआरटी के अनुसार उनकी सटीक कोणीय सीमाएं बताइए।",
  },
  {
    topic: "Toposheet Contour Interpretation",
    qEn: "How do you identify a waterfall, an escarpment, and a gentle slope on a Survey of India 1:50,000 toposheet using contours?",
    qHi: "सर्वे ऑफ इंडिया 1:50,000 टोपोशीट पर समोच्च रेखाओं की सहायता से जलप्रपात, कगार तथा मंद ढाल की पहचान कैसे की जाती है?",
  },
];

export default function AiGeographyCopilot({
  onClose,
  lang = "en",
  initialTopic,
}: AiGeographyCopilotProps) {
  const [mode, setMode] = useState<CopilotMode>("doubt_solver");
  const [inputQuery, setInputQuery] = useState(initialTopic || "");
  const [studentAnswer, setStudentAnswer] = useState("");
  const [marksWeightage, setMarksWeightage] = useState<3 | 5>(3);
  const [conversation, setConversation] = useState<
    Array<{ sender: "user" | "bot"; text: string; timestamp: string }>
  >([
    {
      sender: "bot",
      text:
        lang === "hi"
          ? "नमस्कार! मैं 'गुरु-जियो एआई' (GuruGeo AI) हूँ—आपका 20-वर्षीय अनुभवी सीबीएसई भूगोल पीजीटी परामर्शदाता। आप मुझसे भौतिक एवं मानव भूगोल की कठिन संकल्पनाएं पूछ सकते हैं, अपने 3 या 5 अंक के बोर्ड उत्तरों का मूल्यांकन करा सकते हैं, या मौखिक परीक्षा (वाइवा) का अभ्यास कर सकते हैं।"
          : "Welcome! I am 'GuruGeo AI'—your 20-year experienced CBSE PGT Geography Copilot and Board Evaluator. Ask me any conceptual NCERT doubt, paste your 3- or 5-mark board exam answers for instant marking-scheme evaluation, or practice toposheet viva questions!",
      timestamp: "Just now",
    },
  ]);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [isThinking, setIsThinking] = useState(false);

  const handleAskDoubt = (textToAsk?: string) => {
    const q = textToAsk || inputQuery;
    if (!q.trim()) return;

    const userMsg = { sender: "user" as const, text: q, timestamp: "Just now" };
    setConversation((prev) => [...prev, userMsg]);
    setInputQuery("");
    setIsThinking(true);

    setTimeout(() => {
      let response = "";
      const lower = q.toLowerCase();

      if (lower.includes("shadow") || lower.includes("wave") || lower.includes("छाया")) {
        response =
          lang === "hi"
            ? "📋 **सीबीएसई पीजीटी उत्तर मार्गदर्शिका (एनसीईआरटी कक्षा 11 अध्याय 3):**\n\n1. **पी-तरंग छाया क्षेत्र (P-wave Shadow Zone):**\n   - कोणीय सीमा: **105° से 145°** अधिकेंद्र (Epicenter) से दोनों दिशाओं में।\n   - कारण: तरल बाह्य क्रोड में प्रवेश करते समय अपवर्तन (Refraction) के कारण तरंगें मुड़ जाती हैं।\n\n2. **एस-तरंग छाया क्षेत्र (S-wave Shadow Zone):**\n   - कोणीय सीमा: **105° से 180°** तक निरंतर (Continuous)।\n   - क्षेत्रफल: पृथ्वी के कुल धरातल के 40% से अधिक भाग में एस-तरंगें अभिलेखित नहीं होतीं।\n   - कारण: गुटेनबर्ग असांतत्य (~2,900 किमी) पर तरल बाह्य क्रोड अनुप्रस्थ एस-तरंगों को पूर्णतः अवशोषित/अवरुद्ध कर देता है।\n\n📌 **परीक्षा टिप:** बोर्ड परीक्षा में हमेशा अधिकेंद्र, छाया क्षेत्र और 105°–145° तथा 105°–180° को रेखांकित स्वच्छ आरेख के साथ दर्शाइए।"
            : "📋 **CBSE PGT Answer Scheme (NCERT Class XI Ch 3):**\n\n1. **P-Wave Shadow Zone:**\n   - Angular Extent: **105° to 145°** from the earthquake epicenter in both directions.\n   - Cause: P-waves enter the dense liquid outer core and undergo sharp refraction, creating a shadow band where no direct P-waves arrive.\n\n2. **S-Wave Shadow Zone:**\n   - Angular Extent: Continuous from **105° to 180°** (over 40% of Earth's surface).\n   - Cause: S-waves are shear/transverse waves and strictly cannot propagate through liquids. The liquid outer core below Gutenberg Discontinuity (~2,900 km) blocks them entirely.\n\n📌 **Board Marking Key:** Always draw the concentric cutaway diagram showing rays diverging at 105° to earn the full 3 marks.";
      } else if (lower.includes("monsoon") || lower.includes("मानसून")) {
        response =
          lang === "hi"
            ? "📋 **भारतीय मानसून का आधुनिक क्रियाविधि मॉडल (एनसीईआरटी कक्षा 11 भारत: भौतिक पर्यावरण अध्याय 4):**\n\n1. **तिब्बत के पठार का तापन:** ग्रीष्मकाल में तिब्बत का पठार तीव्र ताप के कारण एक उच्च स्तरीय तापीय निम्न दाब (Thermal Low) केंद्र बन जाता है, जो ऊपरी वायुमंडल में प्रतिचक्रवाती परिसंचरण उत्पन्न करता है।\n2. **उष्णकटिबंधीय पूर्वी जेट स्ट्रीम (TEJ):** तिब्बत से निकलने वाली पूर्वी जेट 14°N अक्षांश पर प्रायद्वीपीय भारत के ऊपर तीव्र गति से बहती है और सोमालिया तट के पास मस्करिन बेसिन में नीचे उतरकर भारतीय उपमहाद्वीप की ओर दक्षिण-पश्चिमी मानसूनी पवनों को खींचती है।\n3. **आईटीसीजेड (ITCZ) का उत्तर की ओर खिसकाव:** गंगा के मैदान पर आईटीसीजेड के 20°-25°N तक खिसकने से मानसूनी गर्त (Monsoon Trough) सक्रिय होता है।"
            : "📋 **Modern Mechanism of Indian Monsoon (NCERT Class XI India: Physical Environment Ch 4):**\n\n1. **Thermal Role of Tibetan Plateau:** Intense summer insolation heats the high-altitude plateau, forming a thermal low at the surface and an upper-tropospheric anticyclone.\n2. **Tropical Easterly Jet (TEJ):** Outflow from Tibet sets up an easterly jet stream (~14°N) over peninsular India. Sinking air near the Mascarene High reinforces south-westerly monsoonal pressure gradients.\n3. **ITCZ Shift:** Northward migration of the Inter-Tropical Convergence Zone over the Indo-Gangetic Plain creates the 'Monsoon Trough', triggering the sudden burst of monsoon.";
      } else if (lower.includes("transition") || lower.includes("संक्रमण") || lower.includes("demographic")) {
        response =
          lang === "hi"
            ? "📋 **जनांकिकीय संक्रमण सिद्धांत (एनसीईआरटी कक्षा 12 मानव भूगोल के मूल सिद्धांत अध्याय 2):**\n\n- **प्रथम चरण (उच्च स्थिर):** उच्च जन्म दर (35+) एवं उच्च मृत्यु दर (35+)। जीवन प्रत्याशा न्यून, कृषि समाज। (उदा. 200 वर्ष पूर्व का विश्व)\n- **द्वितीय चरण (आरंभिक विस्तार):** स्वास्थ्य सुधारों से मृत्यु दर में तीव्र गिरावट, परंतु जन्म दर उच्च बनी रहती है। 'जनसंख्या विस्फोट' की स्थिति। (उदा. नाइजीरिया, युगांडा)\n- **तृतीय चरण (उत्तर विस्तार):** औद्योगिकीकरण एवं साक्षरता से जन्म दर घटनी शुरू होती है; जनसंख्या वृद्धि मंद। (उदा. भारत, चीन)\n- **चतुर्थ चरण (न्यून स्थिर):** जन्म एवं मृत्यु दर दोनों न्यून; स्थिर जनसंख्या। (उदा. अमेरिका, यूके)\n- **पंचम चरण (ह्रासमान):** जन्म दर मृत्यु दर से कम; ऋणात्मक वृद्धि। (उदा. जापान, जर्मनी)"
            : "📋 **Demographic Transition Model (NCERT Class XII Fundamentals of Human Geography Ch 2):**\n\n- **Stage I (High Stationary):** High birth rate (~35/1000) and high death rate (~35/1000). Subsistence agrarian economy.\n- **Stage II (Early Expanding):** Death rate drops sharply due to healthcare/sanitation; birth rate remains high. Massive population surge (e.g. Nigeria, Bangladesh historically).\n- **Stage III (Late Expanding):** Urbanization and female literacy cause birth rate to drop; growth decelerates (e.g. India, Mexico).\n- **Stage IV (Low Stationary):** Both birth and death rates low; stable population (e.g. USA, Australia).\n- **Stage V (Declining):** Birth rate falls below death rate; natural shrinkage (e.g. Japan, Germany).";
      } else {
        response =
          lang === "hi"
            ? `📋 **सीबीएसई पाठ्यक्रम 029 परीक्षा विश्लेषण:**\n\nविषय: '${q}'\n\n- **प्रमुख संकल्पना:** एनसीईआरटी पुस्तक के अनुसार इस प्रश्न में स्पष्ट परिभाषा, वैज्ञानिक कारक, तथा भौगोलिक प्रभाव शामिल होने चाहिए।\n- **मानक अंक वितरण:** 1 अंक परिभाषा हेतु, 2 अंक व्याख्या एवं कारकों हेतु, तथा 1 अंक प्रासंगिक उदाहरण/मानचित्र संदर्भ हेतु।\n\nक्या आप इस विषय पर अभ्यास प्रश्नोत्तरी अथवा मॉडल उत्तर देखना चाहते हैं?`
            : `📋 **CBSE Subject Code 029 Pedagogical Analysis:**\n\nTopic: '${q}'\n\n- **Core Expectation:** According to the NCERT syllabus, answers for this question must feature precise geographical definitions, causal mechanism, and empirical examples.\n- **Marking Scheme Breakdown:** 1 mark for technical term definition, 1.5 marks for physical/human factors, and 0.5–1 mark for Indian or world illustrative case studies.\n\nWould you like to evaluate your written answer or view a 5-mark board model answer for this topic?`;
      }

      setConversation((prev) => [
        ...prev,
        { sender: "bot", text: response, timestamp: "Just now" },
      ]);
      setIsThinking(false);
    }, 600);
  };

  const handleEvaluateAnswer = () => {
    if (!studentAnswer.trim()) return;
    setIsThinking(true);

    setTimeout(() => {
      const text = studentAnswer.toLowerCase();
      const length = studentAnswer.trim().split(/\s+/).length;

      // Heuristic board evaluation based on CBSE marking rubric
      let score = 0;
      const found: string[] = [];
      const missing: string[] = [];

      // Keyword checks
      const geoKeywords = [
        "temperature",
        "pressure",
        "gradient",
        "altitude",
        "density",
        "latitude",
        "ocean",
        "tectonic",
        "sediment",
        "monsoon",
        "insolation",
        "albedo",
        "toposheet",
        "contour",
        "drainage",
        "plateau",
        "alluvial",
        "population",
        "fertility",
        "mortality",
      ];

      geoKeywords.forEach((kw) => {
        if (text.includes(kw)) found.push(kw);
      });

      if (length < 30) {
        score = marksWeightage === 3 ? 1 : 2;
        missing.push("In-depth geographical elaboration", "Sufficient point-wise arguments");
      } else if (length < 70) {
        score = marksWeightage === 3 ? 2 : 3.5;
        missing.push("Labeled geographical diagram / map pointer", "Specific Indian case study");
      } else {
        score = marksWeightage === 3 ? 3 : 4.5;
        if (found.length < 3) {
          score -= 0.5;
          missing.push("Higher density of technical geographic terminology");
        }
      }

      const res: EvaluationResult = {
        score: Math.max(1, score),
        maxScore: marksWeightage,
        grade: score >= marksWeightage * 0.9 ? "A1" : score >= marksWeightage * 0.75 ? "A2" : "B1",
        keywordsFound: found.slice(0, 5),
        missingKeywords: missing,
        feedbackEn: `Your response contains ${length} words with ${found.length} technical geographic terms detected. To achieve maximum CBSE Board marks, ensure each point starts with a bold conceptual sub-heading and concludes with a real-world spatial example.`,
        feedbackHi: `आपके उत्तर में ${length} शब्द एवं ${found.length} तकनीकी भौगोलिक शब्द मिले हैं। अधिकतम सीबीएसई बोर्ड अंक प्राप्त करने के लिए प्रत्येक बिंदु को स्पष्ट उपशीर्षक के साथ लिखें तथा प्रासंगिक मानचित्र संदर्भ दें।`,
        modelAnswerEn:
          marksWeightage === 3
            ? "1. State the exact geographic definition with parameters.\n2. Detail two contrasting spatial or causal mechanisms with bulleted points.\n3. Mention one textbook case study (e.g. Ganga Plain, Western Ghats or Deccan Traps)."
            : "1. Comprehensive introductory definition.\n2. Three distinct physical/economic determining factors.\n3. Labeled schematic diagram or Survey of India / NCERT map reference.\n4. Balanced conclusion linking human-environment synthesis.",
        modelAnswerHi:
          marksWeightage === 3
            ? "1. सटीक भौगोलिक परिभाषा लिखें।\n2. दो स्पष्ट कारकीय अथवा स्थानिक बिंदुओं में व्याख्या करें।\n3. एक आधिकारिक उदाहरण (जैसे गंगा मैदान, पश्चिमी घाट) प्रस्तुत करें।"
            : "1. स्पष्ट एवं विस्तृत प्रस्तावना।\n2. तीन सुस्पष्ट भौतिक/आर्थिक कारक।\n3. स्वच्छ नामांकित आरेख अथवा भारत का मानचित्र संदर्भ।\n4. मानव-पर्यावरण अंतर्संबंध दर्शाता निष्कर्ष।",
        diagramAdvised: true,
      };

      setEvaluation(res);
      setIsThinking(false);
    }, 800);
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 select-none overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white tracking-wide">
                GuruGeo AI · CBSE PGT Copilot
              </h2>
              <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                Subject Code 029
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {lang === "hi"
                ? "20-वर्षीय वरिष्ठ सीबीएसई भूगोल पीजीटी शिक्षक परामर्शदाता एवं बोर्ड उत्तर परीक्षक"
                : "20-Year Senior CBSE Geography PGT Mentor & Board Exam Marking Evaluator"}
            </p>
          </div>
        </div>

        {/* Mode Selector */}
        <div className="hidden sm:flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setMode("doubt_solver")}
            className={`px-3 py-1.5 rounded-lg transition ${
              mode === "doubt_solver"
                ? "bg-purple-600 text-white shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {lang === "hi" ? "संकल्पना समाधान" : "Doubt Solver"}
          </button>
          <button
            onClick={() => setMode("board_evaluator")}
            className={`px-3 py-1.5 rounded-lg transition ${
              mode === "board_evaluator"
                ? "bg-purple-600 text-white shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {lang === "hi" ? "बोर्ड उत्तर परीक्षक" : "Board Evaluator"}
          </button>
          <button
            onClick={() => setMode("viva_examiner")}
            className={`px-3 py-1.5 rounded-lg transition ${
              mode === "viva_examiner"
                ? "bg-purple-600 text-white shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {lang === "hi" ? "प्रयोगात्मक वाइवा" : "Viva Examiner"}
          </button>
        </div>

        <button
          onClick={onClose}
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition"
          title="Close Copilot"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main Container */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Column: Chat or Evaluation Workspace */}
        <div className="flex-1 flex flex-col border-b md:border-b-0 md:border-r border-slate-800 overflow-hidden">
          {mode === "doubt_solver" || mode === "viva_examiner" ? (
            <>
              {/* Chat Thread */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4 custom-scrollbar">
                {conversation.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex gap-3 max-w-3xl ${
                      msg.sender === "user" ? "ml-auto flex-row-reverse" : ""
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                        msg.sender === "user"
                          ? "bg-purple-600 text-white"
                          : "bg-slate-800 border border-slate-700 text-purple-400"
                      }`}
                    >
                      {msg.sender === "user" ? "Me" : <Bot className="w-4 h-4" />}
                    </div>
                    <div
                      className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-purple-600 text-white rounded-tr-none"
                          : "bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none whitespace-pre-line"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {isThinking && (
                  <div className="flex gap-3 items-center text-xs text-purple-400 p-2">
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>
                      {lang === "hi"
                        ? "गुरु-जियो उत्तर एवं मार्किंग स्कीम तैयार कर रहा है..."
                        : "GuruGeo is formulating marking scheme breakdown..."}
                    </span>
                  </div>
                )}
              </div>

              {/* Chat Input Bar */}
              <div className="p-3 bg-slate-900 border-t border-slate-800 flex gap-2 items-center shrink-0">
                <input
                  type="text"
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAskDoubt()}
                  placeholder={
                    lang === "hi"
                      ? "भौगोलिक संकल्पना या प्रश्न पूछें (उदा. 'मानसून प्रस्फोट', 'छाया क्षेत्र')..."
                      : "Ask any NCERT Geography concept or board query (e.g. 'Shadow zone bounds')..."
                  }
                  className="flex-1 px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500"
                />
                <button
                  onClick={() => handleAskDoubt()}
                  disabled={!inputQuery.trim() || isThinking}
                  className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-semibold transition"
                  title="Send Question"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            /* Board Answer Evaluator View */
            <div className="flex-1 p-4 overflow-y-auto space-y-4 custom-scrollbar flex flex-col">
              <div className="flex items-center justify-between bg-slate-900 p-3 rounded-xl border border-slate-800 shrink-0">
                <div className="flex items-center gap-2 text-xs">
                  <FileText className="w-4 h-4 text-purple-400" />
                  <span className="font-semibold text-slate-200">
                    {lang === "hi" ? "सीबीएसई बोर्ड अंक वेटेज:" : "CBSE Board Marks Weightage:"}
                  </span>
                </div>
                <div className="flex gap-2 text-xs">
                  <button
                    onClick={() => setMarksWeightage(3)}
                    className={`px-3 py-1 rounded-lg border font-semibold transition ${
                      marksWeightage === 3
                        ? "bg-purple-600 text-white border-purple-500"
                        : "bg-slate-950 text-slate-400 border-slate-800"
                    }`}
                  >
                    3 Marks (Short)
                  </button>
                  <button
                    onClick={() => setMarksWeightage(5)}
                    className={`px-3 py-1 rounded-lg border font-semibold transition ${
                      marksWeightage === 5
                        ? "bg-purple-600 text-white border-purple-500"
                        : "bg-slate-950 text-slate-400 border-slate-800"
                    }`}
                  >
                    5 Marks (Long)
                  </button>
                </div>
              </div>

              {/* Input Area */}
              <div className="space-y-1.5 flex-1 flex flex-col">
                <label className="text-xs font-semibold text-slate-300">
                  {lang === "hi"
                    ? "अपना लिखित उत्तर यहाँ पेस्ट या टाइप करें:"
                    : "Paste or type your student answer for grading:"}
                </label>
                <textarea
                  value={studentAnswer}
                  onChange={(e) => setStudentAnswer(e.target.value)}
                  placeholder={
                    lang === "hi"
                      ? "उदाहरण: 'भूकंपीय छाया क्षेत्र वह भू-भाग है जहाँ कोई भी प्रत्यक्ष भूकंपीय तरंगें अभिलेखित नहीं होतीं...'"
                      : "e.g. 'A seismic shadow zone is a specific area of Earth's surface where seismographs fail to detect direct P or S waves from an earthquake...'"
                  }
                  className="flex-1 min-h-[160px] p-3.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 resize-none font-sans"
                />
              </div>

              <div className="flex justify-end gap-2 shrink-0">
                <button
                  onClick={() => {
                    setStudentAnswer("");
                    setEvaluation(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 text-xs font-semibold transition flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{lang === "hi" ? "साफ करें" : "Reset"}</span>
                </button>
                <button
                  onClick={handleEvaluateAnswer}
                  disabled={!studentAnswer.trim() || isThinking}
                  className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white text-xs font-bold transition shadow-md flex items-center gap-2"
                >
                  <Award className="w-4 h-4" />
                  <span>
                    {isThinking
                      ? lang === "hi"
                        ? "मूल्यांकन जारी..."
                        : "Evaluating..."
                      : lang === "hi"
                      ? "बोर्ड मार्किंग स्कीम से जांचें"
                      : "Evaluate Against Board Rubric"}
                  </span>
                </button>
              </div>

              {/* Evaluation Report */}
              {evaluation && (
                <div className="p-4 bg-slate-900 border border-purple-500/30 rounded-2xl space-y-3 shrink-0">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-emerald-400">
                        {evaluation.score} / {evaluation.maxScore}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        Grade {evaluation.grade}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400">
                      CBSE Subject Code 029 Standard
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {lang === "hi" ? evaluation.feedbackHi : evaluation.feedbackEn}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                      <span className="font-bold text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Technical Keywords Found:
                      </span>
                      <p className="text-slate-300">
                        {evaluation.keywordsFound.length
                          ? evaluation.keywordsFound.join(", ")
                          : "None detected"}
                      </p>
                    </div>

                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-1">
                      <span className="font-bold text-amber-400 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> Recommended Additions:
                      </span>
                      <p className="text-slate-300">
                        {evaluation.missingKeywords.join("; ")}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Preset High-Yield CBSE Curriculum Questions & Guidelines */}
        <div className="w-full md:w-80 bg-slate-900/60 p-4 space-y-4 overflow-y-auto custom-scrollbar shrink-0">
          <div className="space-y-1">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-amber-400" />
              <span>{lang === "hi" ? "अति महत्वपूर्ण बोर्ड प्रश्न" : "High-Yield Board Topics"}</span>
            </h3>
            <p className="text-[11px] text-slate-400">
              {lang === "hi"
                ? "विगत 10 वर्षों के सीबीएसई प्रश्नपत्रों पर आधारित"
                : "Frequently tested across 10-year CBSE Board Papers"}
            </p>
          </div>

          <div className="space-y-2">
            {PRESET_QUERIES.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => handleAskDoubt(lang === "hi" ? preset.qHi : preset.qEn)}
                className="w-full text-left p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-purple-500/40 transition space-y-1 group"
              >
                <div className="flex items-center justify-between text-[11px] font-semibold text-purple-400 group-hover:text-purple-300">
                  <span>{preset.topic}</span>
                  <span className="text-[10px] text-slate-500 font-mono">3–5 Marks</span>
                </div>
                <p className="text-[11px] text-slate-300 line-clamp-2">
                  {lang === "hi" ? preset.qHi : preset.qEn}
                </p>
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/20 space-y-2 text-[11px]">
            <span className="font-bold text-purple-300 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{lang === "hi" ? "20-वर्षीय पीजीटी गुरु मंत्र" : "20-Year PGT Scoring Secret"}</span>
            </span>
            <p className="text-slate-300 leading-relaxed">
              {lang === "hi"
                ? "सीबीएसई बोर्ड में 70 में से 70 अंक लाने के 3 स्वर्णिम नियम: (1) हर बिंदु का एक स्पष्ट तकनीकी उपशीर्षक हो, (2) उत्तर में कम से कम एक नामांकित आरेख (Diagram) अवश्य हो, (3) भारत के मानचित्र कार्य में सटीक स्थान अंकन हेतु 1 मिमी टॉलरेंस रखें।"
                : "3 Golden Rules for scoring 70/70 in CBSE Geography: (1) Lead every point with a bold technical sub-heading, (2) Always sketch a neat labeled pencil diagram for physical concepts, (3) Keep map location tolerances within ±1.5 mm on standard Survey of India outlines."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
