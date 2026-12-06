"use client";
import React from "react";
import type { Lang } from "./common";
import { PlateBoundaries, RiverStages, AtmosphereLayers } from "./models-a";
import { ThreeCell, DewPoint, Tides } from "./models-b";
import { Monsoon } from "./models-c";
import { BigBangToPlanets, EarthDifferentiation, AtmosphereOcean } from "./cinematics-origin";
import { SeaFloorSpreading, IndiaCollision, MonsoonOnset } from "./cinematics";

export const STUDIO_COMPONENTS: Record<string, React.ComponentType<{ lang: Lang }>> = {
  "plate-boundaries": PlateBoundaries,
  "river-stages": RiverStages,
  "atmosphere-layers": AtmosphereLayers,
  "three-cell": ThreeCell,
  "dew-point": DewPoint,
  tides: Tides,
  monsoon: Monsoon,
  "bigbang-planets": BigBangToPlanets,
  "earth-differentiation": EarthDifferentiation,
  "atmosphere-ocean-life": AtmosphereOcean,
  "sea-floor-spreading": SeaFloorSpreading,
  "india-collision": IndiaCollision,
  "monsoon-onset": MonsoonOnset,
};
export function StudioModel({ id, lang }: { id: string; lang: Lang }) {
  const C = STUDIO_COMPONENTS[id];
  return C ? <C lang={lang} /> : null;
}
