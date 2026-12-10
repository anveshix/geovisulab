import type { BankQuestion } from "../question-bank";
import { ar, cs, mcq } from "./helpers";

/** Class XI — India: Physical Environment. 8 items per chapter. */
export const XI_INDIA_Q: BankQuestion[] = [
  // ───────── Ch1 Location
  mcq("c11-ind-ch1", 1, "The standard meridian of India is:", ["80°30′E", "82°30′E", "87°30′E", "77°E"], 1, "82°30′E (near Mirzapur) gives IST = GMT + 5 h 30 min."),
  mcq("c11-ind-ch1", 1, "The southernmost point of India is:", ["Kanyakumari", "Indira Point", "Rameswaram", "Minicoy"], 1, "Indira Point (6°45′N) in Great Nicobar is the southernmost point of the country."),
  mcq("c11-ind-ch1", 1, "How many Indian states does the Tropic of Cancer pass through?", ["6", "7", "8", "9"], 2, "Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram."),
  mcq("c11-ind-ch1", 2, "The time difference between Gujarat and Arunachal Pradesh is nearly 2 hours because of:", ["Latitudinal extent", "Longitudinal extent of about 30°", "Altitude", "The Tropic of Cancer"], 1, "30° × 4 min = 120 min."),
  mcq("c11-ind-ch1", 2, "Which strait separates India from Sri Lanka?", ["Malacca", "Palk", "Hormuz", "Sunda"], 1, "Palk Strait lies between Tamil Nadu and Sri Lanka."),
  ar("c11-ind-ch1", 2, "The Indian Ocean gives India a strategic central position.", "Sea routes connect Europe, Africa, West Asia, Southeast and East Asia through India's peninsula.", 0, "Both true; central position on the routes is why India is strategic."),
  ar("c11-ind-ch1", 3, "The Suez Canal reduced the sea distance between India and Europe.", "It links the Mediterranean Sea with the Arabian Sea directly.", 3, "R is false: Suez links the Mediterranean to the Red Sea; A is true."),
  cs("c11-ind-ch1", 3, "When it is 12 noon at 82°30′E, a city lies at 97°30′E.", "What is the local time there?", ["11:00 a.m.", "12:30 p.m.", "1:00 p.m.", "2:00 p.m."], 2, "Difference 15° × 4 = 60 min east, so 1:00 p.m."),
  // ───────── Ch2 Structure and physiography
  mcq("c11-ind-ch2", 1, "The highest peak of India is:", ["K2", "Kanchenjunga", "Nanda Devi", "Namcha Barwa"], 1, "Kanchenjunga (8,598 m) is the highest peak in India."),
  mcq("c11-ind-ch2", 1, "The outermost range of the Himalaya is:", ["Himadri", "Himachal", "Shiwalik", "Purvanchal"], 2, "Shiwaliks are the outermost, lowest range."),
  mcq("c11-ind-ch2", 1, "The longitudinal valleys between Lesser Himalaya and Shiwaliks are called:", ["Duns", "Bhabar", "Terai", "Kankar"], 0, "Duns (e.g., Dehradun)."),
  mcq("c11-ind-ch2", 2, "The old alluvium of the northern plains is called:", ["Khadar", "Bhangar", "Terai", "Bhabar"], 1, "Bhangar is old alluvium; Khadar is new."),
  mcq("c11-ind-ch2", 2, "Which is the only active volcano of India?", ["Barren Island", "Narcondam", "Deccan Trap", "Mount Abu"], 0, "Barren Island in the Andaman Sea."),
  ar("c11-ind-ch2", 2, "The Peninsular Plateau is rich in minerals.", "It is composed of ancient Archaean crystalline rocks.", 0, "Both true; ancient crystalline rocks host minerals like iron and manganese."),
  ar("c11-ind-ch2", 3, "The Western Ghats receive heavy rain on the windward side.", "They are lower and discontinuous compared with the Eastern Ghats.", 3, "R is false: Western Ghats are higher and continuous; A is true."),
  cs("c11-ind-ch2", 3, "A traveller crosses a pebble-strewn belt where streams vanish underground, then a marshy belt with dense forest and wildlife.", "These belts are respectively:", ["Terai and Bhabar", "Bhabar and Terai", "Khadar and Bhangar", "Duns and Shiwalik"], 1, "Bhabar (porous pebbles) comes first, then Terai where streams re-emerge."),
  // ───────── Ch3 Drainage
  mcq("c11-ind-ch3", 1, "The Ganga is formed at Devprayag by the confluence of:", ["Yamuna and Ghaghara", "Bhagirathi and Alaknanda", "Gandak and Kosi", "Son and Yamuna"], 1, "Bhagirathi + Alaknanda → Ganga."),
  mcq("c11-ind-ch3", 1, "The longest river of Peninsular India is:", ["Krishna", "Godavari", "Kaveri", "Mahanadi"], 1, "Godavari (1,465 km), the 'Dakshin Ganga'."),
  mcq("c11-ind-ch3", 1, "The 'Sorrow of Bihar' is the river:", ["Kosi", "Gandak", "Damodar", "Son"], 0, "Kosi shifts course and floods."),
  mcq("c11-ind-ch3", 2, "Which rivers flow west through rift valleys and form estuaries?", ["Mahanadi and Godavari", "Narmada and Tapi", "Krishna and Kaveri", "Ganga and Yamuna"], 1, "Narmada and Tapi."),
  mcq("c11-ind-ch3", 2, "The largest freshwater lake in India is:", ["Chilika", "Sambhar", "Wular", "Dal"], 2, "Wular (Jammu & Kashmir); Sambhar is the largest saline lake."),
  ar("c11-ind-ch3", 2, "Himalayan rivers are perennial.", "They are fed by both rainfall and snow-melt.", 0, "Both true; dual sources keep flow through the year."),
  ar("c11-ind-ch3", 3, "Narmada does not form a delta.", "It flows through a rift valley with a straight course and carries little silt.", 0, "Both true and R explains why: little alluvium and a rift-confined course."),
  cs("c11-ind-ch3", 3, "A river rises at Mansarovar, flows west through Ladakh, then through Pakistan to the Arabian Sea. Its tributaries include Jhelum, Chenab and Satluj.", "The river is:", ["Brahmaputra", "Ganga", "Indus", "Narmada"], 2, "It is the Indus system."),
  // ───────── Ch4 Climate and monsoon
  mcq("c11-ind-ch4", 1, "The Himalaya prevents which type of air from entering India in winter?", ["Hot maritime air", "Cold continental air from Central Asia", "Equatorial air", "Polar maritime air"], 1, "The mountain wall blocks cold dry Central Asian air."),
  mcq("c11-ind-ch4", 1, "Winter rain in northwest India comes from:", ["SW monsoon", "Western disturbances", "Cyclones of the Arabian Sea", "El Niño"], 1, "Western disturbances (from the Mediterranean) bring rain beneficial for wheat."),
  mcq("c11-ind-ch4", 1, "The place with the highest rainfall in India is:", ["Cherrapunji", "Mawsynram", "Agumbe", "Mahabaleshwar"], 1, "Mawsynram, Meghalaya."),
  mcq("c11-ind-ch4", 2, "Mango showers occur in:", ["Winter", "Pre-monsoon summer", "Retreating monsoon", "Monsoon"], 1, "They help ripening of mangoes in Kerala/Karnataka."),
  mcq("c11-ind-ch4", 2, "El Niño generally results in:", ["Heavier Indian monsoon", "Weak Indian monsoon and droughts", "No change", "Early retreat only"], 1, "El Niño is associated with deficient monsoon rainfall."),
  ar("c11-ind-ch4", 2, "The SW monsoon winds turn right after crossing the equator.", "The Coriolis force deflects winds to the right in the Northern hemisphere.", 0, "Both true; Coriolis deflection makes SE trades into SW winds."),
  ar("c11-ind-ch4", 3, "Coromandel coast gets most of its rain in October–December.", "It lies in the rain shadow of the SW monsoon and is struck by retreating NE monsoon.", 1, "Both true, but rain-shadow is not the main reason; the NE monsoon winds blowing from sea give the rain."),
  cs("c11-ind-ch4", 3, "In a year, monsoon onset is on 5 June at Kerala, rain is 30% below normal in July, and prices of pulses rise.", "A likely global cause is:", ["La Niña", "El Niño", "Polar vortex", "Western disturbance"], 1, "A deficient monsoon is typically linked with El Niño."),
  // ───────── Ch5 Natural vegetation
  mcq("c11-ind-ch5", 1, "Tropical evergreen forests receive rainfall of:", ["Less than 50 cm", "70–100 cm", "More than 200 cm", "100–120 cm only"], 2, "More than 200 cm and a short dry season."),
  mcq("c11-ind-ch5", 1, "Which tree is a characteristic of mangrove forests?", ["Teak", "Sundari", "Sal", "Deodar"], 1, "Sundari gives Sundarbans its name."),
  mcq("c11-ind-ch5", 1, "Largest area in India is covered by:", ["Evergreen forests", "Tropical deciduous forests", "Thorn forests", "Montane forests"], 1, "Monsoon deciduous forest is the most widespread."),
  mcq("c11-ind-ch5", 2, "Pneumatophores are:", ["Fruit-bearing organs", "Breathing roots", "Thorns", "Seed pods"], 1, "Mangrove roots rise above water to take in air."),
  mcq("c11-ind-ch5", 2, "Project Tiger was launched in:", ["1952", "1973", "1988", "2002"], 1, "Project Tiger was launched in 1973 with 9 tiger reserves."),
  ar("c11-ind-ch5", 2, "Thorn forests are found in Rajasthan and Gujarat.", "Rainfall in these areas is below 50 cm.", 0, "Both true; low rainfall explains thorny, xerophytic vegetation."),
  ar("c11-ind-ch5", 3, "Montane vegetation changes with altitude.", "Temperature decreases with height, like moving towards higher latitudes.", 0, "Both true; the altitudinal belts mimic latitudinal vegetation belts."),
  cs("c11-ind-ch5", 3, "A forest has trees such as babool and khejri with long roots, small leaves and thorns; annual rain is 30 cm.", "This forest is:", ["Tropical evergreen", "Moist deciduous", "Tropical thorn", "Mangrove"], 2, "Xerophytic adaptations → thorn and scrub forest."),
  // ───────── Ch6 Soils
  mcq("c11-ind-ch6", 1, "Which soil covers the largest area in India?", ["Black", "Alluvial", "Red", "Laterite"], 1, "Alluvial soil, about 40% of the area."),
  mcq("c11-ind-ch6", 1, "Black soil is also called:", ["Regur", "Khadar", "Bhangar", "Podzol"], 0, "Regur/black cotton soil."),
  mcq("c11-ind-ch6", 1, "The soil classification used in India is by:", ["FAO", "ICAR", "USDA only", "ISRO"], 1, "ICAR (Indian Council of Agricultural Research)."),
  mcq("c11-ind-ch6", 2, "Laterite soil is best suited for:", ["Wheat", "Cashew and coffee", "Cotton", "Jute"], 1, "Plantation crops tolerate acidic leached soil."),
  mcq("c11-ind-ch6", 2, "Gully erosion is characteristic of:", ["Chambal ravines", "Kerala backwaters", "Thar dunes", "Brahmaputra delta"], 0, "Chambal's bad-land ravines."),
  ar("c11-ind-ch6", 2, "Black soil is called self-ploughing.", "It develops deep cracks when dry and swells when wet.", 0, "Both true; cracks let surface soil fall in and mix."),
  ar("c11-ind-ch6", 3, "Laterite soils are poor in plant nutrients.", "Heavy rainfall causes leaching of silica and bases.", 0, "Both true; leaching is the reason."),
  cs("c11-ind-ch6", 3, "A farmer plants cotton in a region of Deccan lava where soil is dark, clayey, and cracks in summer.", "The soil is:", ["Laterite", "Alluvial", "Regur", "Desert"], 2, "Regur (black) soil from basalt."),
];
