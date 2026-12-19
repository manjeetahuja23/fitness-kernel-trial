// Seed data for the trial demo. One gym, made-up members, no real people.
//
// "Today" is pinned to 19 Dec 2026 on purpose: if we used the real clock,
// the expiring/overdue states would drift every day and the demo would
// slowly stop showing the interesting cases. The full product obviously
// uses the real date.

export const TODAY = "2026-12-19";

export const GYM = {
  name: "Iron Paradise Fitness (Demo)",
  city: "Rajkot, Gujarat",
  gstin: "24ABCDE1234F1Z5", // sample GSTIN, not a real registration
  // Demo VPA only. The full product builds this from the gym's own UPI id.
  upiVpa: "ironparadise.demo@upi",
};

export type Plan = {
  name: string;
  months: number;
  pricePaise: number;
};

export const PLANS: Plan[] = [
  { name: "Monthly", months: 1, pricePaise: 150000 },
  { name: "Quarterly", months: 3, pricePaise: 400000 },
  { name: "Half-yearly", months: 6, pricePaise: 700000 },
  { name: "Annual", months: 12, pricePaise: 1200000 },
  { name: "Monthly + PT", months: 1, pricePaise: 600000 },
];

export type Member = {
  id: string; // also the code typed/scanned at check-in, e.g. FK-007
  name: string;
  phone: string;
  plan: string;
  joinedOn: string;
  expiresOn: string;
  lastVisitOn: string;
  duesPaise: number; // 0 means nothing pending
  duesSince: string | null; // when the pending amount became due
};

// Dates are spread around TODAY so the demo shows every state at once:
// active, expiring this week, just expired, long gone, dues pending, etc.
export const MEMBERS: Member[] = [
  { id: "FK-001", name: "Rahul Mehta", phone: "98765 43210", plan: "Annual", joinedOn: "2026-03-02", expiresOn: "2027-03-01", lastVisitOn: "2026-12-19", duesPaise: 0, duesSince: null },
  { id: "FK-002", name: "Priya Shah", phone: "98250 11223", plan: "Quarterly", joinedOn: "2026-10-05", expiresOn: "2027-01-04", lastVisitOn: "2026-12-18", duesPaise: 0, duesSince: null },
  { id: "FK-003", name: "Amit Patel", phone: "98980 33445", plan: "Monthly", joinedOn: "2026-11-25", expiresOn: "2026-12-24", lastVisitOn: "2026-12-17", duesPaise: 0, duesSince: null },
  { id: "FK-004", name: "Sneha Desai", phone: "97277 55667", plan: "Half-yearly", joinedOn: "2026-07-10", expiresOn: "2027-01-09", lastVisitOn: "2026-12-19", duesPaise: 0, duesSince: null },
  { id: "FK-005", name: "Vikram Singh", phone: "99099 77889", plan: "Monthly + PT", joinedOn: "2026-12-01", expiresOn: "2026-12-31", lastVisitOn: "2026-12-18", duesPaise: 200000, duesSince: "2026-12-01" },
  { id: "FK-006", name: "Kavita Joshi", phone: "94262 99001", plan: "Quarterly", joinedOn: "2026-09-21", expiresOn: "2026-12-20", lastVisitOn: "2026-12-10", duesPaise: 0, duesSince: null },
  { id: "FK-007", name: "Arjun Nair", phone: "98470 22334", plan: "Monthly", joinedOn: "2026-11-15", expiresOn: "2026-12-15", lastVisitOn: "2026-12-05", duesPaise: 150000, duesSince: "2026-12-15" },
  { id: "FK-008", name: "Meera Iyer", phone: "98861 44556", plan: "Annual", joinedOn: "2026-01-12", expiresOn: "2027-01-11", lastVisitOn: "2026-12-16", duesPaise: 0, duesSince: null },
  { id: "FK-009", name: "Rohit Sharma", phone: "98110 66778", plan: "Monthly", joinedOn: "2026-11-20", expiresOn: "2026-12-20", lastVisitOn: "2026-12-19", duesPaise: 0, duesSince: null },
  { id: "FK-010", name: "Ananya Rao", phone: "99010 88990", plan: "Quarterly", joinedOn: "2026-11-01", expiresOn: "2027-01-31", lastVisitOn: "2026-12-12", duesPaise: 0, duesSince: null },
  { id: "FK-011", name: "Karan Malhotra", phone: "98730 10112", plan: "Half-yearly", joinedOn: "2026-06-22", expiresOn: "2026-12-22", lastVisitOn: "2026-11-28", duesPaise: 0, duesSince: null },
  { id: "FK-012", name: "Divya Menon", phone: "97420 31314", plan: "Monthly", joinedOn: "2026-12-05", expiresOn: "2027-01-04", lastVisitOn: "2026-12-18", duesPaise: 0, duesSince: null },
  { id: "FK-013", name: "Sanjay Gupta", phone: "98990 51516", plan: "Annual", joinedOn: "2025-12-28", expiresOn: "2026-12-27", lastVisitOn: "2026-12-15", duesPaise: 0, duesSince: null },
  { id: "FK-014", name: "Pooja Verma", phone: "98180 71718", plan: "Quarterly", joinedOn: "2026-09-15", expiresOn: "2026-12-14", lastVisitOn: "2026-11-20", duesPaise: 400000, duesSince: "2026-12-14" },
  { id: "FK-015", name: "Nikhil Reddy", phone: "98490 91920", plan: "Monthly + PT", joinedOn: "2026-11-28", expiresOn: "2026-12-28", lastVisitOn: "2026-12-19", duesPaise: 0, duesSince: null },
  { id: "FK-016", name: "Ishita Kapoor", phone: "98100 21222", plan: "Monthly", joinedOn: "2026-11-18", expiresOn: "2026-12-18", lastVisitOn: "2026-12-18", duesPaise: 150000, duesSince: "2026-12-18" },
  { id: "FK-017", name: "Manish Tiwari", phone: "99300 41424", plan: "Quarterly", joinedOn: "2026-10-19", expiresOn: "2027-01-18", lastVisitOn: "2026-12-08", duesPaise: 0, duesSince: null },
  { id: "FK-018", name: "Ritu Malhotra", phone: "98710 61626", plan: "Half-yearly", joinedOn: "2026-08-03", expiresOn: "2027-02-02", lastVisitOn: "2026-12-17", duesPaise: 0, duesSince: null },
  { id: "FK-019", name: "Aditya Kulkarni", phone: "98220 81828", plan: "Monthly", joinedOn: "2026-12-10", expiresOn: "2027-01-09", lastVisitOn: "2026-12-19", duesPaise: 0, duesSince: null },
  { id: "FK-020", name: "Shreya Bose", phone: "98300 02030", plan: "Quarterly", joinedOn: "2026-09-25", expiresOn: "2026-12-24", lastVisitOn: "2026-12-01", duesPaise: 100000, duesSince: "2026-12-10" },
  { id: "FK-021", name: "Varun Chopra", phone: "98140 22232", plan: "Annual", joinedOn: "2026-05-06", expiresOn: "2027-05-05", lastVisitOn: "2026-12-14", duesPaise: 0, duesSince: null },
  { id: "FK-022", name: "Neha Kulkarni", phone: "98230 42434", plan: "Monthly", joinedOn: "2026-10-30", expiresOn: "2026-11-29", lastVisitOn: "2026-11-25", duesPaise: 150000, duesSince: "2026-11-29" },
  { id: "FK-023", name: "Deepak Yadav", phone: "99100 62636", plan: "Quarterly", joinedOn: "2026-11-12", expiresOn: "2027-02-11", lastVisitOn: "2026-12-19", duesPaise: 0, duesSince: null },
  { id: "FK-024", name: "Farhan Sheikh", phone: "98200 82838", plan: "Monthly", joinedOn: "2026-11-22", expiresOn: "2026-12-22", lastVisitOn: "2026-12-13", duesPaise: 0, duesSince: null },
];

