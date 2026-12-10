import type { LessonCapsule } from "../lessons";

/** Class XI — India: Physical Environment (registry ids c11-ind-ch1 … ch6). */
export const XI_INDIA: LessonCapsule[] = [
  {
    chapterId: "c11-ind-ch1",
    hook: {
      en: "When it is 6 a.m. in Arunachal Pradesh, it is still dark in Gujarat — yet every train timetable in India uses one clock. Whose clock is it, and why?",
      hi: "जब अरुणाचल में सुबह 6 बजे सूरज निकल चुका होता है, गुजरात में अभी अँधेरा होता है — फिर भी पूरे भारत में एक ही घड़ी चलती है। किसकी, और क्यों?",
    },
    bigIdea: {
      en: "India's location (tropical, central in the Indian Ocean, between East and West) and its size explain its climate, trade history and time zone. Know the numbers: 8°4′N–37°6′N, 68°7′E–97°25′E, Tropic of Cancer at 23°30′N, standard meridian 82°30′E.",
      hi: "भारत की स्थिति (उष्णकटिबंधीय, हिंद महासागर के केंद्र में, पूर्व-पश्चिम के बीच) और आकार उसके जलवायु, व्यापार इतिहास और समय क्षेत्र को समझाते हैं। संख्याएँ याद रखें: 8°4′उ–37°6′उ, 68°7′पू–97°25′पू, कर्क रेखा 23°30′उ, मानक याम्योत्तर 82°30′पू।",
    },
    steps: [
      {
        title: { en: "Latitudinal and longitudinal extent", hi: "अक्षांशीय और देशांतरीय विस्तार" },
        body: {
          en: "Mainland extends from 8°4′N (Kanyakumari) to 37°6′N and from 68°7′E to 97°25′E. The Tropic of Cancer divides India into almost equal tropical (south) and subtropical (north) halves. Southernmost point of the country is Indira Point (6°45′N) in Great Nicobar. N–S extent ≈ 3,214 km; E–W ≈ 2,933 km.",
          hi: "मुख्य भूमि 8°4′उ (कन्याकुमारी) से 37°6′उ और 68°7′पू से 97°25′पू तक फैली है। कर्क रेखा भारत को लगभग बराबर उष्णकटिबंधीय (दक्षिण) और उपोष्ण (उत्तर) भागों में बाँटती है। देश का दक्षिणतम बिंदु इंदिरा पॉइंट (6°45′उ), ग्रेट निकोबार। उ–द ≈ 3,214 किमी; पू–प ≈ 2,933 किमी।",
        },
        lab: "map",
      },
      {
        title: { en: "Standard time", hi: "मानक समय" },
        body: {
          en: "Longitude changes 1° every 4 minutes. 82°30′E (near Mirzapur) is India's standard meridian, 5 h 30 min ahead of GMT. Extent of ~30° longitude gives a ~2-hour local-time gap between Gujarat and Arunachal. Time difference = longitude difference × 4 min.",
          hi: "देशांतर के प्रति 1° पर 4 मिनट का अंतर। 82°30′पू (मिर्ज़ापुर के निकट) भारत का मानक याम्योत्तर है, GMT से 5 घं 30 मि आगे। लगभग 30° देशांतर विस्तार से गुजरात व अरुणाचल में ~2 घंटे का स्थानीय समय-अंतर। समयांतर = देशांतर-अंतर × 4 मिनट।",
        },
        lab: "practical",
      },
      {
        title: { en: "Neighbours, sea routes and the Suez advantage", hi: "पड़ोसी, समुद्री मार्ग और स्वेज़ लाभ" },
        body: {
          en: "Seven land neighbours: Pakistan, Afghanistan, China, Nepal, Bhutan, Bangladesh, Myanmar; Sri Lanka and the Maldives are island neighbours (Palk Strait separates Sri Lanka). Central position on Indian Ocean routes and the Suez Canal (1869) cut India–Europe distance by about 7,000 km. India is the 7th largest country (3.28 million km², ~2.4% of world area).",
          hi: "सात स्थलीय पड़ोसी: पाकिस्तान, अफ़ग़ानिस्तान, चीन, नेपाल, भूटान, बांग्लादेश, म्यांमार; श्रीलंका व मालदीव द्वीपीय पड़ोसी (पाक जलडमरूमध्य श्रीलंका से अलग करता है)। हिंद महासागर मार्गों में केंद्रीय स्थिति और स्वेज़ नहर (1869) से भारत–यूरोप दूरी लगभग 7,000 किमी घटी। भारत विश्व का सातवाँ बड़ा देश (32.8 लाख किमी², ~2.4%)।",
        },
        lab: "globe",
      },
    ],
    traps: [
      { wrong: "The Tropic of Cancer passes through the northern edge of India.", right: "It passes through the middle, through 8 states (Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram)." },
      { wrong: "Kanyakumari is the southernmost point of India.", right: "Kanyakumari is the southern tip of the MAINLAND; Indira Point (Great Nicobar) is the southernmost point of the country." },
    ],
    boardAnswer: {
      q: "Explain the significance of India's location.",
      marks: 5,
      points: ["Tropical and subtropical halves divided by the Tropic of Cancer", "Central position on Indian Ocean trade routes", "Suez Canal shortens route to Europe by ~7,000 km", "Standard meridian 82°30′E gives uniform time", "Monsoon climate and cultural contacts with East and West"],
    },
    mnemonic: { en: "4 minutes per degree: 30° × 4 = 120 minutes = 2 hours.", hi: "प्रति डिग्री 4 मिनट: 30° × 4 = 120 मिनट = 2 घंटे।" },
    draw: "Outline map of India with Tropic of Cancer, 82°30′E, Indira Point and the 7 neighbours labelled",
  },
  {
    chapterId: "c11-ind-ch2",
    hook: {
      en: "The Himalaya is young and folded, the Deccan is among the oldest rock on Earth, and between them lies a plain made of river mud. Three ages, one country.",
      hi: "हिमालय युवा और वलित है, दक्कन पृथ्वी की सबसे प्राचीन चट्टानों में है और बीच में नदियों की मिट्टी का मैदान। तीन उम्र, एक देश।",
    },
    bigIdea: {
      en: "India's relief follows its geological history: the ancient Peninsular block (Archaean), the young fold mountains (Tertiary Himalaya) and the Quaternary alluvial plain. These give six physiographic divisions.",
      hi: "भारत का उच्चावच उसके भूवैज्ञानिक इतिहास से बना है: प्राचीन प्रायद्वीपीय खंड (आर्कियन), नवीन वलित पर्वत (टर्शियरी हिमालय) और क्वाटरनरी जलोढ़ मैदान। इनसे छह भौतिक विभाग बनते हैं।",
    },
    steps: [
      {
        title: { en: "Three geological regions", hi: "तीन भूवैज्ञानिक प्रदेश" },
        model: "india-collision",
        body: {
          en: "Peninsular block: Archaean gneiss and granite, stable, rich in minerals. Himalaya and the Northeastern hills: Tertiary fold mountains still rising (earthquake-prone). Indo-Gangetic plain: Quaternary alluvium deposited by Indus, Ganga and Brahmaputra.",
          hi: "प्रायद्वीपीय खंड: आर्कियन नाइस व ग्रेनाइट, स्थिर, खनिज-संपन्न। हिमालय व पूर्वोत्तर पहाड़: टर्शियरी वलित पर्वत, अब भी उठ रहे (भूकंप-प्रवण)। सिंधु-गंगा मैदान: क्वाटरनरी जलोढ़, सिंधु, गंगा व ब्रह्मपुत्र द्वारा निक्षेपित।",
        },
        lab: "earth_interior",
      },
      {
        title: { en: "Himalaya: three parallel ranges", hi: "हिमालय: तीन समानांतर श्रेणियाँ" },
        body: {
          en: "Greater Himalaya (Himadri): highest, average height ~6,000 m, perennial snow, Kanchenjunga (8,598 m) is the highest peak in India. Lesser Himalaya (Himachal): 3,700–4,500 m, hill stations (Shimla, Mussoorie, Nainital). Shiwaliks: outermost, 900–1,100 m, unconsolidated sediments, with longitudinal valleys called duns.",
          hi: "वृहत हिमालय (हिमाद्रि): सबसे ऊँचा, औसत ~6,000 मी, सदाहिम, कंचनजंगा (8,598 मी) भारत की सर्वोच्च चोटी। लघु हिमालय (हिमाचल): 3,700–4,500 मी, पर्वतीय नगर। शिवालिक: सबसे बाहरी, 900–1,100 मी, असंघटित अवसाद, दून कहलाती अनुदैर्ध्य घाटियाँ।",
        },
      },
      {
        title: { en: "Plains, plateau, desert, coast, islands", hi: "मैदान, पठार, मरुस्थल, तट, द्वीप" },
        body: {
          en: "Northern plains: Bhabar (pebble belt) → Terai (marshy) → Bhangar (old alluvium) → Khadar (new alluvium). Peninsular plateau: Central Highlands and Deccan (black lava soil); Western Ghats are higher and continuous, Eastern Ghats broken by rivers. Thar desert: Luni river, barchans. Coasts: Konkan–Kannad–Malabar (west), Northern Circars–Coromandel (east). Islands: Lakshadweep (coral), Andaman–Nicobar (volcanic Barren Island).",
          hi: "उत्तरी मैदान: भाबर (कंकड़ पट्टी) → तराई (दलदली) → भांगर (पुराना जलोढ़) → खादर (नया जलोढ़)। प्रायद्वीपीय पठार: मध्य उच्चभूमि व दक्कन (लावा की काली मृदा); पश्चिमी घाट ऊँचे व सतत, पूर्वी घाट नदियों से कटे। थार मरुस्थल: लूनी नदी, बरखान। तट: कोंकण–कन्नड़–मालाबार (पश्चिम), उत्तरी सरकार–कोरोमंडल (पूर्व)। द्वीप: लक्षद्वीप (प्रवाल), अंडमान-निकोबार (ज्वालामुखी बैरन द्वीप)।",
        },
        lab: "map",
      },
    ],
    traps: [
      { wrong: "K2 is the highest peak of India.", right: "K2 (Godwin Austen) is the highest peak of the Karakoram, in Pakistan-administered Kashmir; Kanchenjunga is the highest in India." },
      { wrong: "Bhangar is new alluvium.", right: "Bhangar is OLD alluvium (above flood level, has kankar); Khadar is NEW alluvium renewed by floods." },
    ],
    boardAnswer: {
      q: "Describe the Northern Plains of India.",
      marks: 5,
      points: ["Formed by alluvium of Indus, Ganga, Brahmaputra", "~2,400 km long, 240–320 km wide", "Divisions: Bhabar, Terai, Bhangar, Khadar", "Regionally: Punjab plains, Ganga plains, Brahmaputra plains", "Most fertile and densely populated part of India"],
    },
    mnemonic: { en: "Himalaya ranges from north to south: Himadri → Himachal → Shiwalik (HHS).", hi: "उत्तर से दक्षिण: हिमाद्रि → हिमाचल → शिवालिक।" },
    draw: "Cross-section north to south: Himadri, Himachal, Shiwalik, Bhabar, Terai, Ganga plain",
  },
  {
    chapterId: "c11-ind-ch3",
    hook: {
      en: "Why does the Ganga never dry up in May while the Godavari shrinks to a trickle? The answer is at the top of the mountain.",
      hi: "मई में गंगा क्यों नहीं सूखती जबकि गोदावरी सिकुड़ जाती है? उत्तर पर्वत की चोटी पर है।",
    },
    bigIdea: {
      en: "Indian rivers fall into two systems: Himalayan rivers (perennial, fed by rain and snow-melt, long courses, deltas) and Peninsular rivers (seasonal, rain-fed, short, fixed courses). The water divide decides which sea a river reaches.",
      hi: "भारतीय नदियाँ दो तंत्रों में: हिमालयी (बारहमासी, वर्षा व हिमगलन से पोषित, लंबी, डेल्टा बनाती) और प्रायद्वीपीय (मौसमी, वर्षा-आधारित, छोटी, निश्चित मार्ग)। जल-विभाजक तय करता है कि नदी किस सागर में जाएगी।",
    },
    steps: [
      {
        title: { en: "Himalayan vs Peninsular rivers", hi: "हिमालयी बनाम प्रायद्वीपीय नदियाँ" },
        body: {
          en: "Himalayan: perennial, deep gorges, meanders and oxbows in plains, large basins. Peninsular: seasonal, older and graded valleys, shorter. Narmada and Tapi flow west through rift valleys and make estuaries, not deltas. Kaveri is the least seasonal southern river because it gets both SW and NE monsoon rain.",
          hi: "हिमालयी: बारहमासी, गहरे गॉर्ज, मैदान में विसर्प व गोखुर झील, बड़े बेसिन। प्रायद्वीपीय: मौसमी, प्राचीन, छोटी। नर्मदा-तापी भ्रंश घाटियों से पश्चिम बहकर ज्वारनदमुख बनाती हैं, डेल्टा नहीं। कावेरी सबसे कम मौसमी क्योंकि उसे दक्षिण-पश्चिम व उत्तर-पूर्व दोनों मानसून से वर्षा मिलती है।",
        },
      },
      {
        title: { en: "Indus, Ganga and Brahmaputra systems", hi: "सिंधु, गंगा और ब्रह्मपुत्र तंत्र" },
        body: {
          en: "Indus: rises near Mansarovar, ~2,900 km, tributaries Jhelum, Chenab, Ravi, Beas, Satluj. Ganga: Bhagirathi (Gangotri) + Alaknanda meet at Devprayag, 2,525 km, tributaries Yamuna, Ghaghara, Gandak, Kosi (Sorrow of Bihar), Son. Brahmaputra: Tsangpo in Tibet → Dihang → Brahmaputra; carries huge silt, makes Majuli island, enters Bangladesh as Jamuna.",
          hi: "सिंधु: मानसरोवर के निकट से, ~2,900 किमी; सहायक झेलम, चिनाब, रावी, ब्यास, सतलुज। गंगा: भागीरथी (गंगोत्री) + अलकनंदा देवप्रयाग में मिलती हैं, 2,525 किमी; सहायक यमुना, घाघरा, गंडक, कोसी (बिहार का शोक), सोन। ब्रह्मपुत्र: तिब्बत में त्सांगपो → दिहांग → ब्रह्मपुत्र; भारी गाद, माजुली द्वीप; बांग्लादेश में जमुना।",
        },
        lab: "map",
      },
      {
        title: { en: "Peninsular rivers, lakes and uses", hi: "प्रायद्वीपीय नदियाँ, झीलें और उपयोग" },
        body: {
          en: "East-flowing (deltas): Mahanadi, Godavari (longest peninsular river, 1,465 km, 'Dakshin Ganga'), Krishna, Kaveri. West-flowing: Narmada, Tapi. Wular is the largest freshwater lake; Sambhar is the largest inland saline lake. Rivers give irrigation, hydropower, navigation, fisheries but face pollution and over-extraction.",
          hi: "पूर्व-वाहिनी (डेल्टा): महानदी, गोदावरी (सबसे लंबी प्रायद्वीपीय, 1,465 किमी, 'दक्षिण गंगा'), कृष्णा, कावेरी। पश्चिम-वाहिनी: नर्मदा, तापी। वुलर सबसे बड़ी मीठे पानी की झील; सांभर सबसे बड़ी खारी झील। नदियाँ सिंचाई, जलविद्युत, नौवहन, मत्स्य देती हैं पर प्रदूषण व अति-दोहन झेलती हैं।",
        },
      },
    ],
    traps: [
      { wrong: "All peninsular rivers form deltas.", right: "Only east-flowing ones do; Narmada and Tapi form estuaries." },
      { wrong: "Ganga rises at Gangotri.", right: "Gangotri glacier gives the Bhagirathi; the Ganga is formed at Devprayag where it joins the Alaknanda." },
    ],
    boardAnswer: {
      q: "Distinguish between Himalayan and Peninsular rivers.",
      marks: 5,
      points: ["Himalayan: perennial; Peninsular: seasonal", "Himalayan: long, large basins; Peninsular: shorter, smaller", "Himalayan: deep gorges and meanders; Peninsular: fixed straight courses", "Himalayan: big deltas; Peninsular: deltas in east, estuaries in west", "Himalayan: snow + rain; Peninsular: rain only"],
    },
    mnemonic: { en: "Panch Prayag ends at Devprayag: Ganga is born there.", hi: "देवप्रयाग पर अलकनंदा + भागीरथी = गंगा।" },
    draw: "Map of India with Ganga, Brahmaputra, Indus, Godavari, Narmada and the water divide",
  },
  {
    chapterId: "c11-ind-ch4",
    hook: {
      en: "India's whole farm economy waits every June for a wind that changes direction. If it is 10 days late, the price of onions changes. What drives it?",
      hi: "हर जून पूरी भारतीय खेती एक ऐसी हवा का इंतज़ार करती है जो दिशा बदलती है। 10 दिन देर हो तो प्याज़ के दाम बदल जाते हैं। इसे क्या चलाता है?",
    },
    bigIdea: {
      en: "India has a tropical monsoon climate: seasonal reversal of winds driven by differential heating of land and sea and the northward shift of the ITCZ. Rainfall is concentrated, uneven and uncertain.",
      hi: "भारत की जलवायु उष्णकटिबंधीय मानसूनी है: भूमि व सागर के असमान तापन और ITCZ के उत्तर खिसकने से पवनों का मौसमी उलटाव। वर्षा केंद्रित, असमान और अनिश्चित है।",
    },
    steps: [
      {
        title: { en: "Why a monsoon? Six controls", hi: "मानसून क्यों? छह नियंत्रक" },
        body: {
          en: "Latitude, altitude, pressure and winds, distance from sea, ocean currents, relief. In summer the land heats, a low forms over NW India and the ITCZ shifts to ~25°N; SE trades cross the equator, turn right (Coriolis) and become the SW monsoon. The Himalaya blocks cold Central Asian air in winter.",
          hi: "अक्षांश, ऊँचाई, दाब व पवनें, सागर से दूरी, महासागरीय धाराएँ, उच्चावच। गर्मी में भूमि तपती है, उत्तर-पश्चिम भारत पर निम्न दाब बनता है और ITCZ ~25°उ खिसकता है; दक्षिण-पूर्वी व्यापारिक पवनें विषुवत पार कर दाएँ मुड़ती हैं (कोरिओलिस) और दक्षिण-पश्चिम मानसून बनती हैं। हिमालय सर्दी में मध्य एशिया की ठंडी हवा रोकता है।",
        },
        model: "monsoon-onset",
      },
      {
        title: { en: "Four seasons", hi: "चार ऋतुएँ" },
        model: "monsoon",
        body: {
          en: "Winter (Dec–Feb): cold, dry, NE winds; western disturbances bring wheat-saving rain to the NW. Hot weather (Mar–May): loo, mango showers, Kalbaisakhi. SW monsoon (Jun–Sep): onset at Kerala about 1 June, Western Ghats windward rain, Mawsynram wettest. Retreating monsoon (Oct–Nov): clear skies, 'October heat', cyclones on the east coast.",
          hi: "शीत (दिस–फर): ठंडी, शुष्क, NE पवनें; पश्चिमी विक्षोभ से उत्तर-पश्चिम में गेहूँ-रक्षक वर्षा। ग्रीष्म (मार्च–मई): लू, आम्र वर्षा, काल बैसाखी। द.प. मानसून (जून–सित): केरल में लगभग 1 जून आगमन, पश्चिमी घाट पर पवनाभिमुख वर्षा, मॉसिनराम सबसे अधिक। लौटता मानसून (अक्टू–नव): साफ़ आकाश, 'कार्तिक की उमस', पूर्वी तट पर चक्रवात।",
        },
      },
      {
        title: { en: "ENSO, jet streams and the Indian monsoon", hi: "ENSO, जेट धाराएँ और भारतीय मानसून" },
        body: {
          en: "El Niño (warm Pacific off Peru, low pressure shifts east) usually weakens the Indian monsoon and brings drought; La Niña usually strengthens it. The sub-tropical westerly jet stream moves north of the Himalaya in summer and the easterly jet sets in, helping the burst of monsoon. The Koeppen scheme gives India Am, Aw, BShw, BWhw, Cwg, Dfc, ET types.",
          hi: "एल नीनो (पेरू के पास गर्म प्रशांत, निम्न दाब पूर्व खिसकता है) प्रायः भारतीय मानसून कमज़ोर कर सूखा लाता है; ला नीना प्रायः सुदृढ़ करता है। उपोष्ण पछुआ जेट धारा गर्मी में हिमालय के उत्तर चली जाती है और पूर्वी जेट आती है, जो मानसून के फटने में सहायक है। कोपेन योजना से भारत में Am, Aw, BShw, BWhw, Cwg, Dfc, ET प्रकार।",
        },
      },
    ],
    traps: [
      { wrong: "Monsoon means rain.", right: "Monsoon means seasonal reversal of wind (Arabic 'mausim'); rain is the result." },
      { wrong: "Retreating monsoon is dry all over India.", right: "It brings cyclonic rain to the Tamil Nadu coast (NE monsoon) while north India clears up." },
    ],
    boardAnswer: {
      q: "Explain the mechanism of the South-West monsoon.",
      marks: 5,
      points: ["Intense summer heating → low pressure over NW India", "ITCZ shifts north to ~25°N over the Gangetic plain", "SE trade winds cross equator, deflect right → SW monsoon", "Tibetan plateau heating and easterly jet stream aid the burst", "Onset ~1 June in Kerala; Arabian Sea and Bay of Bengal branches"],
    },
    mnemonic: { en: "Seasons: W-H-M-R = Winter, Hot, Monsoon, Retreating.", hi: "ऋतुएँ: शीत–ग्रीष्म–मानसून–लौटता मानसून।" },
    draw: "India map with SW monsoon branches (Arabian Sea and Bay of Bengal) and rainfall belts",
  },
  {
    chapterId: "c11-ind-ch5",
    hook: {
      en: "Drive from Kerala to Rajasthan and the trees shrink from 40 m giants to thorny shrubs in 2,000 km. Vegetation is rainfall written in green.",
      hi: "केरल से राजस्थान चलें तो 2,000 किमी में पेड़ 40 मी के दैत्य से काँटेदार झाड़ी बन जाते हैं। वनस्पति हरे रंग में लिखी वर्षा है।",
    },
    bigIdea: {
      en: "Natural vegetation follows rainfall, temperature and relief. India's five forest types run from rain-soaked evergreen to thorny desert scrub; mangroves live in salt water.",
      hi: "प्राकृतिक वनस्पति वर्षा, तापमान और उच्चावच का अनुसरण करती है। भारत के पाँच वन-प्रकार घने सदाबहार से काँटेदार मरुस्थलीय झाड़ी तक; मैंग्रोव खारे पानी में।",
    },
    steps: [
      {
        title: { en: "Rainfall decides the forest", hi: "वर्षा तय करती है वन" },
        body: {
          en: "Tropical evergreen (>200 cm: Western Ghats, NE hills; rosewood, mahogany, ebony). Tropical deciduous (70–200 cm; sal, teak; leaves shed in dry season; largest area). Tropical thorn (<50 cm; babool, ber, khejri; Rajasthan, Gujarat). Montane forests change with altitude. Mangroves (Sundari tree; pneumatophores) in deltas.",
          hi: "उष्णकटिबंधीय सदाहरित (>200 सेमी: पश्चिमी घाट, NE पहाड़; शीशम, महोगनी, आबनूस)। उष्णकटिबंधीय पर्णपाती (70–200 सेमी; साल, सागौन; सूखे में पत्ते झड़ते; सबसे अधिक क्षेत्र)। काँटेदार (<50 सेमी; बबूल, बेर, खेजड़ी; राजस्थान, गुजरात)। पर्वतीय वन ऊँचाई के साथ बदलते। मैंग्रोव (सुंदरी; श्वसन मूल) डेल्टा में।",
        },
        lab: "map",
      },
      {
        title: { en: "Why mangroves matter", hi: "मैंग्रोव का महत्त्व" },
        body: {
          en: "Mangroves grow in saline, waterlogged mud where roots rise as pneumatophores to breathe. They guard the coast from cyclones and tsunamis, nurse fish and store carbon. Largest: Sundarbans (Ganga–Brahmaputra delta; Royal Bengal Tiger). Also Mahanadi, Godavari, Krishna deltas and Bhitarkanika.",
          hi: "मैंग्रोव खारी, जलमग्न कीचड़ में उगते हैं, जहाँ जड़ें साँस के लिए ऊपर निकलती हैं (श्वसन मूल)। ये तट को चक्रवात व सुनामी से बचाते, मछलियों का पालना और कार्बन भंडार हैं। सबसे बड़ा: सुंदरबन (गंगा–ब्रह्मपुत्र डेल्टा; रॉयल बंगाल टाइगर)। महानदी, गोदावरी, कृष्णा डेल्टा और भितरकनिका भी।",
        },
      },
      {
        title: { en: "Conservation", hi: "संरक्षण" },
        body: {
          en: "National Forest Policy 1988 targets 33% of area under forest (66% in hills). Tools: Project Tiger (1973), biosphere reserves, national parks, sanctuaries, social forestry, Joint Forest Management. Threats: shifting cultivation, grazing, fire, mining and urban expansion.",
          hi: "राष्ट्रीय वन नीति 1988 का लक्ष्य 33% क्षेत्र पर वन (पहाड़ों में 66%)। उपाय: प्रोजेक्ट टाइगर (1973), जैव मंडल आरक्षित क्षेत्र, राष्ट्रीय उद्यान, अभयारण्य, सामाजिक वानिकी, संयुक्त वन प्रबंधन। संकट: झूम खेती, चराई, आग, खनन, नगरीकरण।",
        },
      },
    ],
    traps: [
      { wrong: "Evergreen forests never shed leaves.", right: "They shed leaves, but at different times for different species, so the forest always looks green." },
      { wrong: "Teak and sal are evergreen.", right: "Both are deciduous (monsoon) forest species." },
    ],
    boardAnswer: {
      q: "Describe the tropical deciduous forests of India.",
      marks: 3,
      points: ["Rainfall 70–200 cm; most widespread type", "Trees shed leaves in dry season: sal, teak, sandalwood", "Moist (100–200 cm) and dry (70–100 cm) subtypes", "Found in peninsular India, Shiwalik foothills, NE and parts of Ganga plain"],
    },
    mnemonic: { en: "200–70–50: more than 200 evergreen, 70–200 deciduous, under 50 thorn.", hi: "200–70–50: 200 से अधिक सदाहरित, 70–200 पर्णपाती, 50 से कम काँटेदार।" },
    draw: "Map of India with the 5 forest types shaded using a different colour each",
  },
  {
    chapterId: "c11-ind-ch6",
    hook: {
      en: "Why can't you grow cotton in Punjab's alluvium as well as in Maharashtra's black soil? Because soil is the memory of the rock beneath and the climate above.",
      hi: "पंजाब की जलोढ़ मृदा में कपास महाराष्ट्र की काली मृदा जितनी क्यों नहीं उगती? क्योंकि मृदा नीचे की चट्टान और ऊपर की जलवायु की स्मृति है।",
    },
    bigIdea: {
      en: "Soil forms from parent rock, relief, climate, organisms and time. India has five major soil groups; each suits particular crops and faces particular erosion threats.",
      hi: "मृदा मूल चट्टान, उच्चावच, जलवायु, जीवों और समय से बनती है। भारत में पाँच प्रमुख मृदा समूह; प्रत्येक विशेष फ़सलों के अनुकूल और विशेष अपरदन संकट वाला।",
    },
    steps: [
      {
        title: { en: "Alluvial and black soils", hi: "जलोढ़ व काली मृदा" },
        body: {
          en: "Alluvial (≈40% of area): Indo-Gangetic plain, Khadar vs Bhangar, rich in potash and lime, poor in nitrogen and humus; wheat, rice, sugarcane. Black/Regur (Deccan lava): clayey, retains moisture, self-ploughing cracks, rich in lime, iron, magnesia; cotton, soybean, sugarcane.",
          hi: "जलोढ़ (≈40% क्षेत्र): सिंधु-गंगा मैदान, खादर बनाम भांगर, पोटाश-चूने से समृद्ध, नाइट्रोजन व ह्यूमस कम; गेहूँ, चावल, गन्ना। काली/रेगुर (दक्कन लावा): चिकनी, नमी रोकती, स्वतः-जुताई दरारें, चूना, लोहा, मैग्नीशिया समृद्ध; कपास, सोयाबीन, गन्ना।",
        },
      },
      {
        title: { en: "Red, laterite and desert soils", hi: "लाल, लैटेराइट व मरुस्थलीय मृदा" },
        body: {
          en: "Red/Yellow: crystalline rocks, iron oxide gives colour; millets, groundnut. Laterite: heavy rain + heat cause leaching, acidic; cashew, tea, coffee, rubber. Arid: sandy, saline, low humus; irrigated bajra and pulses.",
          hi: "लाल/पीली: रवेदार चट्टानें, लौह-ऑक्साइड से रंग; मोटे अनाज, मूँगफली। लैटेराइट: भारी वर्षा + ऊष्मा से निक्षालन, अम्लीय; काजू, चाय, कॉफ़ी, रबड़। शुष्क: रेतीली, लवणीय, कम ह्यूमस; सिंचित बाजरा, दालें।",
        },
      },
      {
        title: { en: "Erosion and conservation", hi: "अपरदन और संरक्षण" },
        body: {
          en: "Forms: sheet, rill, gully (ravines of Chambal). Causes: deforestation, overgrazing, faulty ploughing. Remedies: contour ploughing, terrace farming, strip cropping, shelter belts, afforestation, check dams. Wind erosion in deserts is checked by shelter belts.",
          hi: "रूप: परत, नालिका, अवनालिका (चंबल के बीहड़)। कारण: वनोन्मूलन, अति चराई, दोषपूर्ण जुताई। उपाय: समोच्च जुताई, सोपानी खेती, पट्टीदार खेती, आश्रय पट्टियाँ, वनरोपण, चेक डैम।",
        },
      },
    ],
    traps: [
      { wrong: "Black soil is formed from alluvium.", right: "It forms from weathered basalt (Deccan Trap lava)." },
      { wrong: "Laterite soil is very fertile.", right: "Leaching removes nutrients; it is acidic and needs fertiliser, though good for tea, coffee, cashew." },
    ],
    boardAnswer: {
      q: "Describe the characteristics of black soil.",
      marks: 3,
      points: ["Formed from Deccan lava (basalt); also called regur", "Clayey, retentive of moisture; cracks in summer (self-ploughing)", "Rich in lime, iron, magnesia and alumina; poor in nitrogen, phosphorus, humus", "Ideal for cotton; also soybean, sugarcane, millets"],
    },
    mnemonic: { en: "Alluvial = Ganga's gift; Black = Basalt's child; Laterite = Leaching's loser.", hi: "जलोढ़ = गंगा का उपहार; काली = बेसाल्ट की संतान; लैटेराइट = निक्षालन की शिकार।" },
    draw: "Map of India showing soil regions using five colours",
  },
];
