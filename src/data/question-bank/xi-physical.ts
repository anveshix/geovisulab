import type { BankQuestion } from "../question-bank";
import { ar, cs, mcq } from "./helpers";

/** Class XI — Fundamentals of Physical Geography. 8 items per chapter: recall → apply → HOTS, MCQ + assertion-reason + case. */
export const XI_PHYSICAL_Q: BankQuestion[] = [
  // ───────── Ch1 Geography as a Discipline
  mcq("c11-phys-ch1", 1, "Who is associated with the 'regional' approach in geography?", ["Alexander von Humboldt", "Carl Ritter", "Ptolemy", "Eratosthenes"], 1, "Carl Ritter developed the regional approach; Humboldt is linked with the systematic approach."),
  mcq("c11-phys-ch1", 1, "Who coined the term 'geography' and measured the circumference of the Earth?", ["Herodotus", "Strabo", "Eratosthenes", "Ptolemy"], 2, "Eratosthenes, a Greek scholar, coined 'geographika' and estimated Earth's circumference."),
  mcq("c11-phys-ch1", 2, "Studying the distribution of soils across the whole world, one soil type at a time, is an example of:", ["Regional geography", "Systematic geography", "Idiographic study of a single place", "Historical geography"], 1, "Taking one element (soil) and studying it everywhere is the systematic approach."),
  mcq("c11-phys-ch1", 1, "Griffith Taylor's 'stop and go determinism' is also called:", ["Possibilism", "Neo-determinism", "Environmental determinism", "Cultural determinism"], 1, "Taylor's balanced view between determinism and possibilism is neo-determinism."),
  mcq("c11-phys-ch1", 2, "Which technology gives the precise location of a point on the Earth using satellites?", ["GIS", "Remote sensing", "GPS", "Cartography"], 2, "GPS (Global Positioning System) uses satellite signals to fix position; GIS stores and analyses spatial data."),
  ar("c11-phys-ch1", 2, "Geography is called an integrating discipline.", "It studies the interrelationships between physical and human phenomena in space.", 0, "Both are true and R explains A: geography synthesises natural and social phenomena through spatial relationships."),
  ar("c11-phys-ch1", 3, "Possibilism holds that humans are passive victims of the environment.", "The environment offers possibilities, but humans choose among them.", 3, "A is false (that is determinism); R correctly states possibilism."),
  cs("c11-phys-ch1", 3, "A student studies why rice dominates in West Bengal and wheat in Punjab by relating rainfall, soil, temperature and irrigation in each state.", "This is an example of which approach?", ["Systematic approach", "Regional approach", "Quantitative revolution", "Behavioural approach"], 1, "Many elements are studied together in defined regions: regional approach (Ritter)."),

  // ───────── Ch2 Origin and Evolution of the Earth
  mcq("c11-phys-ch2", 1, "Which theory is currently the most widely accepted explanation for the origin of the universe?", ["Steady State theory", "Big Bang theory", "Planetesimal hypothesis", "Tidal hypothesis"], 1, "The Big Bang theory is supported by the observed expansion of the universe (Hubble, 1920)."),
  mcq("c11-phys-ch2", 1, "The age of the Earth is estimated at about:", ["1.5 billion years", "4.6 billion years", "13.7 billion years", "460 million years"], 1, "Earth is about 4.6 billion years old; the universe is about 13.7 billion years old."),
  mcq("c11-phys-ch2", 2, "Which gases were mainly lost from Earth's primordial atmosphere?", ["Nitrogen and oxygen", "Carbon dioxide and methane", "Hydrogen and helium", "Water vapour and ammonia"], 2, "Solar winds stripped the light gases hydrogen and helium."),
  mcq("c11-phys-ch2", 2, "The oxygen content of Earth's atmosphere increased mainly due to:", ["Volcanic eruptions", "Photosynthesis", "Degassing", "Cosmic rays"], 1, "Photosynthesis by early life released free oxygen."),
  mcq("c11-phys-ch2", 2, "Which is NOT a terrestrial planet?", ["Mars", "Venus", "Neptune", "Mercury"], 2, "Neptune is a Jovian (gas giant) planet."),
  mcq("c11-phys-ch2", 3, "The most widely accepted theory of the origin of the Moon holds that it formed:", ["From the Pacific basin splitting away", "As an independent planet captured by Earth", "From debris of a giant impact between Earth and a Mars-sized body", "From the Sun's tidal pull"], 2, "The 'giant impact' ('Big Splat') theory: a Mars-sized body hit the young Earth and debris formed the Moon."),
  ar("c11-phys-ch2", 2, "The inner planets are rocky while the outer planets are mostly gaseous.", "Solar winds were stronger near the Sun and blew away light gases from the inner planets.", 0, "R explains A: inner planets formed in the hot zone, so light gases escaped; outer planets formed farther away and bigger."),
  cs("c11-phys-ch2", 3, "Early Earth was so hot that heavy materials such as iron sank towards the centre while lighter materials rose towards the surface.", "This process is called:", ["Degassing", "Differentiation", "Subduction", "Isostasy"], 1, "Separation into layers by density is differentiation."),

  // ───────── Ch3 Interior of the Earth
  mcq("c11-phys-ch3", 1, "The boundary between the crust and the mantle is called the:", ["Gutenberg discontinuity", "Mohorovičić discontinuity", "Lehmann discontinuity", "Conrad discontinuity"], 1, "The Moho separates crust and mantle."),
  mcq("c11-phys-ch3", 1, "Which seismic waves cannot pass through liquids?", ["P-waves", "S-waves", "Surface waves only", "Both P and S"], 1, "S-waves are transverse and need a rigid medium."),
  mcq("c11-phys-ch3", 2, "The P-wave shadow zone on the Earth's surface lies between:", ["0° and 105°", "105° and 145°", "145° and 180°", "90° and 120°"], 1, "P-waves bend at the core and are absent from 105° to 145°."),
  mcq("c11-phys-ch3", 2, "The core of the Earth is mainly composed of:", ["Silica and alumina", "Silica and magnesium", "Nickel and iron", "Granite and basalt"], 2, "Core = nife (nickel + iron)."),
  mcq("c11-phys-ch3", 1, "The point on the surface directly above the focus of an earthquake is the:", ["Hypocentre", "Epicentre", "Seismic node", "Isoseismal"], 1, "The epicentre is the first surface point to experience the shock."),
  mcq("c11-phys-ch3", 3, "That S-waves do not reach the opposite side of the Earth shows that:", ["The mantle is liquid", "Part of the core is liquid", "The crust is thin", "The inner core is gaseous"], 1, "S-waves vanish beyond 105° because the outer core is liquid."),
  ar("c11-phys-ch3", 2, "S-waves do not pass through the outer core.", "The outer core is in a liquid state and liquids cannot transmit shear (transverse) waves.", 0, "Both true; R is the reason S-waves are stopped."),
  cs("c11-phys-ch3", 3, "Seismograph stations 120° from an epicentre record no P-waves and no S-waves.", "Which statement explains this?", ["The station lies in the overlapping shadow zone of P and S waves", "The station is on the ocean floor", "Surface waves cancelled them", "The crust is too thick there"], 0, "Between 105° and 145° neither P nor S arrives directly: P bends, S is blocked."),

  // ───────── Ch4 Distribution of Oceans and Continents
  mcq("c11-phys-ch4", 1, "The supercontinent Pangaea was proposed by:", ["Harry Hess", "Alfred Wegener", "Arthur Holmes", "Edward Bullard"], 1, "Alfred Wegener proposed continental drift in 1912."),
  mcq("c11-phys-ch4", 1, "Sea-floor spreading was proposed by:", ["Harry Hess", "Alfred Wegener", "Vine and Matthews", "W. J. Morgan"], 0, "Harry Hess (1961). Vine–Matthews gave the magnetic stripe evidence."),
  mcq("c11-phys-ch4", 2, "Which type of plate boundary is found at mid-oceanic ridges?", ["Convergent", "Divergent", "Transform", "Collision"], 1, "New crust forms where plates move apart."),
  mcq("c11-phys-ch4", 2, "The Himalaya were formed by the convergence of:", ["Pacific and Eurasian plates", "Indian and Eurasian plates", "African and Eurasian plates", "Antarctic and Indian plates"], 1, "Continental–continental convergence of the Indian and Eurasian plates."),
  mcq("c11-phys-ch4", 2, "Which is evidence for continental drift?", ["Tillite deposits in India and South Africa", "Volcanoes in Japan", "Monsoon winds", "Ocean tides"], 0, "Glacial tillite in Gondwana lands implies they were once joined."),
  mcq("c11-phys-ch4", 3, "In the ocean floor, rocks become progressively older:", ["Towards the ridge", "Away from the ridge", "In trenches only", "Randomly"], 1, "New crust forms at the ridge and moves away, so age increases outwards."),
  ar("c11-phys-ch4", 3, "The Deccan Traps are a result of the Indian plate crossing a hotspot.", "India moved north over the Réunion hotspot about 60 million years ago, causing massive basalt eruptions.", 0, "Both true and R explains A."),
  cs("c11-phys-ch4", 3, "Along the San Andreas Fault in California, two plates slide horizontally past each other, neither creating nor destroying crust.", "This boundary is a:", ["Divergent boundary", "Convergent boundary", "Transform boundary", "Subduction boundary"], 2, "Plates sliding past one another along a fault: transform boundary."),

  // ───────── Ch5 Geomorphic Processes
  mcq("c11-phys-ch5", 1, "Which of the following is an endogenic process?", ["Weathering", "Erosion", "Volcanism", "Deposition"], 2, "Volcanism and diastrophism arise from Earth's interior."),
  mcq("c11-phys-ch5", 1, "The slow, downward movement of soil on slopes is called:", ["Landslide", "Soil creep", "Rockfall", "Debris avalanche"], 1, "Soil creep is among the slowest mass movements."),
  mcq("c11-phys-ch5", 2, "Chemical weathering is most active in:", ["Hot and dry regions", "Hot and humid regions", "Cold and dry regions", "High mountains with no vegetation"], 1, "Moisture and heat accelerate chemical reactions."),
  mcq("c11-phys-ch5", 2, "Carbonation is most effective on:", ["Granite", "Basalt", "Limestone", "Quartzite"], 2, "Carbonic acid dissolves calcium carbonate, so limestone is attacked."),
  mcq("c11-phys-ch5", 2, "Exfoliation is mainly produced by:", ["Chemical solution", "Repeated heating and cooling or unloading", "River erosion", "Wave action"], 1, "Rock sheets peel off due to temperature changes or release of pressure."),
  mcq("c11-phys-ch5", 3, "Which factor is NOT among the five factors of soil formation?", ["Parent material", "Climate", "Plate boundary type", "Time"], 2, "Factors: parent material, relief, climate, organisms, time."),
  ar("c11-phys-ch5", 3, "Weathering is not the same as erosion.", "Weathering needs no transporting agent while erosion involves removal by moving agents.", 0, "Both true; R is exactly the distinction."),
  cs("c11-phys-ch5", 3, "After a heavy monsoon, a saturated hillside in the Himalayas suddenly slid downslope as a mass of mixed soil and rock.", "This is best described as:", ["Soil creep", "Solifluction", "Landslide / debris slide", "Exfoliation"], 2, "Rapid movement of mixed material down a slope is a landslide (debris slide)."),

  // ───────── Ch6 Landforms and their Evolution
  mcq("c11-phys-ch6", 1, "A U-shaped valley is the work of:", ["A river", "A glacier", "Wind", "Waves"], 1, "Glaciers widen and deepen valleys to a U-shape."),
  mcq("c11-phys-ch6", 1, "Crescent-shaped sand dunes formed by wind are called:", ["Seif", "Barchans", "Yardangs", "Drumlins"], 1, "Barchans are crescent-shaped with horns pointing downwind."),
  mcq("c11-phys-ch6", 2, "Stalactites hang from the roof of caves in:", ["Granite regions", "Limestone regions", "Basalt regions", "Sandstone deserts"], 1, "Dripping lime-rich water deposits calcite in karst caves."),
  mcq("c11-phys-ch6", 2, "Oxbow lakes are typical of the river's:", ["Youthful stage", "Old stage", "Glacial stage", "Source region"], 1, "Meanders get cut off in the flat lower course."),
  mcq("c11-phys-ch6", 2, "A ridge sharpened between two cirques is called:", ["Horn", "Arête", "Esker", "Moraine"], 1, "An arête is a knife-edge ridge between cirques."),
  mcq("c11-phys-ch6", 3, "A river entering a sea and depositing sediment in a fan, with low tidal action, builds:", ["An estuary", "A delta", "A fjord", "A spit"], 1, "Deltas form where deposition exceeds removal."),
  ar("c11-phys-ch6", 3, "Waterfalls and gorges are found in the upper course of rivers.", "Rivers have steep gradient and high erosive power in their youthful stage.", 0, "Both true; R explains A."),
  cs("c11-phys-ch6", 3, "A coastal headland has been cut by waves into a cave, then an arch; when the arch collapsed a rock pillar remained offshore.", "The pillar is called a:", ["Spit", "Stack", "Tombolo", "Lagoon"], 1, "The isolated pillar left after an arch collapses is a sea stack."),

  // ───────── Ch7 Composition and Structure of Atmosphere
  mcq("c11-phys-ch7", 1, "The most abundant gas in dry air is:", ["Oxygen", "Nitrogen", "Argon", "Carbon dioxide"], 1, "Nitrogen makes up about 78%."),
  mcq("c11-phys-ch7", 1, "The ozone layer lies in the:", ["Troposphere", "Stratosphere", "Mesosphere", "Exosphere"], 1, "Stratospheric ozone absorbs UV radiation."),
  mcq("c11-phys-ch7", 2, "The layer that reflects radio waves back to Earth is the:", ["Ionosphere", "Tropopause", "Ozonosphere", "Stratopause"], 0, "Charged particles in the ionosphere reflect radio waves."),
  mcq("c11-phys-ch7", 2, "In the troposphere, temperature decreases with height at roughly:", ["0.65 °C per km", "6.5 °C per km", "65 °C per km", "It increases"], 1, "Normal lapse rate: 6.5 °C per km (1 °C per 165 m)."),
  mcq("c11-phys-ch7", 2, "The troposphere is deepest over:", ["The poles", "The equator", "30° latitudes", "The Tropic of Cancer only"], 1, "Strong convection raises the tropopause to about 18 km at the equator."),
  mcq("c11-phys-ch7", 3, "Temperature rises with height in the stratosphere because:", ["It is closer to the Sun", "Ozone absorbs ultraviolet radiation", "Winds are stronger", "Water vapour is abundant"], 1, "UV absorption by ozone heats this layer."),
  ar("c11-phys-ch7", 2, "Almost all weather phenomena occur in the troposphere.", "The troposphere contains nearly all the water vapour and dust.", 0, "Both true; clouds need moisture and condensation nuclei, so R explains A."),
  cs("c11-phys-ch7", 3, "A radiosonde balloon records temperature falling steadily to −55 °C at about 12 km, then starting to rise.", "At that height the balloon crosses the:", ["Mesopause", "Tropopause", "Stratopause", "Ionosphere"], 1, "The tropopause marks the end of the temperature fall and the start of the stratosphere."),

  // ───────── Ch8 Solar Radiation, Heat Balance and Temperature
  mcq("c11-phys-ch8", 1, "The percentage of insolation reflected back to space is the Earth's:", ["Albedo", "Lapse rate", "Insolation", "Terrestrial radiation"], 0, "Albedo of Earth is about 35%."),
  mcq("c11-phys-ch8", 1, "Earth is nearest to the Sun on:", ["4 July (aphelion)", "3 January (perihelion)", "21 June", "21 March"], 1, "Perihelion is around 3 January; aphelion around 4 July."),
  mcq("c11-phys-ch8", 2, "Of 100 units of insolation, how many are absorbed by the Earth's surface?", ["14", "34", "51", "35"], 2, "51 units reach and warm the surface; 14 are absorbed by the atmosphere."),
  mcq("c11-phys-ch8", 2, "Isotherms bend towards the pole over warm ocean currents because:", ["Warm currents raise temperature of nearby land", "Sea breezes always blow", "Land is cooler", "Currents are salty"], 0, "Warm water warms the air over it, shifting isotherms poleward."),
  mcq("c11-phys-ch8", 2, "Temperature inversion is most likely on:", ["Cloudy, windy nights", "Long, clear, calm winter nights", "Hot summer afternoons", "Stormy days"], 1, "Rapid surface cooling under clear, calm skies makes the ground colder than the air above."),
  mcq("c11-phys-ch8", 3, "Which surface has the highest albedo?", ["Dark soil", "Forest", "Fresh snow", "Ocean water"], 2, "Fresh snow reflects up to 80–90%."),
  ar("c11-phys-ch8", 3, "Earth's atmosphere is heated mainly from below.", "The atmosphere is largely transparent to short-wave solar radiation but absorbs long-wave terrestrial radiation.", 0, "Both true and R explains A."),
  cs("c11-phys-ch8", 3, "On a heat-budget diagram, 35 units are reflected, 17 units escape directly from the surface and the atmosphere radiates the rest to space.", "How many units does the atmosphere radiate to space so that the budget balances?", ["35", "48", "51", "65"], 1, "100 − 35 − 17 = 48."),

  // ───────── Ch9 Atmospheric Circulation and Weather Systems
  mcq("c11-phys-ch9", 1, "The equatorial belt of low pressure and calm is called the:", ["Horse latitudes", "Doldrums", "Roaring Forties", "Polar front"], 1, "Doldrums lie at the ITCZ."),
  mcq("c11-phys-ch9", 1, "In the northern hemisphere, moving air is deflected to the:", ["Left", "Right", "North", "East only"], 1, "Coriolis deflection: right in the north, left in the south (Ferrel's law)."),
  mcq("c11-phys-ch9", 2, "Trade winds blow from:", ["Subtropical highs towards the equator", "Equator towards the poles", "Poles to 60°", "60° to the equator"], 0, "Trades blow from the subtropical highs (~30°) towards the equatorial low."),
  mcq("c11-phys-ch9", 2, "The 'eye' of a tropical cyclone is characterised by:", ["Heaviest rain", "Strongest winds", "Calm, clear conditions", "Hail"], 2, "The eye is a calm, clear centre of subsiding air."),
  mcq("c11-phys-ch9", 2, "The Coriolis force is:", ["Maximum at the equator", "Zero at the equator, maximum at the poles", "Zero at the poles", "Constant everywhere"], 1, "Proportional to the sine of latitude."),
  mcq("c11-phys-ch9", 3, "Why is the Hadley cell's descending air at ~30° associated with deserts?", ["Descending air warms and dries", "Cold currents", "Mountains", "Monsoon winds"], 0, "Subsiding air is warmed adiabatically, suppressing cloud formation."),
  ar("c11-phys-ch9", 3, "Tropical cyclones rarely form within 5° of the equator.", "Coriolis force is almost zero near the equator, so air cannot spiral into a low.", 0, "Both true; R explains A."),
  cs("c11-phys-ch9", 3, "A cyclone map shows winds converging and spiralling anticlockwise into a low-pressure centre over the Bay of Bengal.", "In which hemisphere is this cyclone?", ["Southern hemisphere", "Northern hemisphere", "Cannot be determined", "Equator"], 1, "Anticlockwise inflow around a low is a northern-hemisphere pattern."),

  // ───────── Ch10 Water in the Atmosphere
  mcq("c11-phys-ch10", 1, "Relative humidity is the ratio of:", ["Vapour present to the vapour capacity at that temperature", "Rainfall to evaporation", "Air temperature to dew point", "Pressure to density"], 0, "RH = actual moisture ÷ capacity × 100."),
  mcq("c11-phys-ch10", 1, "The temperature at which air becomes saturated is the:", ["Freezing point", "Dew point", "Boiling point", "Condensation nucleus"], 1, "Cooling to the dew point gives RH = 100%."),
  mcq("c11-phys-ch10", 2, "Rain on the windward side of a mountain and dryness on the leeward side is:", ["Convectional rainfall", "Cyclonic rainfall", "Orographic rainfall with a rain-shadow", "Frontal rainfall"], 2, "Air loses moisture as it rises on the windward side."),
  mcq("c11-phys-ch10", 2, "High, thin, feathery clouds are:", ["Cumulus", "Stratus", "Cirrus", "Nimbostratus"], 2, "Cirrus are high-level ice-crystal clouds."),
  mcq("c11-phys-ch10", 2, "Which of the following is NOT a form of precipitation?", ["Hail", "Sleet", "Dew", "Snow"], 2, "Dew is condensation on surfaces, not precipitation."),
  mcq("c11-phys-ch10", 3, "A parcel at 30 °C with dew point 18 °C rises. Roughly at what height will a cloud form? (cloud base ≈ 125 m × (T − Td))", ["500 m", "1,500 m", "5,000 m", "150 m"], 1, "125 × 12 = 1,500 m."),
  ar("c11-phys-ch10", 3, "Convectional rainfall is typical of equatorial regions in the afternoon.", "Intense surface heating makes warm moist air rise, cool and condense.", 0, "Both true and R explains A."),
  cs("c11-phys-ch10", 3, "Clear winter nights in north India often bring morning fog when the air near the ground is cooled below its dew point.", "This type of fog is formed by:", ["Rising air", "Radiational cooling to the dew point", "Warm ocean water", "Frontal lifting"], 1, "Ground-level cooling reduces temperature to the dew point and vapour condenses: radiation fog."),

  // ───────── Ch11 World Climate and Climate Change
  mcq("c11-phys-ch11", 1, "The Köppen classification is based on:", ["Pressure and winds", "Temperature, precipitation and natural vegetation", "Ocean currents", "Soil type"], 1, "Köppen used monthly temperature and rainfall, validated by vegetation."),
  mcq("c11-phys-ch11", 1, "In Köppen's scheme, group 'B' stands for:", ["Tropical humid", "Dry climates", "Cold snow-forest", "Polar"], 1, "A tropical, B dry, C warm temperate, D cold snow-forest, E polar, H highland."),
  mcq("c11-phys-ch11", 2, "Tropical savanna (Aw) has:", ["Rain throughout the year", "Wet summer and dry winter", "Dry summer and wet winter", "No rain"], 1, "'w' marks a dry winter."),
  mcq("c11-phys-ch11", 2, "Which cycles are linked to long-term climate change due to Earth's orbit?", ["Hadley cycles", "Milankovitch cycles", "Coriolis cycles", "Saros cycles"], 1, "Eccentricity, obliquity and precession vary insolation."),
  mcq("c11-phys-ch11", 2, "Which gas is the largest contributor to human-driven global warming?", ["Oxygen", "Carbon dioxide", "Nitrogen", "Argon"], 1, "Burning fossil fuels increases CO2."),
  mcq("c11-phys-ch11", 3, "A Mediterranean climate (Cs) is characterised by:", ["Hot dry summer, mild wet winter", "Cool wet summer, dry winter", "Rain throughout the year", "Extremely cold winters, no rain"], 0, "'s' denotes a dry summer."),
  ar("c11-phys-ch11", 3, "Climate is different from weather.", "Climate describes average conditions over a long period, usually 30 years or more.", 0, "Both true; R explains A."),
  cs("c11-phys-ch11", 3, "A station records every month above 18 °C, rainfall 2,500 mm spread across all months, and dense evergreen forest.", "Its Köppen type is most likely:", ["Af", "Aw", "BWh", "Cfb"], 0, "Af: tropical wet (rainforest), with no dry month."),

  // ───────── Ch12 Water (Oceans)
  mcq("c11-phys-ch12", 1, "The average salinity of ocean water is about:", ["3.5 ppt", "35 ppt", "350 ppt", "0.35 ppt"], 1, "35 parts per thousand (3.5%)."),
  mcq("c11-phys-ch12", 1, "The shallow, gently sloping extension of a continent under the sea is the:", ["Continental slope", "Continental shelf", "Abyssal plain", "Trench"], 1, "The continental shelf; the richest fishing ground."),
  mcq("c11-phys-ch12", 2, "The deepest parts of the oceans are the:", ["Ridges", "Trenches", "Guyots", "Seamounts"], 1, "Trenches, such as the Mariana, are the deepest."),
  mcq("c11-phys-ch12", 2, "Flat-topped submerged volcanic mountains are called:", ["Seamounts", "Guyots", "Atolls", "Spits"], 1, "Guyots have been flattened by erosion at the surface and later submerged."),
  mcq("c11-phys-ch12", 2, "Surface salinity is generally highest around:", ["The equator", "20°–30° latitudes", "The poles", "River mouths"], 1, "Subtropics: high evaporation and low rain."),
  mcq("c11-phys-ch12", 3, "The layer in which temperature drops rapidly with depth in oceans is the:", ["Halocline", "Thermocline", "Tropopause", "Photic zone"], 1, "The thermocline lies between 100 m and 400 m."),
  ar("c11-phys-ch12", 3, "Salinity is lower in the Baltic Sea than in the Red Sea.", "The Baltic receives large freshwater inflow and has low evaporation.", 0, "Both true; R explains A."),
  cs("c11-phys-ch12", 3, "A depth profile shows a gentle slope to 150 m, then a steep slope to 3,000 m, then a flat plain to 5,500 m before dropping to 10,000 m.", "The 150 m–3,000 m section is the:", ["Continental shelf", "Continental slope", "Abyssal plain", "Mid-oceanic ridge"], 1, "A steep drop after the shelf edge is the continental slope."),

  // ───────── Ch13 Movements of Ocean Water
  mcq("c11-phys-ch13", 1, "Spring tides occur when:", ["The Moon is at first quarter", "Sun, Earth and Moon are aligned", "The Moon is in apogee only", "There is a solar eclipse only"], 1, "New and full moon bring the Sun and Moon pulling in line."),
  mcq("c11-phys-ch13", 1, "The Gulf Stream is a:", ["Cold current of the Pacific", "Warm current of the Atlantic", "Cold current of the Atlantic", "Warm current of the Indian Ocean"], 1, "It carries warm water to north-west Europe."),
  mcq("c11-phys-ch13", 2, "Which is a cold ocean current?", ["Kuroshio", "Gulf Stream", "Peru (Humboldt)", "Brazil Current"], 2, "Peru (Humboldt) is cold; the rest are warm."),
  mcq("c11-phys-ch13", 2, "Ocean currents in the northern hemisphere form gyres that move:", ["Anticlockwise", "Clockwise", "Randomly", "Northward only"], 1, "Clockwise in the north, anticlockwise in the south."),
  mcq("c11-phys-ch13", 2, "The time interval between two successive high tides at a place is about:", ["6 hours", "12 hours 26 minutes", "24 hours", "18 hours"], 1, "Because the Moon moves on in its orbit."),
  mcq("c11-phys-ch13", 3, "Which port benefits from very high tidal range?", ["Bay of Fundy ports", "Mediterranean ports", "Great Lakes ports", "Red Sea ports"], 0, "The Bay of Fundy has the world's highest tides."),
  ar("c11-phys-ch13", 3, "Tidal range is greatest at new moon and full moon.", "At these times the Sun and Moon's gravity act together along the same line.", 0, "Both true; R explains A."),
  cs("c11-phys-ch13", 3, "Fishermen on the Grand Banks off Newfoundland report huge catches where the warm Gulf Stream meets the cold Labrador Current.", "Why is this area rich in fish?", ["Plankton thrives where warm and cold waters mix", "Salinity is lowest", "No storms", "Shallow waters are a trench"], 0, "Mixing brings nutrients up, supporting plankton and fish."),

  // ───────── Ch14 Biodiversity and Conservation
  mcq("c11-phys-ch14", 1, "Which is NOT a level of biodiversity?", ["Genetic", "Species", "Ecosystem", "Atmospheric"], 3, "Biodiversity operates at gene, species and ecosystem levels."),
  mcq("c11-phys-ch14", 1, "The concept of biodiversity hotspots was introduced by:", ["Norman Myers", "Charles Darwin", "E. O. Wilson", "Rachel Carson"], 0, "Norman Myers in 1988."),
  mcq("c11-phys-ch14", 2, "How many biodiversity hotspots does India share?", ["2", "4", "8", "12"], 1, "Himalaya, Indo-Burma, Western Ghats & Sri Lanka, Sundaland (Nicobar)."),
  mcq("c11-phys-ch14", 2, "Conserving species in zoos and seed banks is called:", ["In situ conservation", "Ex situ conservation", "Sustainable yield", "Habitat restoration"], 1, "Off-site conservation."),
  mcq("c11-phys-ch14", 2, "The Rio Earth Summit of 1992 produced the:", ["Kyoto Protocol", "Convention on Biological Diversity", "Ramsar Convention", "Montreal Protocol"], 1, "CBD was opened for signature at Rio in 1992."),
  mcq("c11-phys-ch14", 3, "Which threat is considered the single largest cause of species loss worldwide?", ["Habitat destruction", "Natural volcanic eruptions", "Tides", "Meteors"], 0, "Habitat loss and fragmentation."),
  ar("c11-phys-ch14", 3, "Tropical regions have higher biodiversity than polar regions.", "Warm, stable climates with plentiful moisture and sunlight support more niches.", 0, "Both true; R explains A."),
  cs("c11-phys-ch14", 3, "A reserve has a strictly protected core, a buffer zone where limited research and tourism are allowed, and a transition zone with local communities.", "This design describes a:", ["National park", "Wildlife sanctuary", "Biosphere reserve", "Zoo"], 2, "The zonation of core, buffer and transition is characteristic of biosphere reserves."),
];