export type Payment = {
  memberId: string;
  amountPaise: number;
  paidOn: string;
  method: "UPI" | "Cash" | "Card";
};

// A few December collections so the dashboard has something real to add up.
export const PAYMENTS: Payment[] = [
  { memberId: "FK-005", amountPaise: 400000, paidOn: "2026-12-01", method: "UPI" },
  { memberId: "FK-012", amountPaise: 150000, paidOn: "2026-12-05", method: "UPI" },
  { memberId: "FK-019", amountPaise: 150000, paidOn: "2026-12-10", method: "Cash" },
  { memberId: "FK-003", amountPaise: 150000, paidOn: "2026-11-25", method: "Card" },
  { memberId: "FK-015", amountPaise: 600000, paidOn: "2026-11-28", method: "UPI" },
  { memberId: "FK-002", amountPaise: 400000, paidOn: "2026-12-15", method: "UPI" },
  { memberId: "FK-009", amountPaise: 150000, paidOn: "2026-12-18", method: "Cash" },
];

export type CheckIn = {
  memberId: string;
  name: string;
  time: string; // "06:12" style, demo clock
};

// Who has already walked in "today" when the demo loads.
export const TODAYS_CHECKINS: CheckIn[] = [
  { memberId: "FK-001", name: "Rahul Mehta", time: "06:12" },
  { memberId: "FK-004", name: "Sneha Desai", time: "06:40" },
  { memberId: "FK-009", name: "Rohit Sharma", time: "07:05" },
  { memberId: "FK-015", name: "Nikhil Reddy", time: "07:22" },
  { memberId: "FK-019", name: "Aditya Kulkarni", time: "08:03" },
  { memberId: "FK-023", name: "Deepak Yadav", time: "08:31" },
];
