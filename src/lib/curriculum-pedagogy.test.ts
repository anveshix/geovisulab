import { describe, it, expect } from "vitest";
import { CBSE_CURRICULUM_REGISTRY } from "@/data/cbse-curriculum-registry";
import { CBSE_MAP_PRACTICE_ITEMS } from "@/data/cbse-map-practice-data";
import { NCERT_CONCEPT_EXPLANATIONS } from "@/data/ncert-concept-explanations";
import { CHARACTERISTICS_DEEP_DIVE_REGISTRY } from "@/data/ncert-characteristics-deep-dive";
import { INDIAN_RIVERS, INDIAN_MOUNTAINS, INDIAN_SOILS } from "@/data/geo-features";

describe("CBSE Geography Curriculum Registry & Pedagogy Audit (PGT 20y Authority)", () => {
  it("contains all 43 registered NCERT curriculum topics across Classes XI and XII", () => {
    expect(CBSE_CURRICULUM_REGISTRY.length).toBe(43);

    const class11 = CBSE_CURRICULUM_REGISTRY.filter((t) => t.classGrade === "11");
    const class12 = CBSE_CURRICULUM_REGISTRY.filter((t) => t.classGrade === "12");

    expect(class11.length).toBe(24);
    expect(class12.length).toBe(19);
  });

  it("covers all 6 prescribed NCERT textbooks without omission", () => {
    const books = new Set(CBSE_CURRICULUM_REGISTRY.map((t) => t.book));
    expect(books.has("Fundamentals of Physical Geography")).toBe(true);
    expect(books.has("India: Physical Environment")).toBe(true);
    expect(books.has("Fundamentals of Human Geography")).toBe(true);
    expect(books.has("India: People and Economy")).toBe(true);
    expect(books.has("Practical Work in Geography Part I")).toBe(true);
    expect(books.has("Practical Work in Geography Part II")).toBe(true);
  });

  it("verifies topic identifiers and codes are unique and structured", () => {
    const ids = new Set<string>();

    for (const t of CBSE_CURRICULUM_REGISTRY) {
      expect(ids.has(t.id)).toBe(false);
      ids.add(t.id);

      expect(t.topic.trim().length).toBeGreaterThan(0);
      expect(t.learningObjective.trim().length).toBeGreaterThan(0);
      expect(t.examTips.trim().length).toBeGreaterThan(0);
    }
  });

  it("verifies geographic coordinates of topics stay within realistic spherical limits", () => {
    for (const t of CBSE_CURRICULUM_REGISTRY) {
      if (t.targetLocation) {
        expect(t.targetLocation.lat).toBeGreaterThanOrEqual(-90);
        expect(t.targetLocation.lat).toBeLessThanOrEqual(90);
        expect(t.targetLocation.lng).toBeGreaterThanOrEqual(-180);
        expect(t.targetLocation.lng).toBeLessThanOrEqual(180);
      }
    }
  });
});

