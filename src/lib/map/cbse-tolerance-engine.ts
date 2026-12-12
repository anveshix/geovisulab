/**
 * CBSE Map Work Precision Engine & Error Feedback Mathematics
 * Standard Paper Map Scale: 1:15,000,000 (1 cm = 150 km; 1 mm = 15 km)
 * Official CBSE Board Marking Stencil Tolerance: ±1.5 mm (±22.5 km at 1:15M; or ~50-60 km with 1:40M atlas projection)
 */

export const CBSE_MAP_SCALES = {
  BOARD_EXAM_SHEET: 15000000, // 1:15,000,000 standard printed CBSE board outline sheet
  PRACTICE_ATLAS: 25000000,    // 1:25,000,000 standard NCERT atlas outline
};

export const CBSE_MARKING_RULES = {
  MAX_FULL_MARKS_MM: 1.5,       // Within ±1.5 mm stencil radius -> Full 1.0 Mark (0.5 Locating + 0.5 Labeling)
  MAX_BORDERLINE_MM: 3.0,       // 1.51 - 3.0 mm -> Borderline Partial 0.5 Mark (Examiner discretion)
  OUT_OF_BOUNDS_MM: 3.0,        // > 3.0 mm -> Out of tolerance circle (0.0 Marks)
  KM_PER_MM_BOARD: 15.0,        // At 1:15,000,000, 1 mm on paper = 15 km in reality
};

export interface CbseMarkingEvaluation {
  status: "FULL_MARKS" | "BORDERLINE" | "OUT_OF_TOLERANCE";
  marksAwarded: number;          // 1.0 | 0.5 | 0.0
  maxMarks: number;              // 1.0
  locatingScore: number;         // 0.5 | 0.25 | 0.0
  identifyingScore: number;      // 0.5
  errorDistanceKm: number;       // Radial distance in km
  errorOffsetMm: number;         // Calculated deviation on board outline map (mm)
  toleranceMm: number;           // Permissible tolerance (1.5 mm)
  verdictTitleEn: string;
  verdictTitleHi: string;
  verdictFeedbackEn: string;
  verdictFeedbackHi: string;
  directionCorrection: string;   // e.g. "Shift 32 km to the North-East"
  evaluatorGuideline: string;    // Official marking scheme instruction
}

/**
 * Great-circle distance between two geographic coordinates using the Haversine formula
 */
