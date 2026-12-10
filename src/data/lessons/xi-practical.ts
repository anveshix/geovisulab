import type { LessonCapsule } from "../lessons";

/** Class XI — Practical Work in Geography Part I (registry ids c11-prac-*). */
export const XI_PRACTICAL: LessonCapsule[] = [
  {
    chapterId: "c11-prac-ch1-2",
    hook: { en: "A map says '1 : 50,000'. Can you say, in one breath, how many kilometres a 6 cm road is? That one sentence is worth 3 marks every year.", hi: "नक्शे पर '1 : 50,000' लिखा है। क्या आप एक साँस में बता सकते हैं कि 6 सेमी की सड़क कितने किमी है? यह एक वाक्य हर साल 3 अंक देता है।" },
    bigIdea: { en: "A map is a scaled-down picture of the Earth. Scale = map distance ÷ ground distance. Same scale can be written three ways: statement, ratio (RF) and graphical.", hi: "नक्शा पृथ्वी का छोटा किया हुआ चित्र है। मापनी = मानचित्र दूरी ÷ धरातलीय दूरी। एक ही मापनी तीन तरह लिखी जाती है: कथन, अनुपात (RF) और रेखीय।" },
    steps: [
      { title: { en: "Types of maps and scale", hi: "मानचित्र के प्रकार और मापनी" }, body: { en: "Large-scale maps (1:50,000 or larger) show small area in detail (cadastral, topographical). Small-scale maps (atlas, wall maps) show big areas with little detail. Physical maps show relief, drainage; thematic maps show one subject.", hi: "वृहत मापनी (1:50,000 या अधिक) छोटे क्षेत्र का विस्तृत चित्र (भूकर, स्थलाकृतिक)। लघु मापनी (एटलस, दीवार नक्शे) बड़ा क्षेत्र कम विवरण से। भौतिक मानचित्र उच्चावच, अपवाह; विषयक मानचित्र एक विषय दिखाते हैं।" } },
      { title: { en: "Converting scales", hi: "मापनी परिवर्तन" }, body: { en: "Statement → RF: '1 cm = 5 km' → 5 km = 500,000 cm → RF 1:500,000. RF → statement: 1:250,000 → 1 cm = 2.5 km. Ground distance = map distance × denominator of RF.", hi: "कथन → RF: '1 सेमी = 5 किमी' → 5 किमी = 5,00,000 सेमी → RF 1:5,00,000। RF → कथन: 1:2,50,000 → 1 सेमी = 2.5 किमी। धरातलीय दूरी = मानचित्र दूरी × RF का हर।" }, lab: "practical" },
      { title: { en: "Plain and comparative scales; curved distances", hi: "सरल व तुलनात्मक मापनी; वक्र दूरी" }, body: { en: "Plain scale: a line divided into primary and secondary divisions with one extra division to the left of zero. Comparative scale: same RF in two units (km and miles). Curved distance: use thread or an opisometer, then stretch it on the scale.", hi: "सरल मापनी: प्राथमिक व द्वितीयक विभाजन, शून्य के बाईं ओर एक अतिरिक्त भाग। तुलनात्मक: समान RF दो इकाइयों (किमी व मील) में। वक्र दूरी: धागे या ओपिसोमीटर से मापकर मापनी पर फैलाएँ।" } },
    ],
    traps: [
      { wrong: "1:50,000 is a larger scale than 1:250,000 because 250,000 is a bigger number.", right: "The scale with the smaller denominator is larger. 1:50,000 (large) shows more detail than 1:250,000 (small)." },
      { wrong: "RF has units.", right: "RF is a pure ratio; both sides must be in the same unit." },
    ],
    boardAnswer: { q: "Convert the statement scale '1 cm = 8 km' to RF and draw a plain scale for 40 km.", marks: 3, points: ["8 km = 8 × 1,00,000 cm = 8,00,000 cm", "RF = 1 : 8,00,000", "Length of scale = 40 km ÷ 8 = 5 cm", "Divide 5 cm into 4 primary parts of 10 km and the left-most into 10 secondary parts of 1 km", "Label 0 and add the RF and 'Scale in km'"] },
    mnemonic: { en: "Small denominator = big scale.", hi: "छोटा हर = बड़ी मापनी।" },
    draw: "Plain scale 1:8,00,000 showing 40 km with secondary divisions to the left of zero",
  },
  {
    chapterId: "c11-prac-ch3",
    hook: { en: "At 8 a.m. in Delhi, a friend in London says 'good night'. Not rude: longitude is clock-making.", hi: "दिल्ली में सुबह 8 बजे लंदन का मित्र 'शुभ रात्रि' कहता है। असभ्यता नहीं: देशांतर घड़ी बनाता है।" },
    bigIdea: { en: "Latitudes locate north–south, longitudes east–west, and since the Earth turns 360° in 24 h, 15° of longitude = 1 hour = 4 minutes per degree. East is ahead (gains), west is behind (loses).", hi: "अक्षांश उत्तर–दक्षिण, देशांतर पूर्व–पश्चिम बताते हैं। पृथ्वी 24 घंटे में 360° घूमती है, इसलिए 15° देशांतर = 1 घंटा = 1° पर 4 मिनट। पूर्व आगे (जोड़), पश्चिम पीछे (घटाव)।" },
    steps: [
      { title: { en: "Latitudes and longitudes", hi: "अक्षांश और देशांतर" }, body: { en: "Equator = 0° latitude; Tropics at 23½°; Arctic/Antarctic circles at 66½°. Prime meridian passes Greenwich (0°). 180° meridian is the International Date Line (bends to avoid land).", hi: "विषुवत रेखा = 0°; कर्क/मकर 23½°; आर्कटिक/अंटार्कटिक वृत्त 66½°। प्रधान याम्योत्तर ग्रीनविच (0°) से। 180° अंतर्राष्ट्रीय तिथि रेखा (भूमि से बचने के लिए मुड़ती)।" } },
      { title: { en: "Time calculation recipe", hi: "समय गणना विधि" }, body: { en: "1) Find longitude difference. 2) Multiply by 4 minutes. 3) East of reference → add; west → subtract. Example: Delhi 77°E vs IST 82°30′E: difference 5°30′ = 22 min, Delhi's local time is 22 min behind IST.", hi: "1) देशांतर-अंतर निकालें। 2) 4 मिनट से गुणा। 3) संदर्भ से पूर्व → जोड़ें; पश्चिम → घटाएँ। उदा: दिल्ली 77°पू बनाम IST 82°30′पू: अंतर 5°30′ = 22 मिनट, दिल्ली का स्थानीय समय IST से 22 मिनट पीछे।" }, lab: "practical" },
      { title: { en: "Date line", hi: "तिथि रेखा" }, body: { en: "Crossing the date line from west to east: repeat the same day (subtract 1 day). East to west: skip a day (add 1 day).", hi: "तिथि रेखा पश्चिम से पूर्व पार करने पर वही दिन दोहराएँ (1 दिन घटाएँ); पूर्व से पश्चिम पर एक दिन आगे (1 दिन जोड़ें)।" } },
    ],
    traps: [
      { wrong: "Longitudes are parallel lines.", right: "Latitudes are parallel; longitudes (meridians) converge at the poles." },
      { wrong: "West is ahead in time.", right: "East is ahead: the Sun rises first there." },
    ],
    boardAnswer: { q: "When it is 12 noon at Greenwich, find the time at 75°W.", marks: 3, points: ["Longitude difference = 75°", "Time difference = 75 × 4 = 300 min = 5 h", "75°W is west, so subtract", "Local time = 7:00 a.m."] },
    mnemonic: { en: "East = Early (add), West = Wait (subtract).", hi: "पूर्व = पहले (जोड़ो), पश्चिम = बाद में (घटाओ)।" },
    draw: "Globe sketch with prime meridian, IST meridian and the International Date Line",
  },
  {
    chapterId: "c11-prac-ch4",
    hook: { en: "Greenland looks as big as Africa on a Google map. Africa is actually about 14 times larger. Which map lies, and why do sailors still love it?", hi: "गूगल मैप पर ग्रीनलैंड अफ्रीका जितना बड़ा दिखता है, जबकि अफ्रीका लगभग 14 गुना बड़ा है। कौन-सा नक्शा झूठ बोलता है और नाविक उसे क्यों चाहते हैं?" },
    bigIdea: { en: "A projection is a way of flattening a sphere; no flat map keeps shape, area, distance and direction all true. Choose the projection for the job.", hi: "प्रक्षेप गोले को चपटा करने का तरीका है; कोई भी चपटा नक्शा आकार, क्षेत्रफल, दूरी और दिशा सब सही नहीं रख सकता। काम के हिसाब से प्रक्षेप चुनें।" },
    steps: [
      { title: { en: "Why projections", hi: "प्रक्षेप क्यों" }, body: { en: "A graticule is the network of parallels and meridians. Projections are classified by developable surface (cylindrical, conical, zenithal), by property (equal-area, conformal, equidistant) and by source of light.", hi: "जालक्षेत्र = अक्षांश-देशांतर का जाल। प्रक्षेप विकासनीय सतह (बेलनाकार, शंक्वाकार, खमध्यी), गुण (समक्षेत्र, यथाकृति, समदूरस्थ) और प्रकाश स्रोत से वर्गीकृत।" } },
      { title: { en: "Conical with one standard parallel", hi: "एक मानक अक्षांश वाला शंक्वाकार प्रक्षेप" }, body: { en: "A cone placed over the globe touches it along the standard parallel, where the scale is correct. Parallels are arcs of concentric circles, meridians are straight lines converging at the apex. Good for mid-latitude countries with E–W extent.", hi: "ग्लोब पर रखा शंकु मानक अक्षांश पर छूता है, वहाँ मापनी सही। अक्षांश संकेंद्री वृत्तचाप, देशांतर शीर्ष पर मिलती सीधी रेखाएँ। मध्य अक्षांश के पूर्व–पश्चिम फैले देशों के लिए उपयुक्त।" } },
      { title: { en: "Mercator", hi: "मर्केटर" }, body: { en: "Cylindrical, conformal: shapes correct locally, a straight line is a constant compass bearing (loxodrome), so navigators use it. Area exaggerates with latitude; poles cannot be shown. Parallels are spaced farther apart toward the poles.", hi: "बेलनाकार, यथाकृति: स्थानीय आकार सही, सीधी रेखा = स्थिर दिशा (रंब रेखा), इसलिए नौवहन में उपयोगी। अक्षांश बढ़ने पर क्षेत्रफल बढ़ा-चढ़ा; ध्रुव नहीं दिखते। अक्षांश ध्रुव की ओर अधिक दूर-दूर।" } },
    ],
    traps: [
      { wrong: "Mercator is equal-area.", right: "Mercator is conformal (true shape) but badly distorts area at high latitudes." },
      { wrong: "In a conical projection all parallels are true to scale.", right: "Only the standard parallel is true to scale." },
    ],
    boardAnswer: { q: "State the merits and limitations of Mercator's projection.", marks: 3, points: ["Merits: true bearings (loxodromes straight); shape of small areas correct; simple graticule", "Meridians parallel, parallels straight; useful for navigation and world maps of ocean currents/winds", "Limitations: scale increases with latitude; area greatly exaggerated near poles", "Poles cannot be shown (infinite scale at 90°)"] },
    mnemonic: { en: "Mercator: Mariners' map, Magnifies high latitudes.", hi: "मर्केटर = मल्लाहों का मानचित्र, ध्रुवों पर बड़ा।" },
    draw: "Graticule of a conical projection with one standard parallel at 45°N",
  },
  {
    chapterId: "c11-prac-ch5",
    hook: { en: "A toposheet is a country's most honest map: every hill, well and footpath. Reading it is like having drone vision with no battery.", hi: "टोपोशीट देश का सबसे ईमानदार नक्शा है: हर पहाड़ी, कुआँ, पगडंडी। इसे पढ़ना बिना बैटरी के ड्रोन-दृष्टि जैसा है।" },
    bigIdea: { en: "A contour joins points of equal height. Spacing shows steepness; shape shows landform. Learn six signatures: gentle slope, steep slope, conical hill, plateau, ridge and V-shaped valley.", hi: "समोच्च रेखा समान ऊँचाई के बिंदु जोड़ती है। दूरी ढाल बताती है, आकार भू-आकृति। छह पहचानें सीखें: मंद ढाल, तीव्र ढाल, शंक्वाकार पहाड़ी, पठार, कटक, V-आकार घाटी।" },
    steps: [
      { title: { en: "Toposheet basics", hi: "टोपोशीट मूल बातें" }, body: { en: "Survey of India series: 1:250,000, 1:50,000 and 1:25,000. A sheet number like 53 H/12 means: 1:1,000,000 sheet 53, 1:250,000 block H, 1:50,000 sheet 12. Conventional signs and colour: brown contours, blue water, green vegetation.", hi: "सर्वे ऑफ़ इंडिया शृंखला: 1:2,50,000, 1:50,000 और 1:25,000। शीट 53 H/12 का अर्थ: 1:10,00,000 की शीट 53, 1:2,50,000 का खंड H, 1:50,000 की शीट 12। रूढ़ चिह्न: भूरी समोच्च, नीला जल, हरी वनस्पति।" } },
      { title: { en: "Contours and slope", hi: "समोच्च और ढाल" }, body: { en: "Contours close together = steep slope; far apart = gentle slope. Concentric closed contours with values rising inward = hill. Plateau: steep outer edge (close lines) then a wide flat summit with few lines.", hi: "पास-पास रेखाएँ = तीव्र ढाल; दूर-दूर = मंद ढाल। भीतर बढ़ते मान की संकेंद्री बंद रेखाएँ = पहाड़ी। पठार: बाहर तीव्र (पास रेखाएँ), फिर चौड़ा समतल शिखर।" }, lab: "map_practice" },
      { title: { en: "Valley or ridge?", hi: "घाटी या कटक?" }, body: { en: "V-shaped contours pointing to higher ground = valley (stream). V pointing to lower ground = ridge/spur. Use the stream and the bend direction to decide.", hi: "ऊँचाई की ओर इशारा करने वाली V = घाटी (धारा)। नीची ओर V = कटक/स्पर। निर्णय धारा व मोड़ की दिशा से।" } },
    ],
    traps: [
      { wrong: "Closely spaced contours mean a gentle slope.", right: "Close = steep; wide = gentle." },
      { wrong: "Contours can cross each other on ordinary slopes.", right: "They never cross, except at an overhanging cliff or cave, shown specially." },
    ],
    boardAnswer: { q: "How are a conical hill and a plateau shown by contours?", marks: 3, points: ["Conical hill: concentric closed contours, values increase inward, closer on steep side", "Plateau: outer contours close together (steep scarp), inner area flat with wide gaps", "Mark spot heights and contour interval", "Label with values"] },
    mnemonic: { en: "Close = Climb, Far = Flat.", hi: "पास = चढ़ाई, दूर = समतल।" },
    draw: "Contour sketch of a conical hill and a plateau with the contour interval marked",
  },
];
