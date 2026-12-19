// GST maths for gym invoices, in integer paise.
//
// Gym memberships are usually quoted GST-inclusive ("₹1,500 a month,
// tax included"), so the common case is working backwards from the
// amount the member paid to the taxable value. We support both ways.
//
// Split: within one state, GST is half CGST + half SGST. When the GST
// amount is an odd number of paise it cannot split evenly, so CGST
// takes the extra paisa and SGST gets the rest. CGST + SGST always
// adds back up to the GST total — that invariant matters more than
// which side got the paisa.

export type GstBreakdown = {
  taxablePaise: number;
  gstPaise: number;
  cgstPaise: number;
  sgstPaise: number;
  totalPaise: number;
  ratePercent: number;
};

function splitGst(gstPaise: number): { cgstPaise: number; sgstPaise: number } {
  const cgstPaise = Math.ceil(gstPaise / 2);
  return { cgstPaise, sgstPaise: gstPaise - cgstPaise };
}

// Price already includes GST. e.g. ₹1,770 at 18% -> taxable ₹1,500.
export function gstFromInclusive(
  totalPaise: number,
  ratePercent: number,
): GstBreakdown {
  if (totalPaise < 0) throw new Error("Amount cannot be negative");
  if (ratePercent < 0) throw new Error("GST rate cannot be negative");

  const taxablePaise = Math.round((totalPaise * 100) / (100 + ratePercent));
  const gstPaise = totalPaise - taxablePaise;
  return {
    taxablePaise,
    gstPaise,
    ...splitGst(gstPaise),
    totalPaise,
    ratePercent,
  };
}

// Price is before GST; tax is added on top.
export function gstFromExclusive(
  taxablePaise: number,
  ratePercent: number,
): GstBreakdown {
  if (taxablePaise < 0) throw new Error("Amount cannot be negative");
  if (ratePercent < 0) throw new Error("GST rate cannot be negative");

  const gstPaise = Math.round((taxablePaise * ratePercent) / 100);
  return {
    taxablePaise,
    gstPaise,
    ...splitGst(gstPaise),
    totalPaise: taxablePaise + gstPaise,
    ratePercent,
  };
}

// Invoice numbers like FK/2026-27/0042. Indian financial year runs
// April to March, so Dec 2026 falls in FY 2026-27.
export function invoiceNumber(sequence: number, dateIso: string): string {
  const [year, month] = dateIso.split("-").map(Number);
  const fyStart = month >= 4 ? year : year - 1;
  const fy = `${fyStart}-${String(fyStart + 1).slice(2)}`;
  return `FK/${fy}/${String(sequence).padStart(4, "0")}`;
}

// Amount in words for the invoice footer, Indian numbering
// (thousand, lakh, crore). Paise are written out only if present.
const ONES = [
  "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight",
  "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen",
  "Sixteen", "Seventeen", "Eighteen", "Nineteen",
];
const TENS = [
  "", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy",
  "Eighty", "Ninety",
];

function twoDigits(n: number): string {
  if (n < 20) return ONES[n];
  const rest = n % 10;
  return TENS[Math.floor(n / 10)] + (rest ? " " + ONES[rest] : "");
}

function rupeesInWords(rupees: number): string {
  if (rupees === 0) return "Zero";
  const parts: string[] = [];

  const crore = Math.floor(rupees / 10000000);
  const lakh = Math.floor((rupees % 10000000) / 100000);
  const thousand = Math.floor((rupees % 100000) / 1000);
  const hundred = Math.floor((rupees % 1000) / 100);
  const rest = rupees % 100;

  if (crore) parts.push(twoDigits(crore) + " Crore");
  if (lakh) parts.push(twoDigits(lakh) + " Lakh");
  if (thousand) parts.push(twoDigits(thousand) + " Thousand");
  if (hundred) parts.push(ONES[hundred] + " Hundred");
  if (rest) parts.push(twoDigits(rest));

  return parts.join(" ");
}

export function amountInWords(paise: number): string {
  const rupees = Math.floor(paise / 100);
  const paisePart = paise % 100;
  let words = "Rupees " + rupeesInWords(rupees);
  if (paisePart > 0) words += " and " + twoDigits(paisePart) + " Paise";
  return words + " Only";
}
