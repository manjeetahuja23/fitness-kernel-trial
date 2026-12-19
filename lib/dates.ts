// Small date helpers. Dates in this demo are plain "YYYY-MM-DD" strings,
// which sort correctly and avoid timezone surprises. All maths is done
// in UTC days so daylight saving etc. never shifts a result by one.

export function daysBetween(fromIso: string, toIso: string): number {
  const from = Date.parse(fromIso + "T00:00:00Z");
  const to = Date.parse(toIso + "T00:00:00Z");
  return Math.round((to - from) / 86400000);
}

export function formatDate(iso: string): string {
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${months[month - 1]} ${year}`;
}
