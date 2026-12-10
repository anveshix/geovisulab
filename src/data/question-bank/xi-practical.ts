import type { BankQuestion } from "../question-bank";
import { ar, cs, mcq } from "./helpers";

/** Class XI — Practical Work in Geography. Calculation-heavy items with worked explanations. */
export const XI_PRACTICAL_Q: BankQuestion[] = [
  // ───────── Ch1-2 Maps and scale
  mcq("c11-prac-ch1-2", 1, "The representative fraction of '1 cm = 5 km' is:", ["1:50,000", "1:5,00,000", "1:5,000", "1:50,00,000"], 1, "5 km = 5,00,000 cm so RF = 1:5,00,000."),
  mcq("c11-prac-ch1-2", 1, "Which is a LARGE-scale map?", ["1:10,00,000", "1:2,50,000", "1:50,000", "1:1,00,00,000"], 2, "The smallest denominator is the largest scale."),
  mcq("c11-prac-ch1-2", 2, "On a map of RF 1:50,000, a distance of 6 cm on the map equals on the ground:", ["300 m", "3 km", "30 km", "0.3 km"], 1, "6 × 50,000 = 3,00,000 cm = 3 km."),
  mcq("c11-prac-ch1-2", 2, "A road is 12 km long on the ground. On a 1:2,00,000 map its length will be:", ["6 cm", "12 cm", "2.4 cm", "60 cm"], 0, "12 km = 12,00,000 cm ÷ 2,00,000 = 6 cm."),
  mcq("c11-prac-ch1-2", 1, "An instrument for measuring curved distances on maps is the:", ["Clinometer", "Opisometer", "Theodolite", "Protractor"], 1, "Opisometer (or thread)."),
  ar("c11-prac-ch1-2", 2, "A topographical sheet of 1:50,000 shows more detail than an atlas map of India.", "The topographical sheet covers a smaller area at a larger scale.", 0, "Both true and R explains A."),
  ar("c11-prac-ch1-2", 3, "The representative fraction has no unit.", "It is a ratio of two lengths measured in the same unit.", 0, "Both true; the units cancel."),
  cs("c11-prac-ch1-2", 3, "Two towns are 4.5 cm apart on a map whose statement scale is '1 cm = 10 km'.", "The actual distance and RF are:", ["45 km; 1:10,00,000", "4.5 km; 1:1,00,000", "45 km; 1:1,00,000", "450 km; 1:10,00,000"], 0, "4.5 × 10 = 45 km; 10 km = 10,00,000 cm so RF 1:10,00,000."),
  // ───────── Ch3 Lat long time
  mcq("c11-prac-ch3", 1, "The Earth rotates 360° in 24 hours, so 1° of longitude equals:", ["1 minute", "4 minutes", "15 minutes", "1 hour"], 1, "24 × 60 ÷ 360 = 4 minutes."),
  mcq("c11-prac-ch3", 1, "Indian Standard Time is ahead of GMT by:", ["4 h 30 min", "5 h", "5 h 30 min", "6 h"], 2, "82°30′E × 4 min = 5 h 30 min."),
  mcq("c11-prac-ch3", 2, "When it is 12 noon in Greenwich, time at 60°E is:", ["8 a.m.", "4 p.m.", "6 p.m.", "10 a.m."], 1, "60 × 4 = 240 min = 4 h, east so add: 4 p.m."),
  mcq("c11-prac-ch3", 2, "When it is 10 a.m. at 30°E, time at 15°W is:", ["7 a.m.", "8 a.m.", "12 noon", "1 p.m."], 0, "Difference 45° = 3 h; moving west subtract: 7 a.m."),
  mcq("c11-prac-ch3", 1, "The International Date Line roughly follows:", ["0°", "90°E", "180°", "23½°N"], 2, "The 180° meridian."),
  ar("c11-prac-ch3", 2, "Places to the east have an earlier time than places to the west.", "The Earth rotates from west to east.", 0, "Both true; the Sun reaches eastern places first."),
  ar("c11-prac-ch3", 3, "A traveller crossing the International Date Line from west to east adds one day to the calendar date.", "East of the line the date is one day earlier than west of it.", 3, "A is false: going east you step back one day (repeat a date). R is true."),
  cs("c11-prac-ch3", 3, "A flight leaves Delhi (82°30′E, IST) at 6:00 a.m. and flies 8 h to a city at 7°30′E (Western Europe).", "Local time there on arrival (ignore daylight saving):", ["1:00 p.m.", "9:00 a.m.", "10:00 a.m.", "6:00 a.m."], 1, "Longitude difference 75° = 5 h behind. Departure local at destination = 1:00 a.m.; add 8 h flight = 9:00 a.m."),
  // ───────── Ch4 Projections
  mcq("c11-prac-ch4", 1, "Mercator's projection is:", ["Equal-area", "Conformal", "Zenithal", "Conical"], 1, "Mercator is a conformal cylindrical projection."),
  mcq("c11-prac-ch4", 1, "On a conical projection with one standard parallel, true scale is along:", ["The equator", "The standard parallel", "The pole", "All meridians"], 1, "Only the standard parallel is correct."),
  mcq("c11-prac-ch4", 2, "Which projection is best for navigation charts?", ["Conical", "Mercator", "Polar zenithal", "Mollweide"], 1, "Straight lines are constant compass bearings."),
  mcq("c11-prac-ch4", 2, "In a Mercator map the area of Greenland looks as large as Africa because:", ["It is true to scale", "Scale increases with latitude", "Poles are shown", "Meridians converge"], 1, "Area exaggerates poleward."),
  mcq("c11-prac-ch4", 1, "A graticule is:", ["Scale bar", "Network of parallels and meridians", "Contour pattern", "Map legend"], 1, "The grid of latitudes and longitudes."),
  ar("c11-prac-ch4", 2, "Poles cannot be shown on Mercator's projection.", "The scale becomes infinite at 90° latitude.", 0, "Both true; the tangent function grows without limit."),
  ar("c11-prac-ch4", 3, "Conical projection suits countries with E–W extent in middle latitudes.", "The standard parallel runs E–W through them with minimum distortion.", 0, "Both true; R explains A."),
  cs("c11-prac-ch4", 3, "A cartographer must map Russia, which stretches widely east–west at 50–70°N.", "The most suitable choice is:", ["Mercator", "Conical with a standard parallel near 60°N", "Cylindrical equal-area", "Polar gnomonic"], 1, "Conical with a standard parallel through its middle limits distortion."),
  // ───────── Ch5 Toposheets
  mcq("c11-prac-ch5", 1, "Closely spaced contours indicate:", ["Gentle slope", "Steep slope", "Plain", "Plateau top"], 1, "Close contours mean steep slope."),
  mcq("c11-prac-ch5", 1, "Which Survey of India scale is used for toposheets?", ["1:1,000", "1:50,000", "1:5,00,00,000", "1:100"], 1, "1:50,000 is a standard toposheet scale."),
  mcq("c11-prac-ch5", 2, "Concentric closed contours with increasing values inward represent:", ["Depression", "Conical hill", "Valley", "Ridge"], 1, "Highest in the centre: hill."),
  mcq("c11-prac-ch5", 2, "V-shaped contours with the V pointing toward higher ground represent:", ["Spur", "Valley", "Plateau", "Cliff"], 1, "Valley (stream channel)."),
  mcq("c11-prac-ch5", 2, "In the toposheet number 53 H/12, the number 12 refers to the:", ["1:1 million sheet", "1:250,000 block", "1:50,000 sheet", "Contour interval"], 2, "Final number is the 1:50,000 sheet."),
  ar("c11-prac-ch5", 2, "A plateau is shown with contours close together on the sides and wide spaced on top.", "A plateau has steep edges and a wide flat summit.", 0, "Both true; R explains A."),
  ar("c11-prac-ch5", 3, "Contours never cross each other.", "Each contour joins points of a single height.", 0, "Both true; one point cannot have two heights."),
  cs("c11-prac-ch5", 3, "On a toposheet with a 20 m contour interval, contours are 1 cm apart on the north slope of a hill and 0.2 cm apart on the south slope.", "Which slope is steeper?", ["North", "South", "Equal", "Cannot say"], 1, "Same vertical interval over a smaller horizontal distance means a steeper gradient: the south slope."),
];