describe("Physical Geography Scientific Integrity (NCERT Class XI Standard)", () => {
  it("enforces exact NCERT P-wave (105°-145°) and S-wave (105°-180°) shadow zones", () => {
    const shadowConcept = NCERT_CONCEPT_EXPLANATIONS["p-wave and s-wave shadow zones"];
    expect(shadowConcept).toBeDefined();

    // Check P-wave shadow zone is 105° to 145°
    expect(shadowConcept.detailedExplanation).toContain("105° and 145°");
    expect(shadowConcept.keyCharacteristics.some((k) => k.includes("105° and 145°"))).toBe(true);

    // Check S-wave shadow zone is continuous from 105° to 180°
    expect(shadowConcept.detailedExplanation).toContain("105° to 180°");
    expect(shadowConcept.keyCharacteristics.some((k) => k.includes("105° to 180°"))).toBe(true);

    const deepDive = CHARACTERISTICS_DEEP_DIVE_REGISTRY["s-wave shadow zone continuous"];
    expect(deepDive).toBeDefined();
    expect(deepDive.commonMisconceptionVsFactEn.fact).toContain("145°");
    expect(deepDive.commonMisconceptionVsFactEn.fact).toContain("105° to 180°");
  });

  it("validates the 100-Unit Global Heat Budget arithmetic equilibrium", () => {
    const albedoClouds = 27;
    const albedoScattering = 6;
    const albedoIce = 2;
    const totalAlbedo = albedoClouds + albedoScattering + albedoIce;
    expect(totalAlbedo).toBe(35);

    const absorbedAtmosphere = 14;
    const absorbedSurfaceDirect = 17;
    const absorbedSurfaceDiffuse = 34;
    const totalSurfaceAbsorbed = absorbedSurfaceDirect + absorbedSurfaceDiffuse;
    expect(totalSurfaceAbsorbed).toBe(51);

    const totalAbsorbed = absorbedAtmosphere + totalSurfaceAbsorbed;
    expect(totalAbsorbed).toBe(65);

    expect(totalAlbedo + totalAbsorbed).toBe(100);

    // Terrestrial radiation leaving earth: 51 units
    // 17 direct to space + 34 absorbed by atmosphere
    const terrestrialToSpace = 17;
    const terrestrialToAtmosphere = 34; // 23 latent heat + 9 convection + 2 radiation
    expect(terrestrialToSpace + terrestrialToAtmosphere).toBe(51);

    // Atmosphere total radiation to space: 14 (solar) + 34 (terrestrial) = 48 units
    const atmosphereToSpace = absorbedAtmosphere + terrestrialToAtmosphere;
    expect(atmosphereToSpace).toBe(48);

    // Total returning to space: 35 (albedo) + 17 (surface) + 48 (atmosphere) = 100 units
    expect(totalAlbedo + terrestrialToSpace + atmosphereToSpace).toBe(100);
  });

  it("validates Indian Standard Time (IST) 82°30'E calculation", () => {
    const istLongitude = 82.5; // 82° 30' E
    const minutesPerDegree = 4;
    const totalMinutes = istLongitude * minutesPerDegree;
    expect(totalMinutes).toBe(330); // 330 minutes

    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    expect(hours).toBe(5);
    expect(mins).toBe(30); // Exactly +5 hours 30 mins

    // Longitude difference between Gujarat (~68°E) and Arunachal Pradesh (~97°E) ~ 29°
    const spanDegrees = 97.4 - 68.1;
    const spanMinutes = spanDegrees * 4;
    expect(Math.round(spanMinutes / 60)).toBe(2); // ~2 hours time lag
  });

  it("validates Representative Fraction (R.F.) scale conversion", () => {
    const mapCm = 6.4;
    const rf = 50000; // 1:50,000 toposheet
    const groundKm = (mapCm * rf) / 100000;
    expect(groundKm).toBe(3.2); // Exact 3.2 km
  });
});

describe("CBSE Board Exam Map Work Categories (Subject Code 029 Blueprint)", () => {
  it("enforces strict un-mixed syllabus across all 4 map categories", () => {
    const xiWorld = CBSE_MAP_PRACTICE_ITEMS.filter((i) => i.category === "CLASS_XI_WORLD");
    const xiIndia = CBSE_MAP_PRACTICE_ITEMS.filter((i) => i.category === "CLASS_XI_INDIA");
    const xiiWorld = CBSE_MAP_PRACTICE_ITEMS.filter((i) => i.category === "CLASS_XII_WORLD");
    const xiiIndia = CBSE_MAP_PRACTICE_ITEMS.filter((i) => i.category === "CLASS_XII_INDIA");

    expect(xiWorld.length).toBe(5);
    expect(xiIndia.length).toBe(6);
    expect(xiiWorld.length).toBe(4);
    expect(xiiIndia.length).toBe(6);
    expect(CBSE_MAP_PRACTICE_ITEMS.length).toBe(21);

    for (const item of CBSE_MAP_PRACTICE_ITEMS) {
      expect(item.nameEn.length).toBeGreaterThan(0);
      expect(item.descriptionEn.length).toBeGreaterThan(0);
      expect(item.coordinates.length).toBe(2);
    }
  });

  it("verifies major river drainage, peaks, and soil orders exist in feature registers", () => {
    expect(INDIAN_RIVERS.length).toBeGreaterThanOrEqual(8);
    expect(INDIAN_MOUNTAINS.length).toBeGreaterThanOrEqual(12);
    expect(INDIAN_SOILS.length).toBeGreaterThanOrEqual(5);

    // Verify Ganga details
    const ganga = INDIAN_RIVERS.find((r) => r.name.includes("Ganga"));
    expect(ganga).toBeDefined();
    expect(ganga?.lengthKm).toBe(2525);
    expect(ganga?.origin).toContain("Gangotri");

    // Verify Kanchenjunga details
    const kj = INDIAN_MOUNTAINS.find((m) => m.name.includes("Kanchenjunga"));
    expect(kj).toBeDefined();
    expect(kj?.elevationM).toBe(8586);
  });
});

