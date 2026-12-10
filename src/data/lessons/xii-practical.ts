import type { LessonCapsule } from "../lessons";

/** Class XII — Practical Work in Geography Part II (registry ids c12-prac-*). */
export const XII_PRACTICAL: LessonCapsule[] = [
  {
    chapterId: "c12-prac-ch1-2",
    hook: { en: "A table of 36 district literacy rates is just noise. One choropleth map turns it into a story in five seconds.", hi: "36 जिलों की साक्षरता दर की तालिका शोर है। एक वर्णमात्री मानचित्र उसे पाँच सेकंड में कहानी बना देता है।" },
    bigIdea: { en: "Processing data means summarising it (mean, median, mode, range) and then mapping it (dot, choropleth). Choose the right map for the data: counts → dot, rates/densities → choropleth.", hi: "आँकड़ा प्रसंस्करण = सारांश (माध्य, माध्यिका, बहुलक, परास) और फिर मानचित्रण (बिंदु, वर्णमात्री)। सही मानचित्र चुनें: संख्या → बिंदु, दर/घनत्व → वर्णमात्री।" },
    steps: [
      { title: { en: "Central tendency", hi: "केंद्रीय प्रवृत्ति" }, body: { en: "Mean = sum ÷ number; median = middle value after sorting; mode = most frequent. Mean is pulled by extreme values, median is not.", hi: "माध्य = योग ÷ संख्या; माध्यिका = क्रमबद्ध मध्य मान; बहुलक = सर्वाधिक बारंबार। माध्य चरम मानों से प्रभावित, माध्यिका नहीं।" }, lab: "practical" },
      { title: { en: "Dispersion", hi: "विचलन" }, body: { en: "Range = max − min; standard deviation shows spread around the mean. Two regions can share a mean yet differ greatly in spread.", hi: "परास = अधिकतम − न्यूनतम; मानक विचलन माध्य के चारों ओर फैलाव बताता है। दो क्षेत्रों का माध्य समान पर फैलाव भिन्न हो सकता है।" } },
      { title: { en: "Dot and choropleth maps", hi: "बिंदु व वर्णमात्री मानचित्र" }, body: { en: "Dot map: one dot = fixed value (e.g., 10,000 people), place dots where the phenomenon occurs. Choropleth: classify values into 4–6 classes, shade darker for higher, with a legend, for ratios like density.", hi: "बिंदु मानचित्र: एक बिंदु = निश्चित मान (जैसे 10,000 लोग), घटना वाले स्थान पर बिंदु। वर्णमात्री: मानों को 4–6 वर्गों में बाँटें, अधिक मान पर गहरा रंग, सूची सहित; घनत्व जैसे अनुपात के लिए।" }, lab: "map_practice" },
    ],
    traps: [{ wrong: "Use choropleth for raw totals like population.", right: "Choropleth is for ratios (density, rate); raw totals mislead because large areas look important." }, { wrong: "Mean is always the best average.", right: "With outliers the median is more representative." }],
    boardAnswer: { q: "Calculate the mean, median and mode of 4, 7, 7, 9, 13.", marks: 3, points: ["Mean = (4+7+7+9+13) ÷ 5 = 40 ÷ 5 = 8", "Median: sorted list, middle value = 7", "Mode: most frequent = 7"] },
    mnemonic: { en: "MMM: Mean = Mix-all, Median = Middle, Mode = Most.", hi: "माध्य = सबका योग, माध्यिका = बीच का, बहुलक = सबसे ज़्यादा।" },
    draw: "A choropleth with a 5-class legend using graded shading",
  },
  {
    chapterId: "c12-prac-ch6",
    hook: { en: "Google Maps knows where the traffic is. That is GIS: layers of location + data answering 'where' and 'how much'.", hi: "गूगल मैप जानता है ट्रैफ़िक कहाँ है। यही GIS है: स्थान + आँकड़ों की परतें, जो 'कहाँ' और 'कितना' बताती हैं।" },
    bigIdea: { en: "A Geographic Information System (GIS) captures, stores, analyses and displays spatial data. It joins a map layer to an attribute table, enabling queries, buffers and overlays.", hi: "भौगोलिक सूचना प्रणाली (GIS) स्थानिक आँकड़ों का संग्रह, भंडारण, विश्लेषण और प्रदर्शन करती है। यह मानचित्र परत को गुण-तालिका से जोड़ती है, जिससे प्रश्न, बफ़र व ओवरले संभव।" },
    steps: [
      { title: { en: "Components and data models", hi: "घटक व आँकड़ा प्रतिरूप" }, body: { en: "Components: hardware, software, data, people, methods. Vector model: points (wells), lines (roads), polygons (districts). Raster model: grid of cells (satellite image, elevation).", hi: "घटक: हार्डवेयर, सॉफ़्टवेयर, डेटा, लोग, विधियाँ। वेक्टर: बिंदु (कुएँ), रेखा (सड़क), बहुभुज (जिले)। रास्टर: कोशिकाओं का ग्रिड (उपग्रह चित्र, ऊँचाई)।" } },
      { title: { en: "Attributes and queries", hi: "गुण व प्रश्न" }, body: { en: "Spatial data says where; attribute data says what (name, population). Queries select features that meet conditions, e.g., districts with literacy < 60%.", hi: "स्थानिक डेटा = कहाँ; गुण डेटा = क्या (नाम, जनसंख्या)। प्रश्न शर्त पूरी करने वाली इकाइयाँ चुनते हैं, जैसे साक्षरता < 60% वाले जिले।" } },
      { title: { en: "Spatial analysis", hi: "स्थानिक विश्लेषण" }, body: { en: "Proximity or buffer analysis draws zones around features (500 m from a river). Overlay combines layers (land use × slope). Applications: urban planning, disaster management, route finding.", hi: "निकटता/बफ़र विश्लेषण आकृतियों के चारों ओर क्षेत्र बनाता है (नदी से 500 मी)। ओवरले परतें जोड़ता है (भू-उपयोग × ढाल)। उपयोग: नगर योजना, आपदा प्रबंधन, मार्ग खोज।" }, lab: "map_practice" },
    ],
    traps: [{ wrong: "GIS is just a map-making software.", right: "GIS links locations to attributes and analyses relationships; a map is only one output." }, { wrong: "A raster stores roads as lines.", right: "Raster stores grid cells; roads as lines are in the vector model." }],
    boardAnswer: { q: "Differentiate between vector and raster data in GIS.", marks: 3, points: ["Vector: points, lines, polygons with coordinates", "Raster: grid of cells with values", "Vector suits boundaries and roads; raster suits imagery and elevation", "Raster file size depends on resolution"] },
    mnemonic: { en: "Vector = Vertices, Raster = Rows and columns.", hi: "वेक्टर = शीर्ष बिंदु; रास्टर = पंक्ति-स्तंभ।" },
    draw: "Layers stacked: roads, rivers, land use and an overlay result",
  },
];
