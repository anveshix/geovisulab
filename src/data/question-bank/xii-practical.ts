import type { BankQuestion } from "../question-bank";
import { ar, cs, mcq } from "./helpers";

/** Class XII — Practical Work in Geography Part II. */
export const XII_PRACTICAL_Q: BankQuestion[] = [
  mcq("c12-prac-ch1-2", 1, "The middle value of an ordered series is the:", ["Mean", "Median", "Mode", "Range"], 1, "Median."),
  mcq("c12-prac-ch1-2", 1, "The most frequently occurring value is the:", ["Mean", "Median", "Mode", "Range"], 2, "Mode."),
  mcq("c12-prac-ch1-2", 2, "The mean of 2, 4, 6, 8, 10 is:", ["5", "6", "7", "30"], 1, "30 ÷ 5 = 6."),
  mcq("c12-prac-ch1-2", 2, "A choropleth map is best suited for showing:", ["Population density by district", "Total rail length", "Location of mines", "Ship routes"], 0, "Ratios and rates by area."),
  mcq("c12-prac-ch1-2", 2, "In a dot map, each dot:", ["Represents a fixed quantity", "Shows a city", "Is random", "Marks the capital"], 0, "A fixed unit value."),
  ar("c12-prac-ch1-2", 2, "Median is a better average when extreme values exist.", "Median is not affected by very large or very small values.", 0, "Both true."),
  ar("c12-prac-ch1-2", 3, "Raw totals should not be shown by choropleth maps.", "Large areas with small populations would appear misleadingly important.", 0, "Both true; use densities instead."),
  cs("c12-prac-ch1-2", 3, "Marks of five students: 40, 45, 45, 50, 120.", "Which average best represents the group?", ["Mean (60)", "Median (45)", "Range (80)", "Maximum"], 1, "Mean is pulled up by 120; median is 45."),
  mcq("c12-prac-ch6", 1, "GIS stands for:", ["Global Information System", "Geographic Information System", "Geometric Image Software", "Ground Imaging Survey"], 1, "Geographic Information System."),
  mcq("c12-prac-ch6", 1, "In the vector model, a river is represented as a:", ["Point", "Line", "Polygon", "Cell"], 1, "Linear feature."),
  mcq("c12-prac-ch6", 2, "A satellite image is an example of:", ["Vector data", "Raster data", "Attribute only", "Text data"], 1, "Grid of pixels."),
  mcq("c12-prac-ch6", 2, "A zone drawn at a fixed distance from a road is created by:", ["Overlay", "Buffer", "Classification", "Scaling"], 1, "Proximity analysis."),
  mcq("c12-prac-ch6", 2, "Attribute data in GIS describes:", ["Location only", "Characteristics of features", "Map scale", "Time zone"], 1, "Descriptive data about features."),
  ar("c12-prac-ch6", 2, "GIS is useful for disaster management.", "It can overlay hazard, population and road layers.", 0, "Both true."),
  ar("c12-prac-ch6", 3, "Raster data is appropriate for elevation surfaces.", "Elevation varies continuously and can be stored in grid cells.", 0, "Both true."),
  cs("c12-prac-ch6", 3, "A planner wants to find settlements within 2 km of a flood-prone river.", "Which GIS tool is needed?", ["Buffer analysis", "Dot map", "Mean", "Projection"], 0, "Buffer the river by 2 km and select settlements within."),
];
