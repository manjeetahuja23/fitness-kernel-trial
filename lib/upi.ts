// Builds a UPI payment payload (the string that goes inside the QR
// code and behind "pay now" links). Format per NPCI UPI linking spec:
//   upi://pay?pa=<vpa>&pn=<payee name>&am=<amount>&cu=INR&tn=<note>
//
// Demo uses a fake VPA, so scanning it will not pay anyone. The full
// product uses the gym's real VPA and reconciles payments automatically.

export function buildUpiPayload(options: {
  vpa: string;
  payeeName: string;
  amountPaise: number;
  note: string;
}): string {
  const amount = (options.amountPaise / 100).toFixed(2);
  const params = new URLSearchParams({
    pa: options.vpa,
    pn: options.payeeName,
    am: amount,
    cu: "INR",
    tn: options.note,
  });
  // URLSearchParams encodes spaces as "+", which some UPI apps show
  // literally in the note. %20 reads correctly everywhere.
  return "upi://pay?" + params.toString().replaceAll("+", "%20");
}
