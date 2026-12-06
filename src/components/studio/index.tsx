"use client";
import React from "react";
import type { Lang } from "./common";
import { PlateBoundaries, RiverStages, AtmosphereLayers } from "./models-a";
import { ThreeCell, DewPoint, Tides } from "./models-b";
import { Monsoon } from "./models-c";

export const STUDIO_COMPONENTS: Record<string, React.ComponentType<{ lang: Lang }>> = {
  "plate-boundaries": PlateBoundaries,
  "river-stages": RiverStages,
  "atmosphere-layers": AtmosphereLayers,
  "three-cell": ThreeCell,
  "dew-point": DewPoint,
  tides: Tides,
  monsoon: Monsoon,
};
export function StudioModel({ id, lang }: { id: string; lang: Lang }) {
  const C = STUDIO_COMPONENTS[id];
  return C ? <C lang={lang} /> : null;
}
