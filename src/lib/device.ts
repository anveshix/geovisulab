/** Only genuinely constrained hardware/links (data-saver, 2G, ≤2 GB RAM) start in the light 2D map. Core count is
 *  deliberately ignored: smart-class mini-PCs and interactive panels often report 2–4 cores yet run WebGL fine. */
export function isLowEndDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
  return (
    (n.deviceMemory !== undefined && n.deviceMemory <= 2) ||
    n.connection?.saveData === true ||
    /(^|-)2g$/.test(n.connection?.effectiveType ?? "")
  );
}
