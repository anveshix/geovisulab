import type { LessonCapsule } from "../lessons";

/** Class XI — Fundamentals of Physical Geography (registry ids c11-phys-ch1 … ch14). */
export const XI_PHYSICAL: LessonCapsule[] = [
  {
    chapterId: "c11-phys-ch1",
    hook: {
      en: "Why do people in Delhi eat wheat rotis while people in Kolkata eat rice? One rainfall map explains it. That 'why there?' question is geography.",
      hi: "दिल्ली में गेहूँ की रोटी और कोलकाता में चावल क्यों? वर्षा का एक नक्शा इसका उत्तर दे देता है। यही 'वहीं क्यों?' वाला प्रश्न भूगोल है।",
    },
    bigIdea: {
      en: "Geography studies the Earth as the home of humans and asks three things: WHERE is it, WHY is it there, and SO WHAT for people. It joins natural and human subjects through space.",
      hi: "भूगोल पृथ्वी को मानव के घर के रूप में पढ़ता है और तीन प्रश्न पूछता है: कहाँ है, वहाँ क्यों है, और मनुष्य पर इसका क्या असर है। यह प्राकृतिक और मानवीय विषयों को स्थान के आधार पर जोड़ता है।",
    },
    steps: [
      {
        title: { en: "Two ways to study the Earth", hi: "अध्ययन के दो उपागम" },
        body: {
          en: "Systematic (Humboldt): take ONE element — say climate — and study it for the whole world. Regional (Ritter): take ONE region — say the Ganga plain — and study all its elements together. Hartshorne called this areal differentiation: no two places are identical.",
          hi: "क्रमबद्ध (हम्बोल्ट): एक तत्व, जैसे जलवायु, को पूरे विश्व के लिए पढ़ना। प्रादेशिक (रिटर): एक प्रदेश, जैसे गंगा का मैदान, के सभी तत्वों को साथ पढ़ना। हार्टशोर्न ने इसे क्षेत्रीय विभेदन कहा: कोई दो स्थान एक जैसे नहीं।",
        },
        lab: "globe",
      },
      {
        title: { en: "Branches: physical and human", hi: "शाखाएँ: भौतिक और मानवीय" },
        body: {
          en: "Physical: geomorphology, climatology, hydrology, soil geography, biogeography. Human: social, economic, population & settlement, political, historical geography. Human–environment ideas: environmental determinism, possibilism, and Griffith Taylor's neo-determinism ('stop and go').",
          hi: "भौतिक: भू-आकृति विज्ञान, जलवायु विज्ञान, जल विज्ञान, मृदा भूगोल, जैव भूगोल। मानवीय: सामाजिक, आर्थिक, जनसंख्या व बस्ती, राजनीतिक, ऐतिहासिक भूगोल। मानव–पर्यावरण विचार: निश्चयवाद, सम्भववाद, और ग्रिफिथ टेलर का नवनिश्चयवाद ('रुको और जाओ')।",
        },
      },
      {
        title: { en: "Modern tools: geoinformatics", hi: "आधुनिक उपकरण: भू-सूचना विज्ञान" },
        body: {
          en: "Cartography makes maps, remote sensing collects images from satellites, GPS gives exact position, and GIS stores and analyses all of it as layers. Together they are called geoinformatics.",
          hi: "मानचित्रकला नक्शे बनाती है, सुदूर संवेदन उपग्रह चित्र लाता है, GPS सटीक स्थिति देता है और GIS इन सबको परतों में रखकर विश्लेषण करता है। इन सबको भू-सूचना विज्ञान कहते हैं।",
        },
        lab: "practical",
      },
    ],
    traps: [
      { wrong: "Geography is only memorising capitals and rivers.", right: "It explains spatial patterns and relationships: why things are where they are, and how they connect." },
      { wrong: "Physical and human geography are unrelated.", right: "They meet in human–environment interaction; the three views are determinism, possibilism and neo-determinism." },
    ],
    boardAnswer: {
      q: "Distinguish between the systematic and the regional approach in geography.",
      marks: 3,
      points: ["Systematic (Humboldt): studies one phenomenon at a time for the whole world", "Regional (Ritter): studies all phenomena within one defined region", "Example for each, e.g. world climate vs. the Ganga plain", "Both use spatial analysis; Hartshorne's areal differentiation links them"],
    },
    mnemonic: { en: "WHERE – WHY – SO WHAT: every geography answer should travel through these three stops.", hi: "कहाँ – क्यों – तो क्या: हर भूगोल उत्तर इन तीन पड़ावों से गुजरे।" },
    draw: "A Venn diagram: Physical geography ∩ Human geography = human–environment interaction",
  },
  {
    chapterId: "c11-phys-ch2",
    hook: {
      en: "Every atom of oxygen you breathe was made inside a star or by a plant. How did a ball of gas become a living planet?",
      hi: "आप जो ऑक्सीजन साँस में लेते हैं वह या तो तारे में बनी या पौधे ने बनाई। गैस का गोला जीवित ग्रह कैसे बना?",
    },
    bigIdea: {
      en: "The universe began with the Big Bang about 13.7 billion years ago; the solar system formed from a nebula; Earth (about 4.6 billion years old) separated into layers, built an atmosphere in three stages, and then life changed that atmosphere.",
      hi: "लगभग 13.7 अरब वर्ष पहले महाविस्फोट से ब्रह्मांड बना; सौरमंडल निहारिका से बना; पृथ्वी (लगभग 4.6 अरब वर्ष) परतों में बँटी, तीन चरणों में वायुमंडल बना और फिर जीवन ने उसे बदल दिया।",
    },
    steps: [
      {
        title: { en: "Big Bang and expanding universe", hi: "महाविस्फोट और फैलता ब्रह्मांड" },
        body: {
          en: "Edwin Hubble (1920) showed galaxies are moving apart, so the universe expands. Run the expansion backwards: everything began from a tiny, extremely hot, dense state. The Big Bang is expansion of space itself, not a bomb going off in empty space.",
          hi: "एडविन हब्बल (1920) ने दिखाया कि आकाशगंगाएँ दूर जा रही हैं, यानी ब्रह्मांड फैल रहा है। इसे पीछे चलाएँ तो सब कुछ एक अति सूक्ष्म, अति तप्त और सघन अवस्था से शुरू हुआ। महाविस्फोट स्वयं अंतरिक्ष का फैलाव है, खाली अंतरिक्ष में बम फटना नहीं।",
        },
        model: "bigbang-planets",
      },
      {
        title: { en: "Why inner planets are rocky, outer planets are gas", hi: "भीतरी ग्रह ठोस, बाहरी गैसीय क्यों" },
        body: {
          en: "Terrestrial planets (Mercury, Venus, Earth, Mars) formed near the hot young Sun: solar wind blew away light gases and their small gravity could not hold them. Jovian planets (Jupiter, Saturn, Uranus, Neptune) formed farther away, were bigger and kept thick gas envelopes.",
          hi: "पार्थिव ग्रह (बुध, शुक्र, पृथ्वी, मंगल) तप्त युवा सूर्य के पास बने: सौर पवनों ने हल्की गैसें उड़ा दीं और छोटा गुरुत्व उन्हें रोक न सका। बृहस्पति जैसे ग्रह दूर बने, बड़े थे और घने गैसीय आवरण बचा सके।",
        },
      },
      {
        title: { en: "Earth sorts itself: differentiation", hi: "पृथ्वी की छँटाई: विभेदन" },
        body: {
          en: "Heat made Earth partly molten, so dense iron and nickel sank to the core and light silicates rose to form the mantle and a thin crust. Watch the heavy and light blobs trade places.",
          hi: "ताप से पृथ्वी आंशिक पिघली, भारी लोहा-निकल कोर में धँसे और हल्के सिलिकेट ऊपर आकर मैंटल व पतली भूपर्पटी बने। भारी और हल्के कणों का स्थान बदलना देखें।",
        },
        model: "earth-differentiation",
      },
      {
        title: { en: "Three atmospheres, the oceans and life", hi: "तीन वायुमंडल, महासागर और जीवन" },
        body: {
          en: "Stage 1: primordial hydrogen and helium were blown away. Stage 2: degassing from the interior gave water vapour, nitrogen, CO2, methane, ammonia; the cooling vapour became oceans. Stage 3: photosynthesis by early life (3.8 billion years ago) added free oxygen.",
          hi: "चरण 1: आदि हाइड्रोजन-हीलियम उड़ गई। चरण 2: भीतर से गैसें निकलीं (जलवाष्प, नाइट्रोजन, CO₂, मीथेन, अमोनिया); ठंडा होकर वाष्प महासागर बना। चरण 3: प्रारंभिक जीवन (3.8 अरब वर्ष पूर्व) के प्रकाश-संश्लेषण से मुक्त ऑक्सीजन जुड़ी।",
        },
        model: "atmosphere-ocean-life",
      },
    ],
    traps: [
      { wrong: "The Big Bang was an explosion at one point in space.", right: "It was the expansion of space; every galaxy recedes from every other, which Hubble observed." },
      { wrong: "Earth's first atmosphere is the one we breathe now.", right: "The first H and He were lost; oxygen in today's air came mainly from photosynthesis." },
    ],
    boardAnswer: {
      q: "Describe the three stages in the evolution of Earth's atmosphere.",
      marks: 3,
      points: ["Loss of primordial atmosphere (H, He) due to solar winds and weak gravity", "Degassing: water vapour, N2, CO2, CH4, NH3 released from the interior; vapour condensed to form oceans", "Photosynthesis by early life released oxygen"],
    },
    mnemonic: { en: "My Very Educated Mother Just Served Us Nachos: Mercury, Venus, Earth, Mars | Jupiter, Saturn, Uranus, Neptune.", hi: "ग्रह क्रम: बुध, शुक्र, पृथ्वी, मंगल | बृहस्पति, शनि, अरुण, वरुण। पहले चार ठोस, बाद के चार गैसीय।" },
    draw: "Timeline strip: Big Bang → Solar nebula → Earth forms (4.6 bn yr) → Oceans → Life → Oxygen",
  },
  {
    chapterId: "c11-phys-ch3",
    hook: {
      en: "The deepest hole ever drilled (Kola, about 12 km) is a scratch on a 6,371 km radius. How do we know what lies below?",
      hi: "अब तक का सबसे गहरा छेद (कोला, लगभग 12 किमी) 6,371 किमी त्रिज्या पर एक खरोंच भर है। फिर नीचे क्या है, यह कैसे पता?",
    },
    bigIdea: {
      en: "Earth's interior is read indirectly, mainly from how earthquake waves bend, speed up, slow down or vanish. This shows three layers: crust, mantle, and a core with a liquid outer part.",
      hi: "पृथ्वी का भीतरी भाग अप्रत्यक्ष रूप से, मुख्यतः भूकंपीय तरंगों के मुड़ने, तेज़-धीमे होने या लुप्त होने से जाना जाता है। इससे तीन परतें मिलती हैं: भूपर्पटी, मैंटल और कोर, जिसका बाहरी भाग द्रव है।",
    },
    steps: [
      {
        title: { en: "Evidence: direct and indirect", hi: "साक्ष्य: प्रत्यक्ष और अप्रत्यक्ष" },
        body: {
          en: "Direct: mining, deep drilling, volcanic eruptions. Indirect: temperature and pressure rise with depth, meteorites, gravity and magnetic anomalies, and above all seismic waves.",
          hi: "प्रत्यक्ष: खनन, गहरी खुदाई, ज्वालामुखी उद्गार। अप्रत्यक्ष: गहराई के साथ तापमान-दाब वृद्धि, उल्का पिंड, गुरुत्व व चुंबकीय विसंगतियाँ, और सर्वोपरि भूकंपीय तरंगें।",
        },
      },
      {
        title: { en: "P-waves, S-waves and the shadow zones", hi: "P-तरंगें, S-तरंगें और छाया क्षेत्र" },
        body: {
          en: "P-waves (primary) are push–pull and travel through solids, liquids and gases. S-waves (secondary) shake sideways and travel only through solids. S-waves vanish beyond 105° from the epicentre, so part of the core is liquid. P-waves bend at the core, leaving a shadow zone between 105° and 145°.",
          hi: "P-तरंगें (प्राथमिक) आगे-पीछे दबाव वाली हैं और ठोस, द्रव, गैस सब में चलती हैं। S-तरंगें (द्वितीयक) अनुप्रस्थ हैं और केवल ठोस में चलती हैं। 105° के बाद S-तरंगें लुप्त हैं, अर्थात् कोर का एक भाग द्रव है। P-तरंगें कोर पर मुड़ती हैं और 105° से 145° के बीच छाया क्षेत्र बनता है।",
        },
        lab: "earth_interior",
      },
      {
        title: { en: "The three layers", hi: "तीन परतें" },
        body: {
          en: "Crust: thin skin, 5 km (oceanic) to about 30 km (continental), separated from the mantle by the Mohorovičić discontinuity. Mantle: up to about 2,900 km, solid but with a weak, plastic asthenosphere. Core: 2,900–6,371 km, nickel and iron, outer part liquid, inner part solid; the Gutenberg discontinuity lies at the core–mantle boundary.",
          hi: "भूपर्पटी: पतली परत, 5 किमी (महासागरीय) से लगभग 30 किमी (महाद्वीपीय), मोहो असांतत्य से मैंटल से अलग। मैंटल: लगभग 2,900 किमी तक, ठोस पर दुर्बल प्लास्टिक एस्थेनोस्फियर सहित। कोर: 2,900–6,371 किमी, निकल-लोहा, बाहरी द्रव, भीतरी ठोस; कोर-मैंटल सीमा पर गुटेनबर्ग असांतत्य।",
        },
        lab: "earth_interior",
      },
    ],
    traps: [
      { wrong: "The Earth's interior is all molten lava.", right: "Only the outer core is liquid. The mantle is solid; magma forms only locally." },
      { wrong: "The epicentre is where the earthquake begins.", right: "It begins at the focus (hypocentre) underground; the epicentre is the point on the surface directly above." },
    ],
    boardAnswer: {
      q: "How do seismic waves help us understand the interior of the Earth?",
      marks: 5,
      points: ["Types: P, S and surface waves", "P-waves pass through solids, liquids and gases; S-waves only through solids", "S-waves are absent beyond 105° → outer core is liquid", "Shadow zones: P-waves absent 105°–145°; S-waves absent beyond 105°", "Changes in wave speed locate discontinuities (Moho, Gutenberg, Lehmann)"],
    },
    mnemonic: { en: "P = Push-pull, passes through all. S = Shake sideways, Solids only.", hi: "P = धक्का-खिंचाव, सब में जाती है। S = बगल में हिलाव, सिर्फ़ ठोस में।" },
    draw: "Concentric circles with crust/mantle/outer core/inner core and the P and S shadow zones",
  },
  {
    chapterId: "c11-phys-ch4",
    hook: {
      en: "Fossils of the same reptile, Mesosaurus, are found in Brazil and South Africa — an ocean apart. Did the animal swim, or did the land move?",
      hi: "एक ही सरीसृप, मेसोसॉरस, के जीवाश्म ब्राज़ील और दक्षिण अफ्रीका में मिलते हैं, बीच में महासागर। क्या जानवर तैरा या भूमि खिसकी?",
    },
    bigIdea: {
      en: "Alfred Wegener's drift idea (1912) lacked a mechanism. Sea-floor spreading (Hess) supplied it, and plate tectonics tied everything together: the lithosphere is broken into plates that move over the asthenosphere, and their edges make earthquakes, volcanoes and mountains.",
      hi: "वेगनर का प्रवाह विचार (1912) कारण नहीं बता सका। सागर-नितल प्रसरण (हैस) ने कारण दिया और प्लेट विवर्तनिकी ने सबको जोड़ा: स्थलमंडल प्लेटों में टूटा है जो एस्थेनोस्फियर पर खिसकती हैं और उनके किनारों पर भूकंप, ज्वालामुखी और पर्वत बनते हैं।",
    },
    steps: [
      {
        title: { en: "Evidence for drift", hi: "प्रवाह के प्रमाण" },
        body: {
          en: "Jigsaw fit of coasts (Bullard's fit at 1,000 fathoms), same-age rocks across the Atlantic, tillite (glacial) deposits in Gondwana lands, gold placer deposits of Ghana whose source rock is in Brazil, and matching fossils like Mesosaurus.",
          hi: "तटों का पहेली जैसा मेल (बुलार्ड, 1,000 फैदम गहराई पर), अटलांटिक के दोनों ओर समान आयु की चट्टानें, गोंडवाना भूमियों में हिमानी टिल, घाना के प्लेसर स्वर्ण का स्रोत ब्राज़ील में, और मेसोसॉरस जैसे समान जीवाश्म।",
        },
        lab: "globe",
      },
      {
        title: { en: "Sea-floor spreading", hi: "सागर-नितल प्रसरण" },
        body: {
          en: "Magma rises at mid-ocean ridges and makes new crust. Rocks get older away from the ridge and are symmetric in magnetic stripes on both sides. Since oceanic crust is youngest at ridges and is destroyed in trenches, the ocean floor is nowhere older than about 200 million years.",
          hi: "मध्य-महासागरीय कटकों पर मैग्मा ऊपर आकर नई भूपर्पटी बनाता है। चट्टानें कटक से दूर पुरानी होती जाती हैं और दोनों ओर चुंबकीय पट्टियाँ सममित हैं। महासागरीय पर्पटी कटक पर नई बनती और खाइयों में नष्ट होती है, इसलिए सागर-तल लगभग 20 करोड़ वर्ष से पुराना नहीं।",
        },
        model: "sea-floor-spreading",
      },
      {
        title: { en: "Plate boundaries and the Indian plate", hi: "प्लेट सीमाएँ और भारतीय प्लेट" },
        body: {
          en: "Divergent: plates separate (ridges, rifts). Convergent: plates collide (trenches, fold mountains, volcanic arcs). Transform: plates slide past (San Andreas). The Indian plate moved north, crossing the Réunion hotspot (Deccan Traps, ~60 Mya) and then colliding with Eurasia to raise the Himalaya.",
          hi: "अपसारी: प्लेटें दूर जाती हैं (कटक, दरार)। अभिसारी: टकराती हैं (खाई, वलित पर्वत, ज्वालामुखी चाप)। रूपांतरण: बगल से रगड़ती हैं (सान एंड्रियास)। भारतीय प्लेट उत्तर की ओर चली, रीयूनियन हॉटस्पॉट (दक्कन ट्रैप, ~6 करोड़ वर्ष पूर्व) से गुज़री और यूरेशिया से टकराकर हिमालय उठाया।",
        },
        model: "plate-boundaries",
      },
    ],
    traps: [
      { wrong: "Continents plough through the ocean floor.", right: "Continents ride on plates; crust and upper mantle (lithosphere) move together." },
      { wrong: "Plates only meet at coastlines.", right: "Plate edges are marked by ridges, trenches and fold mountains and often lie in mid-ocean or mid-continent." },
    ],
    boardAnswer: {
      q: "Explain the evidences in support of the theory of continental drift.",
      marks: 5,
      points: ["Matching coastlines (Bullard's fit)", "Rocks of same age across oceans", "Tillite deposits and glaciation in southern continents", "Placer gold deposits of Ghana", "Distribution of fossils such as Mesosaurus"],
    },
    mnemonic: { en: "Divergent = Departing, Convergent = Colliding, Transform = Trading places sideways.", hi: "अपसारी = अलग होना, अभिसारी = टकराना, रूपांतरण = बगल से रगड़ना।" },
    draw: "Cross-section of an ocean–continent convergent boundary with trench, volcano and subducting slab",
  },
  {
    chapterId: "c11-phys-ch5",
    hook: {
      en: "The Himalaya is still rising a few millimetres a year, yet rain is wearing it down. Which force wins?",
      hi: "हिमालय अब भी कुछ मिलीमीटर प्रति वर्ष ऊपर उठ रहा है, फिर भी वर्षा उसे घिसा रही है। कौन-सा बल जीतता है?",
    },
    bigIdea: {
      en: "Earth's surface is shaped by a tug-of-war: endogenic (internal) forces build relief, exogenic (external) processes wear it down. Gradation levels the surface by degradation of high ground and aggradation of low ground.",
      hi: "पृथ्वी का धरातल खींचतान से बनता है: अंतर्जात बल उच्चावच बनाते हैं और बहिर्जात प्रक्रियाएँ उसे घिसती हैं। अनावृत्ति ऊँचे भाग को घटाकर (अपघटन) और निचले को भरकर (संचयन) धरातल समतल करती है।",
    },
    steps: [
      {
        title: { en: "Endogenic forces", hi: "अंतर्जात बल" },
        body: {
          en: "Diastrophism includes orogenic (mountain-building, folding) and epeirogenic (slow uplift or subsidence of continents) movements, plus earthquakes and volcanism. Their energy comes from Earth's internal heat.",
          hi: "भू-संचलन में पर्वत-निर्माणकारी (वलन) और महादेश-निर्माणकारी (महाद्वीपों का धीमा उत्थान या अवतलन) संचलन, साथ में भूकंप और ज्वालामुखी आते हैं। इनकी ऊर्जा पृथ्वी की आंतरिक ऊष्मा है।",
        },
      },
      {
        title: { en: "Weathering: breaking rock in place", hi: "अपक्षय: चट्टान को वहीं तोड़ना" },
        body: {
          en: "Physical: frost wedging, thermal expansion and exfoliation, salt crystal growth, unloading. Chemical: solution, carbonation (limestone), hydration, oxidation (rust-red soils), reduction. Biological: roots and burrowing. Weathering is in place; erosion needs a moving agent.",
          hi: "भौतिक: तुषार-कीलन, ताप-प्रसार व अपशल्कन, लवण क्रिस्टल, भारमुक्ति। रासायनिक: विलयन, कार्बोनेशन (चूना पत्थर), जलयोजन, ऑक्सीकरण (लाल मृदा), अपचयन। जैविक: जड़ें व बिल। अपक्षय अपने स्थान पर होता है; अपरदन के लिए गतिशील कारक चाहिए।",
        },
      },
      {
        title: { en: "Mass movement and soil", hi: "संहति संचलन और मृदा" },
        body: {
          en: "Gravity moves weathered debris downslope: slow (creep, solifluction) or rapid (mudflow, debris avalanche, landslide, rockfall). Soil forms from parent material, relief, climate, organisms and time (five factors).",
          hi: "गुरुत्व अपक्षयित मलबे को ढाल के नीचे खिसकाता है: धीमा (विसर्पण, मृदा-सर्पण) या तीव्र (कीचड़-प्रवाह, मलबा अवधाव, भूस्खलन, शैलपात)। मृदा जनक पदार्थ, उच्चावच, जलवायु, जीव और समय, इन पाँच कारकों से बनती है।",
        },
      },
    ],
    traps: [
      { wrong: "Weathering and erosion mean the same thing.", right: "Weathering breaks rock in place; erosion removes and transports it by water, ice, wind or waves." },
      { wrong: "Landslides happen only because of rain.", right: "Rain triggers many, but slope, rock structure, earthquakes and human cutting also matter." },
    ],
    boardAnswer: {
      q: "Distinguish between endogenic and exogenic geomorphic processes.",
      marks: 3,
      points: ["Endogenic: from Earth's interior heat; build relief (diastrophism, volcanism)", "Exogenic: from solar energy and gravity; wear down relief (weathering, mass movement, erosion, deposition)", "Examples and net result: land-building vs. levelling (gradation)"],
    },
    mnemonic: { en: "Weather = Wreck in place. Erode = Escort away.", hi: "अपक्षय = वहीं तोड़ना। अपरदन = उठाकर ले जाना।" },
    draw: "Slope profile showing creep, mudflow and rockfall zones",
  },
  {
    chapterId: "c11-phys-ch6",
    hook: {
      en: "Follow one raindrop from a glacier on the Himalaya to the Bay of Bengal. How many different landforms does it build on the way?",
      hi: "हिमालय के हिमनद से बंगाल की खाड़ी तक एक वर्षा-बूँद का पीछा करें। रास्ते में वह कितनी अलग भू-आकृतियाँ बनाती है?",
    },
    bigIdea: {
      en: "Each agent of erosion — running water, groundwater, glaciers, waves, wind — carves its own signature landforms by erosion and builds others by deposition; landforms evolve through youth, maturity and old age.",
      hi: "प्रत्येक अपरदन कारक, बहता जल, भूमिगत जल, हिमनद, तरंगें और पवन, अपरदन से अपने विशिष्ट स्थलरूप कटता है और निक्षेपण से अन्य बनाता है; स्थलरूप युवा, प्रौढ़ और वृद्ध अवस्थाओं से गुज़रते हैं।",
    },
    steps: [
      {
        title: { en: "Running water: the river's life", hi: "बहता जल: नदी का जीवन" },
        body: {
          en: "Youth: steep gradient, V-shaped valleys, gorges, waterfalls, potholes. Maturity: valley widens, meanders appear. Old age: wide floodplain, levees, oxbow lakes, and finally a delta or estuary. Slide the model along the river's course.",
          hi: "युवावस्था: तीव्र ढाल, V-आकार घाटी, गॉर्ज, जलप्रपात, जलगर्तिका। प्रौढ़ावस्था: घाटी चौड़ी, विसर्प। वृद्धावस्था: चौड़ा बाढ़ मैदान, प्राकृतिक तटबंध, गोखुर झील और अंत में डेल्टा या ज्वारनदमुख। मॉडल को नदी के साथ खिसकाएँ।",
        },
        model: "river-stages",
      },
      {
        title: { en: "Glacier, groundwater, wave and wind", hi: "हिमनद, भूमिगत जल, तरंग, पवन" },
        body: {
          en: "Glaciers: cirque, arête, horn, U-valley, hanging valley, fjord; deposition makes moraines, eskers, drumlins. Groundwater in limestone: sinkholes, caves, stalactites and stalagmites (karst). Waves: cliff, stack, beach, spit. Wind: mushroom rock, barchan dunes, loess.",
          hi: "हिमनद: सर्क, अरेट, हॉर्न, U-घाटी, लटकती घाटी, फियॉर्ड; निक्षेप से हिमोढ़, एस्कर, ड्रमलिन। चूना क्षेत्र में भूमिगत जल: घोलरंध्र, गुफा, स्टैलेक्टाइट-स्टैलेग्माइट (कार्स्ट)। तरंग: भृगु, स्टैक, पुलिन, स्पिट। पवन: छत्रक शिला, बरखान, लोएस।",
        },
        lab: "practical",
      },
    ],
    traps: [
      { wrong: "Stalactite and stalagmite are the same.", right: "Stalactites hang from the cave roof; stalagmites rise from the floor. They may join to form a pillar." },
      { wrong: "A river carves V-valleys all along its length.", right: "Only in the steep upper course; in the lower course it deposits and builds floodplains and deltas." },
    ],
    boardAnswer: {
      q: "Describe the erosional and depositional landforms made by glaciers.",
      marks: 5,
      points: ["Erosional: cirque, arête, horn, U-shaped valley, hanging valley, fjord", "Depositional: moraines (terminal, lateral, ground), eskers, drumlins, outwash plain", "Mechanism: plucking and abrasion; deposition on melting"],
    },
    mnemonic: { en: "Stalactite holds Tight to the ceiling; stalagmite might reach it from the ground.", hi: "स्टैलेक्टाइट छत से लटकता है (Tight), स्टैलेग्माइट ज़मीन से उठता है (Ground)।" },
    draw: "Long profile of a river with V-valley, meander belt and delta labelled",
  },
  {
    chapterId: "c11-phys-ch7",
    hook: {
      en: "Climbing Everest, a climber feels colder at every step. But a rocket passing 30 km up would feel warmer again. Why does the air reverse its mind?",
      hi: "एवरेस्ट चढ़ते हुए हर कदम पर ठंड बढ़ती है, पर 30 किमी ऊपर जाते रॉकेट को फिर गर्मी मिलेगी। हवा ऐसा उलटा व्यवहार क्यों करती है?",
    },
    bigIdea: {
      en: "The atmosphere is a thin blanket of gases held by gravity. Its layers are defined by how temperature changes with height: falls in the troposphere, rises in the stratosphere (ozone), falls in the mesosphere, rises again in the thermosphere.",
      hi: "वायुमंडल गुरुत्व से बँधी गैसों की पतली चादर है। इसकी परतें ऊँचाई के साथ तापमान के बदलाव से तय होती हैं: क्षोभमंडल में घटता, समतापमंडल में बढ़ता (ओज़ोन), मध्यमंडल में घटता, बाह्यमंडल की ओर फिर बढ़ता।",
    },
    steps: [
      {
        title: { en: "What the air is made of", hi: "हवा किससे बनी है" },
        body: {
          en: "Nitrogen 78%, oxygen 21%, argon 0.93%, carbon dioxide about 0.04%, plus variable water vapour (0–4%) and dust. Gases are mostly in the lowest 32 km; half the mass lies below about 5.6 km.",
          hi: "नाइट्रोजन 78%, ऑक्सीजन 21%, आर्गन 0.93%, कार्बन डाइऑक्साइड लगभग 0.04%, साथ में परिवर्तनशील जलवाष्प (0–4%) व धूल। अधिकांश गैसें निचले 32 किमी में हैं; आधा द्रव्यमान लगभग 5.6 किमी से नीचे है।",
        },
      },
      {
        title: { en: "The five layers", hi: "पाँच परतें" },
        body: {
          en: "Troposphere (13 km average; 18 km at equator, 8 km at poles) holds weather; temperature falls 6.5 °C per km. Stratosphere (to 50 km) has the ozone layer. Mesosphere (to 80 km) is the coldest. Thermosphere (80–400 km) includes the ionosphere which reflects radio waves. Exosphere merges into space.",
          hi: "क्षोभमंडल (औसत 13 किमी; विषुवत् पर 18, ध्रुवों पर 8) में मौसम होता है; तापमान 6.5°C प्रति किमी घटता है। समतापमंडल (50 किमी तक) में ओज़ोन परत है। मध्यमंडल (80 किमी तक) सबसे ठंडा है। बाह्यमंडल 80–400 किमी में आयनमंडल है जो रेडियो तरंगें परावर्तित करता है। बहिर्मंडल अंतरिक्ष में मिल जाता है।",
        },
        model: "atmosphere-layers",
      },
      {
        title: { en: "Why ozone matters", hi: "ओज़ोन क्यों ज़रूरी" },
        body: {
          en: "Ozone in the stratosphere absorbs harmful ultraviolet radiation, which is why the stratosphere warms with height. CFCs destroy ozone, hence the Montreal Protocol.",
          hi: "समतापमंडल की ओज़ोन हानिकारक पराबैंगनी विकिरण सोखती है, इसी से समतापमंडल ऊँचाई के साथ गर्म होता है। CFC ओज़ोन नष्ट करते हैं, इसीलिए मॉन्ट्रियल प्रोटोकॉल।",
        },
      },
    ],
    traps: [
      { wrong: "The troposphere is thicker at the poles because it is colder.", right: "It is thicker at the equator (about 18 km) because strong convection lifts the air; poles about 8 km." },
      { wrong: "Weather occurs in all layers.", right: "Almost all clouds, rain and storms are in the troposphere." },
    ],
    boardAnswer: {
      q: "Describe the layers of the atmosphere on the basis of temperature.",
      marks: 5,
      points: ["Troposphere: 13 km avg, temperature falls 6.5 °C/km, weather", "Stratosphere: ozone, temperature rises", "Mesosphere: coldest, to 80 km", "Thermosphere: ionosphere, radio waves", "Exosphere: outermost"],
    },
    mnemonic: { en: "Layers up: Trouble Starts Making The Eruption — Tropo, Strato, Meso, Thermo, Exo.", hi: "ऊपर क्रम: क्षोभ – समताप – मध्य – ताप – बहि (तापमान: ↓ ↑ ↓ ↑)।" },
    draw: "Temperature vs. altitude zig-zag curve with the 5 layers and 3 'pauses' labelled",
  },
  {
    chapterId: "c11-phys-ch8",
    hook: {
      en: "Of 100 units of sunlight reaching Earth, only 51 warm the ground. Where do the other 49 go?",
      hi: "पृथ्वी तक आने वाली सूर्य-किरणों की 100 इकाइयों में से केवल 51 धरातल को गरम करती हैं। बाकी 49 कहाँ जाती हैं?",
    },
    bigIdea: {
      en: "Earth neither heats up nor cools down over the year because incoming solar radiation equals outgoing terrestrial radiation (heat budget). Temperature on the ground then depends on latitude, land–sea, altitude, ocean currents and cloud cover.",
      hi: "पृथ्वी वर्ष भर न गरम होती है न ठंडी, क्योंकि आने वाला सौर विकिरण और जाने वाला पार्थिव विकिरण बराबर हैं (ऊष्मा बजट)। धरातल का तापमान अक्षांश, स्थल-जल, ऊँचाई, महासागरीय धाराओं और बादलों पर निर्भर है।",
    },
    steps: [
      {
        title: { en: "Insolation and its variation", hi: "सूर्यातप और उसके बदलाव" },
        body: {
          en: "Insolation varies with the angle of the rays, day length, sun-ray transparency of the atmosphere, and Earth's tilt (23.5°) which creates seasons. Direct overhead rays heat a small area strongly; slant rays spread the same energy over a larger area.",
          hi: "सूर्यातप किरणों के कोण, दिन की लंबाई, वायुमंडल की पारदर्शिता और पृथ्वी के झुकाव (23.5°) से बदलता है, जो ऋतुएँ बनाता है। सीधी किरणें छोटे क्षेत्र को तेज़ गरम करती हैं; तिरछी वही ऊर्जा बड़े क्षेत्र में फैलाती हैं।",
        },
        lab: "heat_budget",
      },
      {
        title: { en: "The 100-unit heat budget", hi: "100 इकाई ऊष्मा बजट" },
        body: {
          en: "Albedo: 35 units are reflected back (27 cloud tops, 2 snow/ice, 6 scattering). 14 are absorbed by the atmosphere and 51 by the surface. Earth sends back 51: 17 straight to space, 34 absorbed by the atmosphere. The atmosphere radiates 48 (14 + 34). Check: 35 + 17 + 48 = 100.",
          hi: "एल्बिडो: 35 इकाई लौट जाती हैं (27 बादल, 2 हिम, 6 प्रकीर्णन)। 14 वायुमंडल और 51 धरातल सोखता है। पृथ्वी 51 लौटाती है: 17 सीधे अंतरिक्ष, 34 वायुमंडल सोखता है। वायुमंडल 48 (14 + 34) विकिरित करता है। जाँच: 35 + 17 + 48 = 100।",
        },
        lab: "heat_budget",
      },
      {
        title: { en: "Temperature control factors", hi: "तापमान नियंत्रक कारक" },
        body: {
          en: "Latitude, altitude (6.5 °C per km), distance from sea, ocean currents, prevailing winds, cloud cover and relief. Isotherms join equal-temperature places; they bend poleward over warm currents and equatorward over cold ones.",
          hi: "अक्षांश, ऊँचाई (6.5°C प्रति किमी), समुद्र से दूरी, महासागरीय धाराएँ, प्रचलित पवनें, बादल और उच्चावच। समताप रेखाएँ समान तापमान वाले स्थान जोड़ती हैं; गर्म धारा पर ध्रुव की ओर और ठंडी धारा पर विषुवत् की ओर मुड़ती हैं।",
        },
      },
    ],
    traps: [
      { wrong: "The Sun heats the air directly.", right: "Air is mostly heated from below: the ground absorbs shortwave sunlight and re-radiates longwave heat that the air absorbs." },
      { wrong: "Albedo is the heat absorbed.", right: "Albedo is the fraction REFLECTED back to space (about 35% for Earth)." },
    ],
    boardAnswer: {
      q: "Explain the heat budget of the Earth.",
      marks: 5,
      points: ["100 units insolation", "35 units reflected: 27 cloud, 2 snow/ice, 6 scatter", "14 absorbed by atmosphere, 51 by surface", "Earth radiates 51: 17 to space, 34 to atmosphere", "Atmosphere radiates 48 to space; balance: 35 + 17 + 48 = 100"],
    },
    mnemonic: { en: "35 – 14 – 51 in; 17 – 48 out (35 + 17 + 48 = 100).", hi: "35 – 14 – 51 आए; 17 – 48 गए (35 + 17 + 48 = 100)।" },
    draw: "Flow diagram of 100 units with arrows labelled 27, 2, 6, 14, 51, 17, 34, 48",
  },
  {
    chapterId: "c11-phys-ch9",
    hook: {
      en: "Sailors once got stuck for weeks near the equator in a 'doldrum' yet crossed the Atlantic fast along 15°N. Where does the wind get its rules from?",
      hi: "नाविक विषुवत् रेखा के पास 'डोलड्रम' में हफ़्तों फँस जाते थे पर 15°उ. के साथ-साथ अटलांटिक तेज़ी से पार करते थे। हवा के नियम कहाँ से आते हैं?",
    },
    bigIdea: {
      en: "Uneven heating makes pressure belts, air flows from high to low pressure, and Earth's rotation (Coriolis force) bends it: right in the northern hemisphere, left in the southern. This builds a global three-cell wind system.",
      hi: "असमान तापन से दाब पेटियाँ बनती हैं, वायु उच्च से निम्न दाब की ओर चलती है और पृथ्वी का घूर्णन (कोरिओलिस बल) उसे उत्तरी गोलार्ध में दाईं ओर और दक्षिणी में बाईं ओर मोड़ता है। इससे वैश्विक तीन-कोशिका पवन तंत्र बनता है।",
    },
    steps: [
      {
        title: { en: "Pressure belts", hi: "दाब पेटियाँ" },
        body: {
          en: "Equatorial low (ITCZ, doldrums), subtropical highs near 30° (horse latitudes), subpolar lows near 60°, polar highs. The belts shift north and south with the overhead Sun.",
          hi: "विषुवतीय निम्न (ITCZ, डोलड्रम), उपोष्ण उच्च लगभग 30° पर (अश्व अक्षांश), उप-ध्रुवीय निम्न लगभग 60° पर, ध्रुवीय उच्च। ये पेटियाँ सूर्य की स्थिति के साथ उत्तर-दक्षिण खिसकती हैं।",
        },
        model: "three-cell",
      },
      {
        title: { en: "Planetary winds and Coriolis", hi: "भूमंडलीय पवनें और कोरिओलिस" },
        body: {
          en: "Trade winds (30° → equator, easterlies), westerlies (30° → 60°), polar easterlies. Coriolis force is zero at the equator and maximum at the poles, and acts perpendicular to motion. Ferrel's law states the deflection rule.",
          hi: "व्यापारिक पवनें (30° से विषुवत्, पूर्वी), पछुआ पवनें (30° से 60°), ध्रुवीय पूर्वी। कोरिओलिस बल विषुवत् पर शून्य और ध्रुवों पर अधिकतम है तथा गति के लंबवत लगता है। फेरेल का नियम विक्षेप का नियम बताता है।",
        },
        model: "three-cell",
        lab: "heat_budget",
      },
      {
        title: { en: "Weather systems", hi: "मौसम तंत्र" },
        body: {
          en: "Air masses meet at fronts. Tropical cyclones form over warm seas (above about 27 °C) with a calm eye; temperate cyclones form along polar fronts. Jet streams are fast upper-air westerlies that steer weather.",
          hi: "वायुराशियाँ वाताग्रों पर मिलती हैं। उष्ण कटिबंधीय चक्रवात गर्म समुद्र (लगभग 27°C से अधिक) पर शांत नेत्र सहित बनते हैं; शीतोष्ण चक्रवात ध्रुवीय वाताग्र पर। जेट धाराएँ ऊपरी वायु की तेज़ पछुआ धाराएँ हैं जो मौसम को दिशा देती हैं।",
        },
      },
    ],
    traps: [
      { wrong: "Wind blows from high to low pressure in a straight line.", right: "Coriolis force bends it; with friction it spirals into lows and out of highs." },
      { wrong: "Coriolis force acts strongest at the equator.", right: "It is zero at the equator and increases with latitude to a maximum at the poles." },
    ],
    boardAnswer: {
      q: "Describe the general circulation of the atmosphere.",
      marks: 5,
      points: ["Pressure belts and their latitudes", "Three cells: Hadley, Ferrel, Polar", "Trades, westerlies, polar easterlies", "Role of Coriolis force and Ferrel's law", "Seasonal shift of belts and ITCZ"],
    },
    mnemonic: { en: "30° – Trade winds go home to the equator; westerlies wander to the poles.", hi: "30° से: व्यापारिक पवनें विषुवत् की ओर, पछुआ ध्रुव की ओर।" },
    draw: "Three-cell diagram on a vertical slice of the globe with arrows and belts",
  },
  {
    chapterId: "c11-phys-ch10",
    hook: {
      en: "Your mirror fogs when you breathe on it but not in a hot room. What decides whether invisible vapour turns into visible water?",
      hi: "साँस छोड़ने पर दर्पण धुँधला होता है पर गर्म कमरे में नहीं। अदृश्य वाष्प कब दिखने वाला जल बनती है?",
    },
    bigIdea: {
      en: "Air can hold only a limited amount of vapour, and more when warm. Cool the air to its dew point (relative humidity 100%) and vapour condenses into dew, fog or clouds; further growth gives precipitation.",
      hi: "हवा सीमित वाष्प रख सकती है, गर्म होने पर अधिक। हवा को ओसांक तक ठंडा करें (सापेक्ष आर्द्रता 100%) तो वाष्प ओस, कोहरा या बादल बनती है; और बढ़ने पर वर्षण होता है।",
    },
    steps: [
      {
        title: { en: "Humidity and dew point", hi: "आर्द्रता और ओसांक" },
        body: {
          en: "Relative humidity = actual vapour ÷ vapour capacity at that temperature × 100. Cooling raises relative humidity; the temperature at which it reaches 100% is the dew point. Change the temperature and humidity in the model.",
          hi: "सापेक्ष आर्द्रता = वास्तविक वाष्प ÷ उस तापमान पर क्षमता × 100। ठंडा करने से सापेक्ष आर्द्रता बढ़ती है; जिस तापमान पर यह 100% होती है वही ओसांक है। मॉडल में तापमान और आर्द्रता बदलें।",
        },
        model: "dew-point",
      },
      {
        title: { en: "Forms of condensation and clouds", hi: "संघनन के रूप और बादल" },
        body: {
          en: "Dew and frost form on cold surfaces; fog and mist near the ground. Clouds: cirrus (high, wispy), cumulus (puffy, fair weather), stratus (layered), nimbus (rain-bearing).",
          hi: "ओस और पाला ठंडी सतहों पर; कोहरा व धुंध भूमि के पास। बादल: पक्षाभ (ऊँचे, रेशेदार), कपासी (गुच्छेदार, साफ़ मौसम), स्तरी (परतदार), वर्षा (जलवर्षक)।",
        },
      },
      {
        title: { en: "Three types of rainfall", hi: "वर्षा के तीन प्रकार" },
        body: {
          en: "Convectional: heated ground, rising air, afternoon equatorial showers. Orographic: air forced up a mountain; windward side wet, leeward side a rain-shadow. Cyclonic/frontal: warm air rises over cold at fronts.",
          hi: "संवहनी: गरम धरातल, ऊपर उठती हवा, विषुवत् पर दोपहर की बौछार। पर्वतीय: पर्वत पर चढ़ने को बाध्य हवा; पवनाभिमुख ढाल पर वर्षा, पवनविमुख पर वृष्टि-छाया। चक्रवाती/वाताग्री: गर्म हवा वाताग्र पर ठंडी के ऊपर चढ़ती है।",
        },
        lab: "map",
      },
    ],
    traps: [
      { wrong: "Cold air has more moisture because of fog.", right: "Warm air can hold much more vapour; fog forms when air is cooled to its dew point." },
      { wrong: "Relative humidity 100% means rain is falling.", right: "It means the air is saturated; rain needs droplets to grow large enough to fall." },
    ],
    boardAnswer: {
      q: "Explain the types of rainfall with suitable examples.",
      marks: 5,
      points: ["Convectional: equatorial region", "Orographic: Western Ghats windward, rain-shadow Deccan", "Cyclonic/frontal: temperate regions and tropical cyclones", "Mechanism of lifting in each", "Distribution on world map"],
    },
    mnemonic: { en: "Lift makes rain: Heat lifts (convectional), Hill lifts (orographic), Front lifts (cyclonic).", hi: "ऊपर उठना = वर्षा: गर्मी (संवहनी), पहाड़ (पर्वतीय), वाताग्र (चक्रवाती)।" },
    draw: "Cross-section of a mountain with windward rain and leeward rain-shadow",
  },
  {
    chapterId: "c11-phys-ch11",
    hook: {
      en: "Why is Cherrapunji drenched and Jaisalmer dry only 3,000 km apart? Climate is not luck; it is a recipe.",
      hi: "चेरापूँजी भीगा और जैसलमेर सूखा, दूरी बस 3,000 किमी। जलवायु संयोग नहीं, एक नुस्खा है।",
    },
    bigIdea: {
      en: "Köppen classified world climates from monthly temperature and rainfall (using natural vegetation as a check): A tropical, B dry, C warm temperate, D cold snow-forest, E polar, H highland. Climate is not fixed; it has always changed, and humans are now speeding that change.",
      hi: "कोपेन ने मासिक तापमान और वर्षा से (प्राकृतिक वनस्पति को कसौटी बनाकर) विश्व जलवायु बाँटी: A उष्ण, B शुष्क, C गर्म शीतोष्ण, D शीत हिम-वन, E ध्रुवीय, H उच्च भूमि। जलवायु स्थिर नहीं; सदा बदली है और अब मानव उसे तेज़ कर रहा है।",
    },
    steps: [
      {
        title: { en: "Reading Köppen codes", hi: "कोपेन कोड पढ़ना" },
        body: {
          en: "First letter = main group; second = rainfall pattern (f = wet all year, w = dry winter, s = dry summer, m = monsoon); third = temperature (h hot, a hot summer, b warm summer). So Aw = tropical savanna; Am = tropical monsoon; BWh = hot desert; Cwg = monsoon with dry winter (the Ganga plain).",
          hi: "पहला अक्षर = मुख्य समूह; दूसरा = वर्षा का स्वरूप (f पूरे वर्ष, w शुष्क शीत, s शुष्क ग्रीष्म, m मानसूनी); तीसरा = तापमान (h गर्म, a गर्म ग्रीष्म, b उष्ण ग्रीष्म)। अतः Aw = उष्ण कटिबंधीय सवाना; Am = मानसूनी; BWh = उष्ण मरुस्थल।",
        },
        lab: "map",
      },
      {
        title: { en: "Why climates change", hi: "जलवायु क्यों बदलती है" },
        body: {
          en: "Natural: astronomical (Milankovitch cycles of eccentricity, tilt and precession), sunspot activity, volcanic eruptions. Human: burning fossil fuels and deforestation raise greenhouse gases; global warming brings sea-level rise, melting ice and extreme events.",
          hi: "प्राकृतिक: खगोलीय (मिलानकोविच चक्र: कक्षा की विकेंद्रता, झुकाव, पुरस्सरण), सौर कलंक, ज्वालामुखी। मानवीय: जीवाश्म ईंधन व वन-कटाई से ग्रीनहाउस गैसें बढ़ती हैं; ग्लोबल वार्मिंग से समुद्र-स्तर वृद्धि, पिघलता हिम और चरम घटनाएँ।",
        },
      },
    ],
    traps: [
      { wrong: "Weather and climate are the same.", right: "Weather is the state of the atmosphere now; climate is the average over about 30 years or more." },
      { wrong: "Global warming means every place gets hotter every year.", right: "It is a long-term average trend; regional and yearly variability continues." },
    ],
    boardAnswer: {
      q: "Describe the main features of tropical wet and dry (Aw) climate.",
      marks: 3,
      points: ["Location: 10°–25° latitude on both sides of equator", "Hot throughout; wet summer, dry winter", "Savanna grassland vegetation"],
    },
    mnemonic: { en: "A-B-C-D-E-H: All Brazil Cities Don't Enjoy Heat — Tropical, Dry, Mild, Cold, Polar, Highland.", hi: "A-B-C-D-E-H = उष्ण, शुष्क, शीतोष्ण, शीत, ध्रुवीय, उच्च भूमि।" },
    draw: "World outline with A, B, C, D, E, H belts shaded",
  },
  {
    chapterId: "c11-phys-ch12",
    hook: {
      en: "Most of the Earth's 'mountains' are underwater. The deepest point is about 11 km down, deeper than Everest is tall. What does the ocean floor look like?",
      hi: "पृथ्वी के अधिकांश 'पर्वत' जल के भीतर हैं। गहरा बिंदु लगभग 11 किमी नीचे है, एवरेस्ट की ऊँचाई से ज़्यादा। सागर-तल कैसा दिखता है?",
    },
    bigIdea: {
      en: "The ocean floor has its own relief: shelf, slope, deep-sea plain and trenches, plus ridges and seamounts. Ocean water varies in temperature and salinity with latitude and depth, and this controls currents and marine life.",
      hi: "सागर-तल का अपना उच्चावच है: महाद्वीपीय मग्नतट, ढाल, गहरा सागरीय मैदान और गर्त, साथ में कटक व समुद्री टीले। जल का तापमान और लवणता अक्षांश व गहराई से बदलती है, जो धाराओं और समुद्री जीवन को नियंत्रित करती है।",
    },
    steps: [
      {
        title: { en: "Ocean floor profile", hi: "सागर-तल की परिच्छेदिका" },
        body: {
          en: "Continental shelf: gently sloping, shallow (to about 100–200 m), richest fishing grounds and oil. Continental slope: steep descent. Deep-sea plain: flat, 3,000–6,000 m. Trenches: deepest, along plate boundaries (Mariana). Mid-ocean ridges: submarine mountain chains.",
          hi: "महाद्वीपीय मग्नतट: हल्का ढाल, उथला (लगभग 100–200 मी), सर्वोत्तम मत्स्य क्षेत्र और तेल। महाद्वीपीय ढाल: तीव्र उतार। गहरा सागरीय मैदान: समतल, 3,000–6,000 मी। गर्त: सबसे गहरे, प्लेट सीमाओं पर (मारियाना)। मध्य-महासागरीय कटक: समुद्री पर्वत शृंखलाएँ।",
        },
        lab: "globe",
      },
      {
        title: { en: "Temperature and salinity", hi: "तापमान और लवणता" },
        body: {
          en: "Surface temperature is highest near the equator and falls poleward; below the thermocline it drops sharply. Average salinity is 35 parts per thousand. Salinity is higher where evaporation exceeds rain and river inflow (subtropics) and lower near river mouths and poles.",
          hi: "सतही तापमान विषुवत् के पास अधिकतम और ध्रुवों की ओर घटता है; तापमान-ह्रास स्तर के नीचे तेज़ी से गिरता है। औसत लवणता 35 प्रति हज़ार है। जहाँ वाष्पीकरण वर्षा-नदी जल से अधिक है (उपोष्ण) वहाँ लवणता अधिक और नदी-मुख व ध्रुवों पर कम।",
        },
      },
    ],
    traps: [
      { wrong: "Salinity is highest at the equator because it is hottest.", right: "Equatorial rain and cloud dilute it; salinity peaks around 20°–30° where evaporation exceeds rainfall." },
      { wrong: "The continental shelf is deep ocean.", right: "It is the shallow extension of the continent, and the most productive zone for fish." },
    ],
    boardAnswer: {
      q: "Describe the major relief features of the ocean floor.",
      marks: 5,
      points: ["Continental shelf", "Continental slope", "Deep sea plain (abyssal)", "Oceanic deeps/trenches", "Mid-oceanic ridges, seamounts, guyots, atolls"],
    },
    mnemonic: { en: "Shelf – Slope – Plain – Trench: step down the staircase.", hi: "मग्नतट – ढाल – मैदान – गर्त: सीढ़ी से उतरते जाइए।" },
    draw: "Ocean cross-section from coast to trench with depths marked",
  },
  {
    chapterId: "c11-phys-ch13",
    hook: {
      en: "At Bay of Fundy the sea rises about 15 metres twice a day, but on the Mediterranean you barely notice. Who is pulling the water?",
      hi: "फंडी की खाड़ी में समुद्र दिन में दो बार लगभग 15 मीटर चढ़ता है, पर भूमध्य सागर में बमुश्किल। जल को कौन खींच रहा है?",
    },
    bigIdea: {
      en: "Ocean water moves in three ways: waves (energy moving), tides (the Moon and Sun's pull) and currents (steady flows driven by wind, temperature, salinity and Earth's rotation).",
      hi: "सागरीय जल तीन तरह से चलता है: तरंगें (ऊर्जा का संचरण), ज्वार-भाटा (चंद्र-सूर्य का आकर्षण) और धाराएँ (पवन, तापमान, लवणता व पृथ्वी के घूर्णन से स्थायी प्रवाह)।",
    },
    steps: [
      {
        title: { en: "Tides: Sun–Earth–Moon geometry", hi: "ज्वार: सूर्य–पृथ्वी–चंद्र ज्यामिति" },
        body: {
          en: "Moon's gravity (stronger because it is closer) pulls water towards it; Earth's motion makes a second bulge on the far side, so there are two highs a day. Spring tides at new and full moon (Sun, Earth, Moon in a line) are the highest; neap tides at first and last quarter (right angle) are lowest.",
          hi: "चंद्रमा का गुरुत्व (निकट होने से अधिक) जल को खींचता है; पृथ्वी की गति दूसरी ओर भी उभार बनाती है, इसीलिए दिन में दो उच्च ज्वार। अमावस्या और पूर्णिमा पर (सूर्य, पृथ्वी, चंद्र एक रेखा में) वृहत् ज्वार सबसे ऊँचे; अष्टमी पर (समकोण) लघु ज्वार सबसे कम।",
        },
        model: "tides",
      },
      {
        title: { en: "Ocean currents", hi: "महासागरीय धाराएँ" },
        body: {
          en: "Warm currents flow from low to high latitudes (Gulf Stream, Kuroshio); cold currents flow from high to low latitudes or along west coasts of continents (Labrador, Peru/Humboldt, Benguela, Canary). Currents form gyres: clockwise in the northern hemisphere and anticlockwise in the southern. In the Indian Ocean the monsoon reverses the flow.",
          hi: "गर्म धाराएँ निम्न से उच्च अक्षांश की ओर (गल्फ स्ट्रीम, क्यूरोशियो); ठंडी धाराएँ उच्च से निम्न अक्षांश या महाद्वीपों के पश्चिमी तटों पर (लैब्राडोर, पेरू/हम्बोल्ट, बेंगुएला, कैनरी)। धाराएँ चक्र बनाती हैं: उत्तरी गोलार्ध में दक्षिणावर्त, दक्षिणी में वामावर्त। हिंद महासागर में मानसून प्रवाह उलट देता है।",
        },
        lab: "globe",
      },
      {
        title: { en: "Why tides and currents matter", hi: "ज्वार और धाराएँ क्यों महत्त्वपूर्ण" },
        body: {
          en: "Tides help navigation and ports and run tidal power; currents shape climate (warm Gulf Stream keeps Europe mild) and fisheries (cold and warm meeting at Grand Banks). El Niño is a periodic warming off Peru that disturbs monsoon rain.",
          hi: "ज्वार पोतायन, बंदरगाह और ज्वारीय ऊर्जा में सहायक हैं; धाराएँ जलवायु (गर्म गल्फ स्ट्रीम यूरोप को सौम्य रखती है) और मत्स्य क्षेत्र बनाती हैं (ग्रैंड बैंक्स पर गर्म-ठंडी का मिलन)। अल नीनो पेरू के तट पर आवर्ती तापन है जो मानसून को बिगाड़ता है।",
        },
      },
    ],
    traps: [
      { wrong: "The Sun causes tides more than the Moon.", right: "The Sun's mass is larger but the Moon is much closer, so the Moon's tide-raising effect is about twice the Sun's." },
      { wrong: "There is one high tide a day.", right: "Normally two high and two low tides, about 12 h 26 min apart." },
    ],
    boardAnswer: {
      q: "Differentiate between spring tides and neap tides.",
      marks: 3,
      points: ["Spring: new/full moon, Sun–Earth–Moon in a line, highest high tide and lowest low tide", "Neap: first/last quarter, Sun and Moon at right angles, small tidal range", "Each occurs twice a month"],
    },
    mnemonic: { en: "Spring = Straight line (Sun–Earth–Moon). Neap = Narrow range, right angle.", hi: "वृहत् = सीधी रेखा (अमावस्या/पूर्णिमा)। लघु = समकोण (अष्टमी)।" },
    draw: "Two small Sun–Earth–Moon diagrams: spring (aligned) and neap (right angle)",
  },
  {
    chapterId: "c11-phys-ch14",
    hook: {
      en: "A single hectare of Western Ghats forest can hold more tree species than all of Europe. Why is life so uneven on Earth, and what are we losing?",
      hi: "पश्चिमी घाट के एक हेक्टेयर वन में पूरे यूरोप से अधिक वृक्ष प्रजातियाँ हो सकती हैं। पृथ्वी पर जीवन इतना असमान क्यों है और हम क्या खो रहे हैं?",
    },
    bigIdea: {
      en: "Biodiversity is the variety of life at three levels: genes, species and ecosystems. It is richest in the tropics; it is threatened by habitat loss, poaching, invasives and climate change; and it is protected in situ (parks, sanctuaries, biosphere reserves) and ex situ (zoos, seed banks).",
      hi: "जैव विविधता जीवन की विविधता है, तीन स्तरों पर: जीन, प्रजाति और पारितंत्र। यह उष्ण कटिबंध में सर्वाधिक है; आवास-हानि, अवैध शिकार, बाहरी प्रजातियों और जलवायु परिवर्तन से संकट में है; और स्वस्थाने (उद्यान, अभयारण्य, जैवमंडल आरक्षित क्षेत्र) तथा बाह्य स्थाने (चिड़ियाघर, बीज बैंक) संरक्षित है।",
    },
    steps: [
      {
        title: { en: "Three levels", hi: "तीन स्तर" },
        body: {
          en: "Genetic diversity: variation within a species (thousands of rice varieties). Species diversity: number of species. Ecosystem diversity: variety of habitats such as forests, wetlands and coral reefs.",
          hi: "आनुवंशिक विविधता: एक प्रजाति में भिन्नता (चावल की हज़ारों किस्में)। प्रजाति विविधता: प्रजातियों की संख्या। पारितंत्र विविधता: वन, आर्द्रभूमि, प्रवाल भित्ति जैसे आवासों की विविधता।",
        },
      },
      {
        title: { en: "Hotspots and threats", hi: "हॉटस्पॉट और खतरे" },
        body: {
          en: "Norman Myers' hotspots: regions with at least 1,500 endemic vascular plant species that have lost 70% or more of original habitat. India shares four: the Himalaya, Indo-Burma, Western Ghats–Sri Lanka and Sundaland (Nicobar Islands). Threats: habitat destruction, poaching, introduced species, pollution, climate change.",
          hi: "नॉर्मन मायर्स के हॉटस्पॉट: कम से कम 1,500 स्थानिक संवहनी पादप प्रजातियाँ और मूल आवास का 70% या अधिक नष्ट। भारत में चार: हिमालय, इंडो-बर्मा, पश्चिमी घाट-श्रीलंका और सुंडालैंड (निकोबार)। खतरे: आवास-नाश, अवैध शिकार, बाहरी प्रजातियाँ, प्रदूषण, जलवायु परिवर्तन।",
        },
        lab: "map",
      },
      {
        title: { en: "Conservation", hi: "संरक्षण" },
        body: {
          en: "In situ: national parks, wildlife sanctuaries, biosphere reserves. Ex situ: zoos, botanical gardens, gene and seed banks. International: Convention on Biological Diversity (Rio, 1992), CITES, Ramsar (wetlands). IUCN's Red List classes species from Least Concern to Extinct.",
          hi: "स्वस्थाने: राष्ट्रीय उद्यान, वन्यजीव अभयारण्य, जैवमंडल आरक्षित क्षेत्र। बाह्य स्थाने: चिड़ियाघर, वनस्पति उद्यान, जीन व बीज बैंक। अंतर्राष्ट्रीय: जैव विविधता अभिसमय (रियो, 1992), CITES, रामसर (आर्द्रभूमि)। IUCN की लाल सूची प्रजातियों को न्यूनतम चिंता से विलुप्त तक बाँटती है।",
        },
      },
    ],
    traps: [
      { wrong: "Biodiversity just means the number of species.", right: "It spans genes, species and ecosystems." },
      { wrong: "A national park and a biosphere reserve are the same.", right: "Biosphere reserves are larger, with core, buffer and transition zones and allow regulated human activity; national parks give strict protection to a smaller area." },
    ],
    boardAnswer: {
      q: "What are biodiversity hotspots? Name those found in India.",
      marks: 3,
      points: ["Region with ≥1,500 endemic vascular plants and ≥70% habitat lost", "Himalaya, Indo-Burma, Western Ghats & Sri Lanka, Sundaland (Nicobar)", "Need for priority conservation"],
    },
    mnemonic: { en: "Hotspot = Hot for Hurt: lots of Homegrown species, lots of Habitat Hurt.", hi: "हॉटस्पॉट = बहुत स्थानिक प्रजातियाँ + 70% आवास नष्ट।" },
    draw: "Pyramid: genes → species → ecosystems; then India map with 4 hotspots",
  },
];