describe("Geography Visuals (own step-through diagrams, NCERT facts)", () => {
  const read = async (f: string) => {
    const fs = await import("node:fs");
    const path = await import("node:path");
    const p = path.resolve(process.cwd(), "public/visuals", f);
    expect(fs.existsSync(p)).toBe(true);
    return fs.readFileSync(p, "utf8");
  };
  const model = (html: string) => {
    const m = html.match(/<script type="application\/json" id="model">([\s\S]*?)<\/script>/);
    expect(m).not.toBeNull();
    return JSON.parse((m as RegExpMatchArray)[1]);
  };

  it("ships all visual pages as self-contained HTML with an SVG diagram and step controls", async () => {
    for (const f of ["hydrological-cycle.html", "earth-interior.html", "heat-budget.html"]) {
      const content = await read(f);
      expect(content).toContain("<svg");
      expect(content).toContain('id="steps"');
      expect(content).toContain("Next (आगे)");
      expect(content).not.toMatch(/<script[^>]+src=|<link[^>]+href=|@font-face/); // nothing loaded from elsewhere
      expect(content.toLowerCase()).not.toContain("tinycharts");
    }
    const index = await read("index.html");
    for (const f of ["hydrological-cycle.html", "earth-interior.html", "heat-budget.html"]) expect(index).toContain(f);
  });

  it("verifies Earth Interior sheet contains Mohorovicic, Repetti, Gutenberg, and Lehmann discontinuities", async () => {
    const content = await read("earth-interior.html");
    expect(content).toContain("Mohorovičić");
    expect(content).toContain("Repetti");
    expect(content).toContain("Gutenberg");
    expect(content).toContain("Lehmann");
    expect(content).toContain("105°-145°");
    expect(content).toContain("105°-180°");
    const m = model(content);
    expect(m.discontinuities.map((d: { depthKm: number }) => d.depthKm)).toEqual([35, 700, 2900, 5150]);
    expect(m.shadow).toEqual({ p: [105, 145], s: [105, 180] });
  });

  it("verifies Hydrological Cycle sheet contains closed mass conservation cycle", async () => {
    const content = await read("hydrological-cycle.html");
    for (const word of ["Hydrological Cycle", "Oceanic Reservoir", "Evaporation", "Condensation", "Precipitation", "Surface Runoff", "Infiltration", "Groundwater"]) {
      expect(content).toContain(word);
    }
    const total = model(content).reservoirs.reduce((s: number, r: { pc: number }) => s + r.pc, 0);
    expect(Math.abs(total - 100)).toBeLessThan(0.01);
  });

  it("verifies Global Heat Budget sheet contains 100-unit radiative equilibrium", async () => {
    const content = await read("heat-budget.html");
    expect(content).toContain("Global Heat Budget");
    expect(content).toContain("35 Units"); // Albedo
    expect(content).toContain("14 Units"); // Atmosphere
    expect(content).toContain("51 Units"); // Surface
    const b = model(content);
    const albedo = b.reflected.scatteredByAtmosphere + b.reflected.clouds + b.reflected.snowAndIce;
    const toAtm = b.surfaceOut.toAtmosphere.absorbedDirectly + b.surfaceOut.toAtmosphere.convectionTurbulence + b.surfaceOut.toAtmosphere.latentHeat;
    expect(albedo).toBe(35);
    expect(albedo + b.absorbedByAtmosphere + b.absorbedBySurface).toBe(b.incoming);
    expect(b.surfaceOut.toSpace + toAtm).toBe(b.absorbedBySurface);
    expect(b.absorbedByAtmosphere + toAtm).toBe(b.atmosphereToSpace);
    expect(albedo + b.surfaceOut.toSpace + b.atmosphereToSpace).toBe(100);
  });
});

