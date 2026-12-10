/** Offline initials avatar as a data URI (replaces remote stock photos). */
export function initialsAvatar(name: string, hue = 160): string {
  const initials = name.replace(/\(.*\)/, "").split(/\s+/).filter((w) => /^[A-Za-z]/.test(w) && !/^(Dr|Mr|Ms|Mrs)\.?$/i.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "?";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" rx="48" fill="hsl(${hue},45%,28%)"/><text x="48" y="58" font-family="system-ui,sans-serif" font-size="34" font-weight="700" text-anchor="middle" fill="#ecfdf5">${initials}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
