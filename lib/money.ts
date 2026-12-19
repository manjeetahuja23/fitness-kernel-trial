// Money is stored as integer paise everywhere (₹1 = 100 paise).
// Floats and invoices do not mix: 0.1 + 0.2 problems turn into
// one-paisa mismatches that accountants notice. Integers don't drift.

export function rupeesToPaise(rupees: number): number {
  return Math.round(rupees * 100);
}

// Indian digit grouping: ₹12,34,567.89 — last three digits, then pairs.
// Intl with en-IN does this for us.
export function formatPaise(paise: number): string {
  const rupees = paise / 100;
  return (
    "₹" +
    rupees.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

// Same, but drops the ".00" for dashboard cards where space is tight.
export function formatPaiseShort(paise: number): string {
  if (paise % 100 === 0) {
    return "₹" + (paise / 100).toLocaleString("en-IN");
  }
  return formatPaise(paise);
}