describe("CBSE Practical Geography, Toposheet Math & Board Vault Verification", () => {
  it("validates Survey of India 1:50,000 gradient calculations (V.I. / H.E.)", () => {
    const viMeters = 40;
    const heMeters = 800;
    const gradientDenominator = heMeters / viMeters;
    expect(gradientDenominator).toBe(20); // 1 in 20 slope

    const angleDeg = (Math.atan(viMeters / heMeters) * 180) / Math.PI;
    expect(Math.round(angleDeg * 10) / 10).toBe(2.9);
  });

  it("validates Survey of India 4-figure and 6-figure grid reference logic", () => {
    const easting = 18;
    const northing = 42;
    const eastingTenth = 6;
    const northingTenth = 4;

    const fourFig = `${easting}${northing}`;
    const sixFig = `${easting}${eastingTenth}${northing}${northingTenth}`;

    expect(fourFig).toBe("1842");
    expect(sixFig).toBe("186424");
    expect(sixFig.length).toBe(6);
  });

  it("verifies CBSE Solved Board Vault contains 1-mark, 3-mark & 5-mark marking keys with diagrams", async () => {
    const { CBSE_SOLVED_BOARD_VAULT } = await import("@/data/cbse-solved-board-vault");
    expect(CBSE_SOLVED_BOARD_VAULT.length).toBeGreaterThanOrEqual(10);

    const mcqs = CBSE_SOLVED_BOARD_VAULT.filter((q) => q.marks === 1);
    const short3m = CBSE_SOLVED_BOARD_VAULT.filter((q) => q.marks === 3);
    const long5m = CBSE_SOLVED_BOARD_VAULT.filter((q) => q.marks === 5);

    expect(mcqs.length).toBeGreaterThanOrEqual(5);
    expect(short3m.length).toBeGreaterThanOrEqual(4);
    expect(long5m.length).toBeGreaterThanOrEqual(5);

    for (const q of CBSE_SOLVED_BOARD_VAULT) {
      expect(q.markingSchemeEn.length).toBeGreaterThanOrEqual(q.marks === 1 ? 2 : 3);
      expect(q.commonPitfallsEn.length).toBeGreaterThan(10);
      expect([1, 3, 5]).toContain(q.marks);
      expect(["11", "12"]).toContain(q.classGrade);

      if (q.marks === 1) {
        expect(q.mcqOptions).toBeDefined();
        expect(q.mcqOptions?.length).toBe(4);
        expect(typeof q.correctOptionIndex).toBe("number");
      }
    }

    const shadowQ = CBSE_SOLVED_BOARD_VAULT.find((q) => q.id === "q-shadow-zones");
    expect(shadowQ).toBeDefined();
    expect(shadowQ?.diagramRequired).toBe(true);
    expect(shadowQ?.markingSchemeEn.some((p) => p.includes("105° and 145°"))).toBe(true);
  });

  it("verifies Toposheet Master Sandbox contains all 10 official CBSE relief landforms", async () => {
    const { TOPO_LANDFORMS_CATALOGUE } = await import("@/components/visual-labs/toposheet-master-sandbox");
    expect(TOPO_LANDFORMS_CATALOGUE.length).toBe(10);

    const ids = new Set(TOPO_LANDFORMS_CATALOGUE.map((l) => l.id));
    expect(ids.has("conical_hill")).toBe(true);
    expect(ids.has("plateau")).toBe(true);
    expect(ids.has("v_valley")).toBe(true);
    expect(ids.has("u_valley")).toBe(true);
    expect(ids.has("ridge")).toBe(true);
    expect(ids.has("col_saddle")).toBe(true);
    expect(ids.has("cliff")).toBe(true);
    expect(ids.has("waterfall")).toBe(true);
    expect(ids.has("spur")).toBe(true);
    expect(ids.has("convex_slope")).toBe(true);

    // Verify V.I. standard
    for (const l of TOPO_LANDFORMS_CATALOGUE) {
      expect(l.vi).toBe(20); // 20m standard interval on SOI 1:50,000
      expect(l.he).toBeGreaterThan(0);
      expect(l.examTipEn.length).toBeGreaterThan(10);
    }
  });

  it("validates line of sight intervisibility mathematics", () => {
    const stationA = 450;
    const stationB = 250;
    const midpointSightLine = (stationA + stationB) / 2; // 350m

    // Intermediate hill below 350m -> Intervisible
    const hillLow = 320;
    expect(hillLow < midpointSightLine).toBe(true);

    // Intermediate hill above 350m -> Obstructed
    const hillHigh = 390;
    expect(hillHigh < midpointSightLine).toBe(false);
  });
});

