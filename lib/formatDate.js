/**
 * Formats an ISO date string into a human-readable "Month D, YYYY" string
 * for display in editorial freshness signals (e.g. "August 8, 2026").
 * Falls back to the raw input if it cannot be parsed.
 */
export function formatDate(isoString) {
  if (!isoString) return "";
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return isoString;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}