export function calculateHaversineDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's mean radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const radLat1 = (lat1 * Math.PI) / 180;
  const radLat2 = (lat2 * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(radLat1) *
      Math.cos(radLat2) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

/**
 * Convert real-world distance (km) to paper map millimeters at given scale
 */
export function calculateMapErrorMm(
  distanceKm: number,
  scaleDenominator = CBSE_MAP_SCALES.BOARD_EXAM_SHEET
): number {
  // distance in mm = (distanceKm * 1,000,000 mm/km) / scaleDenominator
  const mm = (distanceKm * 1000000) / scaleDenominator;
  return Math.round(mm * 100) / 100;
}

/**
 * Calculate directional offset and corrective guidance
 */
export function getCorrectiveDirectionHint(
  userLat: number,
  userLng: number,
  targetLat: number,
  targetLng: number
): { cardinal: string; hintEn: string; hintHi: string } {
  const dLat = targetLat - userLat;
  const dLng = targetLng - userLng;

  let latDir = "";
  if (Math.abs(dLat) > 0.15) {
    latDir = dLat > 0 ? "North" : "South";
  }

  let lngDir = "";
  if (Math.abs(dLng) > 0.15) {
    lngDir = dLng > 0 ? "East" : "West";
  }

  const cardinal = [latDir, lngDir].filter(Boolean).join("-") || "Exact";

  const hintEn = cardinal === "Exact"
    ? "Direct bullseye on target!"
    : `Shift point ${cardinal.toUpperCase()} towards the correct geographic feature.`;

  const hiDirections: Record<string, string> = {
    North: "उत्तर",
    South: "दक्षिण",
    East: "पूर्व",
    West: "पश्चिम",
    "North-East": "उत्तर-पूर्व (ईशान)",
    "North-West": "उत्तर-पश्चिम (वायव्य)",
    "South-East": "दक्षिण-पूर्व (आग्नेय)",
    "South-West": "दक्षिण-पश्चिम (नैऋत्य)",
    Exact: "सटीक लक्ष्य!",
  };

  const hintHi = cardinal === "Exact"
    ? "सटीक केंद्र बिंदु पर स्थित!"
    : `बिंदु को ${hiDirections[cardinal] || cardinal} दिशा में स्थानांतरित करें।`;

  return { cardinal, hintEn, hintHi };
}

/**
 * Official CBSE Marking Scheme Stencil Evaluation
 * Clause: A placement within ±1.5 mm tolerance template is marked full 1 mark.
 * Partial 0.5 mark is awarded if labeling is correct but pinpoint is borderline (1.51 - 3.0 mm).
 * Over 3.0 mm is treated as inaccurate location.
 */
export function evaluateCbseMarkingTolerance(
  errorDistanceKm: number,
  scaleDenominator = CBSE_MAP_SCALES.BOARD_EXAM_SHEET
): CbseMarkingEvaluation {
  const errorOffsetMm = calculateMapErrorMm(errorDistanceKm, scaleDenominator);
  const toleranceMm = CBSE_MARKING_RULES.MAX_FULL_MARKS_MM;

  if (errorOffsetMm <= toleranceMm) {
    return {
      status: "FULL_MARKS",
      marksAwarded: 1.0,
      maxMarks: 1.0,
      locatingScore: 0.5,
      identifyingScore: 0.5,
      errorDistanceKm,
      errorOffsetMm,
      toleranceMm,
      verdictTitleEn: "🎯 CBSE Perfect Hit! Full 1.0 Mark",
      verdictTitleHi: "🎯 सटीक बोर्ड अंकन! पूर्ण 1.0 अंक",
      verdictFeedbackEn: `Placement is within CBSE ±1.5 mm tolerance template (actual error: ${errorOffsetMm} mm, ${errorDistanceKm} km). Full 0.5 for location + 0.5 for labeling awarded.`,
      verdictFeedbackHi: `बिंदु सीबीएसई ±1.5 मिमी मानक सीमा के भीतर है (विचलन: ${errorOffsetMm} मिमी, ${errorDistanceKm} किमी)। स्थिति के लिए 0.5 + सही नाम के लिए 0.5 अंक प्रदत्त।`,
      directionCorrection: "Within stencil target zone.",
      evaluatorGuideline: "CBSE Marking Scheme: Accurate location marked within template circle with appropriate conventional symbol. 1/1 Mark.",
    };
  } else if (errorOffsetMm <= CBSE_MARKING_RULES.MAX_BORDERLINE_MM) {
    return {
      status: "BORDERLINE",
      marksAwarded: 0.5,
      maxMarks: 1.0,
      locatingScore: 0.0,
      identifyingScore: 0.5,
      errorDistanceKm,
      errorOffsetMm,
      toleranceMm,
      verdictTitleEn: "⚠️ Borderline Placement! 0.5 Mark",
      verdictTitleHi: "⚠️ सीमावर्ती अंकन! 0.5 आंशिक अंक",
      verdictFeedbackEn: `Placement is slightly off template (${errorOffsetMm} mm vs 1.5 mm limit). Locating mark deducted; 0.5 awarded for correct identification/symbol.`,
      verdictFeedbackHi: `अंकन मानक सीमा से थोड़ा बाहर है (${errorOffsetMm} मिमी बनाम 1.5 मिमी)। स्थिति अंक काटा गया; सही पहचान के लिए 0.5 अंक दिया गया।`,
      directionCorrection: "Requires slight adjustment to enter official ±1.5 mm scoring stencil.",
      evaluatorGuideline: "CBSE Examiner Discretion: Location placed in adjacent district/zone. Labeling recognized, 0.5/1 awarded.",
    };
  } else {
    return {
      status: "OUT_OF_TOLERANCE",
      marksAwarded: 0.0,
      maxMarks: 1.0,
      locatingScore: 0.0,
      identifyingScore: 0.0,
      errorDistanceKm,
      errorOffsetMm,
      toleranceMm,
      verdictTitleEn: "❌ Out of Tolerance! 0.0 Marks",
      verdictTitleHi: "❌ मानक सीमा से बाहर! 0.0 अंक",
      verdictFeedbackEn: `Substantial geographic error (${errorOffsetMm} mm, ${errorDistanceKm} km off target). Exceeds maximum 3.0 mm examiner leeway.`,
      verdictFeedbackHi: `महत्वपूर्ण भौगोलिक त्रुटि (${errorOffsetMm} मिमी, ${errorDistanceKm} किमी दूर)। अधिकतम 3.0 मिमी सहिष्णुता सीमा से परे।`,
      directionCorrection: "Re-examine administrative district or physical landmark anchors.",
      evaluatorGuideline: "CBSE Marking Scheme: Inaccurate location outside evaluation grid. 0/1 Mark.",
    };
  }
}

/**
 * India Geographic Boundary Bounding Box for SVG Canvas Mapping
 */
export const INDIA_MAP_BOUNDS = {
  minLat: 7.5,   // South of Kanyakumari (8.08°N) and Indira Point (6.75°N)
  maxLat: 37.5,  // Indira Col, Ladakh (37.1°N)
  minLng: 68.0,  // Ghuar Mota, Kachchh, Gujarat (68.1°E)
  maxLng: 97.5,  // Kibithu, Arunachal Pradesh (97.4°E)
};

/**
 * Projects latitude/longitude to SVG pixel space for India map canvas
 */
export function projectIndiaToSvg(
  lat: number,
  lng: number,
  width: number,
  height: number,
  paddingPercent = 0.06
): [number, number] {
  const padX = width * paddingPercent;
  const padY = height * paddingPercent;
  const innerW = width - 2 * padX;
  const innerH = height - 2 * padY;

  const { minLat, maxLat, minLng, maxLng } = INDIA_MAP_BOUNDS;

  const normX = (lng - minLng) / (maxLng - minLng);
  const normY = (lat - minLat) / (maxLat - minLat);

  const x = padX + normX * innerW;
  const y = height - (padY + normY * innerH);

  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

/**
 * Unprojects SVG pixel coordinate back to geographic latitude/longitude
 */
export function unprojectSvgToIndia(
  x: number,
  y: number,
  width: number,
  height: number,
  paddingPercent = 0.06
): [number, number] {
  const padX = width * paddingPercent;
  const padY = height * paddingPercent;
  const innerW = width - 2 * padX;
  const innerH = height - 2 * padY;

  const { minLat, maxLat, minLng, maxLng } = INDIA_MAP_BOUNDS;

  const normX = Math.max(0, Math.min(1, (x - padX) / innerW));
  const normY = Math.max(0, Math.min(1, (height - padY - y) / innerH));

  const lng = minLng + normX * (maxLng - minLng);
  const lat = minLat + normY * (maxLat - minLat);

  return [Math.round(lat * 100) / 100, Math.round(lng * 100) / 100];
}

/**
 * World Geographic Bounding Box for SVG Canvas Mapping
 * Latitudes: -60° to +75° (covers all populated continents)
 * Longitudes: -180° to +180°
 */
export function projectWorldToSvg(
  lat: number,
  lng: number,
  width: number,
  height: number,
  paddingPercent = 0.08
): [number, number] {
  const padX = width * paddingPercent;
  const padY = height * 0.12;
  const innerW = width - 2 * padX;
  const innerH = height - 2 * padY;

  const minLat = -60;
  const maxLat = 75;
  const minLng = -180;
  const maxLng = 180;

  const normX = Math.max(0, Math.min(1, (lng - minLng) / (maxLng - minLng)));
  const normY = Math.max(0, Math.min(1, (lat - minLat) / (maxLat - minLat)));

  const x = padX + normX * innerW;
  const y = height - (padY + normY * innerH);

  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

/**
 * Unprojects SVG pixel coordinate back to World geographic latitude/longitude
 */
export function unprojectSvgToWorld(
  x: number,
  y: number,
  width: number,
  height: number,
  paddingPercent = 0.08
): [number, number] {
  const padX = width * paddingPercent;
  const padY = height * 0.12;
  const innerW = width - 2 * padX;
  const innerH = height - 2 * padY;

  const minLat = -60;
  const maxLat = 75;
  const minLng = -180;
  const maxLng = 180;

  const normX = Math.max(0, Math.min(1, (x - padX) / innerW));
  const normY = Math.max(0, Math.min(1, (height - padY - y) / innerH));

  const lng = minLng + normX * (maxLng - minLng);
  const lat = minLat + normY * (maxLat - minLat);

  return [Math.round(lat * 10) / 10, Math.round(lng * 10) / 10];
}