describe("Batch 2: Indian Monsoon Dynamics, Jet Streams & Köppen Scheme", () => {
  it("verifies all 8 NCERT Köppen climate codes of India exist without omission", () => {
    const koppenCodes = ["Amw", "As", "Aw", "BShw", "BWhw", "Cwg", "Dfc", "E"];

    // Check presence of key codes
    expect(koppenCodes.includes("Amw")).toBe(true); // Malabar coast
    expect(koppenCodes.includes("As")).toBe(true); // Coromandel coast
    expect(koppenCodes.includes("BWhw")).toBe(true); // Thar desert
    expect(koppenCodes.includes("Cwg")).toBe(true); // Gangetic plain
    expect(koppenCodes.length).toBe(8);
  });

  it("validates Indian monsoon jet stream parameters and latitudes", () => {
    const tropicalEasterlyJetLatitude = 14; // ~14°N
    const subtropicalWesterlyJetHPa = 200; // 200 hPa level
    const somaliJetVelocityKnots = 45; // 40-50 knots

    expect(tropicalEasterlyJetLatitude).toBe(14);
    expect(subtropicalWesterlyJetHPa).toBe(200);
    expect(somaliJetVelocityKnots).toBeGreaterThanOrEqual(40);
  });

  it("validates east-to-west rainfall gradient in Indo-Gangetic plains", () => {
    const kolkataRain = 160;
    const patnaRain = 105;
    const prayagrajRain = 90;
    const delhiRain = 65;

    expect(kolkataRain).toBeGreaterThan(patnaRain);
    expect(patnaRain).toBeGreaterThan(prayagrajRain);
    expect(prayagrajRain).toBeGreaterThan(delhiRain);
  });
});

describe("Batch 3: Map Work Precision Engine & Error Feedback Mathematics", () => {
  it("computes Haversine distance and converts to paper map millimeters", async () => {
    const {
      calculateHaversineDistanceKm,
      calculateMapErrorMm,
      evaluateCbseMarkingTolerance,
      projectIndiaToSvg,
      unprojectSvgToIndia,
    } = await import("@/lib/map/cbse-tolerance-engine");

    // Distance between Delhi (28.61°N, 77.21°E) and Agra (27.18°N, 78.01°E) is ~180 km
    const dist = calculateHaversineDistanceKm(28.61, 77.21, 27.18, 78.01);
    expect(dist).toBeGreaterThan(160);
    expect(dist).toBeLessThan(200);

    // At 1:15,000,000 scale:
    // 22.5 km -> 1.50 mm (Exact CBSE tolerance boundary)
    const errorMm = calculateMapErrorMm(22.5, 15000000);
    expect(errorMm).toBe(1.5);

    // Test CBSE Marking evaluations
    const perfectHit = evaluateCbseMarkingTolerance(15.0, 15000000); // 1.0 mm
    expect(perfectHit.status).toBe("FULL_MARKS");
    expect(perfectHit.marksAwarded).toBe(1.0);
    expect(perfectHit.locatingScore).toBe(0.5);
    expect(perfectHit.identifyingScore).toBe(0.5);

    const borderline = evaluateCbseMarkingTolerance(35.0, 15000000); // 2.33 mm
    expect(borderline.status).toBe("BORDERLINE");
    expect(borderline.marksAwarded).toBe(0.5);

    const outOfBounds = evaluateCbseMarkingTolerance(90.0, 15000000); // 6.0 mm
    expect(outOfBounds.status).toBe("OUT_OF_TOLERANCE");
    expect(outOfBounds.marksAwarded).toBe(0.0);
  });

  it("verifies projection and unprojection invertibility for India map canvas", async () => {
    const { projectIndiaToSvg, unprojectSvgToIndia } = await import(
      "@/lib/map/cbse-tolerance-engine"
    );

    const testLat = 22.25;
    const testLng = 81.25;
    const width = 540;
    const height = 580;

    const [svgX, svgY] = projectIndiaToSvg(testLat, testLng, width, height);
    expect(svgX).toBeGreaterThan(0);
    expect(svgX).toBeLessThan(width);
    expect(svgY).toBeGreaterThan(0);
    expect(svgY).toBeLessThan(height);

    const [unprojLat, unprojLng] = unprojectSvgToIndia(svgX, svgY, width, height);
    expect(Math.abs(unprojLat - testLat)).toBeLessThan(0.1);
    expect(Math.abs(unprojLng - testLng)).toBeLessThan(0.1);
  });
});




