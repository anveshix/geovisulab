/**
 * CBSE Geography Solved Board Questions & Marking Keys
 * Classes XI & XII (Subject Code 029)
 * Organized by Question Typology & Marks Weightage
 */

export interface BoardQuestionItem {
  id: string;
  book: string;
  chapter: string;
  classGrade: "11" | "12";
  marks: 1 | 3 | 5;
  typology: "MCQ / Assertion" | "Short Analytical" | "Long Evaluative" | "Case Study";
  questionEn: string;
  questionHi: string;
  markingSchemeEn: string[];
  markingSchemeHi: string[];
  commonPitfallsEn: string;
  commonPitfallsHi: string;
  diagramRequired: boolean;
  diagramAdviceEn?: string;
  diagramAdviceHi?: string;
}

export const CBSE_SOLVED_BOARD_VAULT: BoardQuestionItem[] = [
  {
    id: "q-shadow-zones",
    book: "Fundamentals of Physical Geography",
    chapter: "Ch 3: Interior of the Earth",
    classGrade: "11",
    marks: 3,
    typology: "Short Analytical",
    questionEn: "Differentiate between P-wave and S-wave shadow zones. Why does this difference occur?",
    questionHi: "पी-तरंग तथा एस-तरंग छाया क्षेत्रों में अंतर स्पष्ट कीजिए। यह अंतर क्यों उत्पन्न होता है?",
    markingSchemeEn: [
      "1 Mark: P-wave shadow zone extends as a ring between 105° and 145° from earthquake epicenter due to refraction through liquid core.",
      "1 Mark: S-wave shadow zone is significantly larger, extending continuously from 105° to 180° (over 40% of Earth's surface).",
      "1 Mark: Reason: S-waves are shear/transverse waves and strictly cannot propagate through liquids (liquid outer core below Gutenberg discontinuity at 2900 km acts as a total barrier).",
    ],
    markingSchemeHi: [
      "1 अंक: पी-तरंग छाया क्षेत्र अधिकेंद्र से 105° से 145° के बीच वलयाकार पट्टी में होता है (तरल क्रोड में अपवर्तन के कारण)।",
      "1 अंक: एस-तरंग छाया क्षेत्र बहुत बड़ा होता है, जो 105° से 180° तक निरंतर फैला होता है (धरातल का 40% से अधिक भाग)।",
      "1 अंक: कारण: एस-तरंगें अनुप्रस्थ तरंगें हैं और तरल माध्यम में गमन नहीं कर सकतीं (2,900 किमी पर गुटेनबर्ग असांतत्य के नीचे तरल बाह्य क्रोड उन्हें पूर्णतः अवरुद्ध कर देता है)।",
    ],
    commonPitfallsEn: "Do not write 142° for P-wave shadow zone; NCERT Fig 3.2 explicitly standardizes 105° to 145°.",
    commonPitfallsHi: "पी-तरंग छाया क्षेत्र को 142° न लिखें; एनसीईआरटी चित्र 3.2 में मानक सीमा 105° से 145° निर्धारित है।",
    diagramRequired: true,
    diagramAdviceEn: "Draw concentric circle Earth cutaway showing ray paths diverging at 105° and shadow bands labeled.",
    diagramAdviceHi: "पृथ्वी का संकेन्द्री वृत्त आरेख बनाएं जिसमें 105° पर किरणों का विचलन तथा छाया क्षेत्र नामांकित हों।",
  },
  {
    id: "q-heat-budget",
    book: "Fundamentals of Physical Geography",
    chapter: "Ch 9: Solar Radiation, Heat Budget & Temperature",
    classGrade: "11",
    marks: 5,
    typology: "Long Evaluative",
    questionEn: "Explain the global heat budget of the Earth with a balanced 100-unit thermodynamic model.",
    questionHi: "100-इकाइयों के संतुलित ऊष्मागतिक मॉडल के आधार पर पृथ्वी के वैश्विक ऊष्मा बजट की व्याख्या कीजिए।",
    markingSchemeEn: [
      "1 Mark: Definition of heat budget (thermodynamic equilibrium between incoming solar shortwave and outgoing terrestrial longwave radiation).",
      "1.5 Marks: Planetary Albedo: 35 units reflected back into space (27 by clouds, 6 by scattering, 2 by snow/ice).",
      "1 Mark: Absorption: 14 units absorbed by atmosphere + 51 units absorbed by Earth's surface (17 direct + 34 diffuse).",
      "1.5 Marks: Terrestrial Re-radiation: 17 units directly to space + 34 units absorbed by atmosphere (23 latent + 9 convection + 2 radiation); atmosphere emits 48 units to space. Total returned = 35 + 17 + 48 = 100 units.",
    ],
    markingSchemeHi: [
      "1 अंक: ऊष्मा बजट की परिभाषा (आगामी सौर लघुतरंग विकिरण तथा बहिर्गामी भौम दीर्घतरंग विकिरण के बीच संतुलन)।",
      "1.5 अंक: ऐल्बीडो: 35 इकाइयां अंतरिक्ष में परावर्तित (27 बादलों द्वारा, 6 प्रकीर्णन द्वारा, 2 हिम द्वारा)।",
      "1 अंक: अवशोषण: 14 इकाइयां वायुमंडल द्वारा + 51 इकाइयां धरातल द्वारा (17 प्रत्यक्ष + 34 विसरित)।",
      "1.5 अंक: भौम विकिरण: 17 इकाइयां सीधे अंतरिक्ष को + 34 वायुमंडल को; वायुमंडल कुल 48 इकाइयां अंतरिक्ष को लौटाता है। कुल वापसी = 35 + 17 + 48 = 100 इकाइयां।",
    ],
    commonPitfallsEn: "Forgetting to account for latent heat (23 units) and sensible heat convection (9 units).",
    commonPitfallsHi: "वाष्पीकरण की गुप्त ऊष्मा (23 इकाइयां) तथा संवहन (9 इकाइयां) को भूल जाना।",
    diagramRequired: true,
    diagramAdviceEn: "Draw the standard NCERT 100-unit flow chart showing arrows splitting into 35 albedo and 65 absorbed.",
    diagramAdviceHi: "एनसीईआरटी का मानक 100-इकाई प्रवाह संचित्र बनाएं जिसमें 35 ऐल्बीडो एवं 65 अवशोषित इकाइयां दर्शाई गई हों।",
  },
  {
    id: "q-monsoon-mechanism",
    book: "India: Physical Environment",
    chapter: "Ch 4: Climate",
    classGrade: "11",
    marks: 5,
    typology: "Long Evaluative",
    questionEn: "Describe the modern mechanism of the Indian Southwest Monsoon with reference to Jet Streams and ITCZ.",
    questionHi: "जेट स्ट्रीम एवं आईटीसीजेड के संदर्भ में भारतीय दक्षिण-पश्चिम मानसून की आधुनिक क्रियाविधि का वर्णन कीजिए।",
    markingSchemeEn: [
      "1 Mark: Thermal low over Tibetan Plateau creating upper-tropospheric anticyclonic divergence.",
      "1 Mark: Tropical Easterly Jet (TEJ) at ~14°N accelerating cross-equatorial Somali Jet from Mascarene High.",
      "1 Mark: Shift of ITCZ to 20°-25°N over Gangetic plain (Monsoon Trough) pulling maritime tropical air.",
      "1 Mark: Bifurcation into Arabian Sea branch (Western Ghats orographic barrier) and Bay of Bengal branch (Arakan Yoma deflection).",
      "1 Mark: Impact of teleconnections (El Niño causing monsoon failure vs Positive IOD boosting rains).",
    ],
    markingSchemeHi: [
      "1 अंक: तिब्बत के पठार पर तापीय निम्न दाब तथा ऊपरी क्षोभमंडल में प्रतिचक्रवाती अपसरण।",
      "1 अंक: 14°N पर उष्णकटिबंधीय पूर्वी जेट (TEJ) द्वारा मस्करिन हाई से सोमाली जेट को खींचना।",
      "1 अंक: आईटीसीजेड का गंगा मैदान पर 20°-25°N खिसकाव (मानसूनी गर्त)।",
      "1 अंक: दो शाखाओं में विभाजन: अरब सागर शाखा (पश्चिमी घाट अवरोध) एवं बंगाल की खाड़ी शाखा (अराकान योमा विक्षेपण)।",
      "1 अंक: जलवायु टेलीकनेक्शन प्रभाव (अल नीनो से सूखा जोखिम तथा धनात्मक IOD से अनुकूल वर्षा)।",
    ],
    commonPitfallsEn: "Attributing monsoon solely to classical differential land-sea heating without mentioning upper-air jet streams.",
    commonPitfallsHi: "केवल जल-थल के तापीय विरोधाभास तक सीमित रहना और जेट स्ट्रीम एवं तिब्बत के पठार की भूमिका छोड़ देना।",
    diagramRequired: true,
    diagramAdviceEn: "Sketch outline of India with arrows showing SW wind direction, Western Ghats barrier and ITCZ axis.",
    diagramAdviceHi: "भारत का रेखाचित्र बनाएं जिसमें दक्षिण-पश्चिम पवनों की दिशा, पश्चिमी घाट तथा आईटीसीजेड अक्ष दर्शाइए।",
  },
  {
    id: "q-demographic-transition",
    book: "Fundamentals of Human Geography",
    chapter: "Ch 2: The World Population",
    classGrade: "12",
    marks: 5,
    typology: "Long Evaluative",
    questionEn: "Explain the three main stages of the Demographic Transition Theory with suitable country examples and pyramid shapes.",
    questionHi: "उपयुक्त देशों के उदाहरणों एवं पिरामिड आकृतियों सहित जनांकिकीय संक्रमण सिद्धांत के प्रमुख चरणों की व्याख्या कीजिए।",
    markingSchemeEn: [
      "1 Mark: Stage I: High birth & death rates (~35/1000). Agrarian subsistence, low life expectancy (e.g. rainforest tribes).",
      "1.5 Marks: Stage II: Death rate drops rapidly due to healthcare; birth rate stays high. Population explosion. Triangular expanding pyramid with wide base (e.g. Nigeria, Uganda).",
      "1.5 Marks: Stage III: Birth rate declines due to urbanization and female literacy; growth slows. Bell-shaped / stationary pyramid (e.g. India, Mexico).",
      "1 Mark: Stage IV/V: Low birth & death rates or natural decline. Constrictive tapered base pyramid (e.g. Japan, Germany).",
    ],
    markingSchemeHi: [
      "1 अंक: प्रथम चरण: उच्च जन्म व मृत्यु दर (~35/1000)। जीवन निर्वाह कृषि, अल्प जीवन प्रत्याशा।",
      "1.5 अंक: द्वितीय चरण: स्वास्थ्य सुधारों से मृत्यु दर में तीव्र गिरावट; जन्म दर उच्च। जनसंख्या विस्फोट। चौड़े आधार वाला त्रिभुजाकार पिरामिड (नाइजीरिया)।",
      "1.5 अंक: तृतीय चरण: नगरीकरण व महिला साक्षरता से जन्म दर में कमी; वृद्धि मंद। घंटीनुमा पिरामिड (भारत)।",
      "1 अंक: चतुर्थ/पंचम चरण: न्यून जन्म व मृत्यु दर अथवा ऋणात्मक वृद्धि। संकीर्ण आधार वाला पिरामिड (जापान)।",
    ],
    commonPitfallsEn: "Failing to correlate the transition stage with its corresponding age-sex pyramid geometry.",
    commonPitfallsHi: "संक्रमण चरण को उसकी संगत आयु-लिंग पिरामिड आकृति के साथ न जोड़ना।",
    diagramRequired: true,
    diagramAdviceEn: "Draw the standard Warren Thompson 2-curve graph showing CBR and CDR converging over time.",
    diagramAdviceHi: "मानक वारेन थॉम्पसन दोहरी वक्र रेखा खींचें जिसमें समय के साथ जन्म व मृत्यु दर का अभिसरण दर्शाया गया हो।",
  },
  {
    id: "q-human-geography-schools",
    book: "Fundamentals of Human Geography",
    chapter: "Ch 1: Human Geography Nature & Scope",
    classGrade: "12",
    marks: 3,
    typology: "Short Analytical",
    questionEn: "Explain Griffith Taylor's concept of 'Neo-Determinism' or 'Stop and Go Determinism'.",
    questionHi: "ग्रिफिथ टेलर की 'नव-निश्चयवाद' अथवा 'रुको और जाओ निश्चयवाद' की संकल्पना को स्पष्ट कीजिए।",
    markingSchemeEn: [
      "1 Mark: Conceptual synthesis between absolute Environmental Determinism (nature dictates) and radical Possibilism (human supremacy).",
      "1 Mark: Traffic Light Analogy: A city traffic controller can guide and pace traffic but cannot change its direction. Nature sets possibilities and limits; humans accelerate or decelerate within those bounds.",
      "1 Mark: Sustainable development perspective: Possibilities can be developed within the limits set by nature without causing environmental disasters (e.g. greenhouse warming, ozone depletion).",
    ],
    markingSchemeHi: [
      "1 अंक: पूर्ण पर्यावरणीय निश्चयवाद (प्रकृति का प्रभुत्व) तथा संभावनावाद (मानव स्वतंत्रता) के मध्य समन्वय।",
      "1 अंक: ट्रैफिक लाइट उपमा: ट्रैफिक पुलिसकर्मी गति को धीमा या तेज कर सकता है परंतु दिशा नहीं बदल सकता। प्रकृति सीमाएं तय करती है, मानव उनके भीतर गति तय करता है।",
      "1 अंक: सतत विकास दृष्टिकोण: प्रकृति द्वारा निर्धारित सीमाओं के भीतर बिना पर्यावरणीय विनाश (जैसे ग्लोबल वार्मिंग) के विकास करना।",
    ],
    commonPitfallsEn: "Describing it merely as determinism without highlighting the middle-path / traffic light metaphor.",
    commonPitfallsHi: "ट्रैफिक लाइट उपमा तथा मध्यम मार्ग का उल्लेख किए बिना केवल सामान्य निश्चयवाद लिखना।",
    diagramRequired: false,
  },
];
