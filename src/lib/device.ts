/** Heuristic for budget phones / school-lab PCs / data-saver: start in the light 2D map instead of the 3D globe. */
export function isLowEndDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
  return (
    (n.deviceMemory !== undefined && n.deviceMemory <= 4) ||
    (n.hardwareConcurrency !== undefined && n.hardwareConcurrency <= 4) ||
    n.connection?.saveData === true ||
    /(^|-)2g$/.test(n.connection?.effectiveType ?? "")
  );
}
