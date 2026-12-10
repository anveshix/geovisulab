export interface StudioModelMeta { id: string; title: string; chapters: string[] }

/** Interactive visual models (React components live in components/studio). Chapter ids must exist in the curriculum registry. */
export const STUDIO_MODELS: StudioModelMeta[] = [
  { id: "plate-boundaries", title: "Plate boundaries", chapters: ["c11-phys-ch4"] },
  { id: "river-stages", title: "River stages & landforms", chapters: ["c11-phys-ch6"] },
  { id: "atmosphere-layers", title: "Layers of the atmosphere", chapters: ["c11-phys-ch7"] },
  { id: "three-cell", title: "Pressure belts, winds & Coriolis", chapters: ["c11-phys-ch9"] },
  { id: "dew-point", title: "Humidity, dew point & cloud base", chapters: ["c11-phys-ch10"] },
  { id: "tides", title: "Tides: spring & neap", chapters: ["c11-phys-ch13"] },
  { id: "monsoon", title: "Indian monsoon through the year", chapters: ["c11-ind-ch4"] },
  { id: "sea-floor-spreading", title: "Sea-floor spreading (animated)", chapters: ["c11-phys-ch4"] },
  { id: "india-collision", title: "India–Eurasia collision (animated)", chapters: ["c11-ind-ch2"] },
  { id: "monsoon-onset", title: "Monsoon onset (animated)", chapters: ["c11-ind-ch4"] },
  { id: "bigbang-planets", title: "Big Bang to the solar system (animated)", chapters: ["c11-phys-ch2"] },
  { id: "earth-differentiation", title: "Differentiation of Earth (animated)", chapters: ["c11-phys-ch2"] },
  { id: "atmosphere-ocean-life", title: "Atmosphere, oceans and life (animated)", chapters: ["c11-phys-ch2"] },
];
