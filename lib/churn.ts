// Churn-risk scoring for the owner's call list.
//
// No ML here, and that is deliberate for a demo: every point comes
// with a plain-English reason the owner can read before calling.
// The full Fitness Kernel feeds these same signals into an AI digest
// and WhatsApp follow-ups; the scoring idea is the same.
//
// Points (max 100):
//   not visited in 15+ days ....... 35   (8-14 days: 25, 4-7 days: 12)
//   membership already expired .... 35   (expires within 7 days: 25)
//   dues pending .................. 20   (pending 15+ days: +10 extra)
//   joined less than 60 days ago .. 10   (new members quit easiest)

import type { Member } from "./seed.ts";
import { daysBetween } from "./dates.ts";

export type ChurnScore = {
  member: Member;
  score: number;
  band: "high" | "medium" | "low";
  reasons: string[];
};

export function scoreMember(member: Member, today: string): ChurnScore {
  const reasons: string[] = [];
  let score = 0;

  const daysSinceVisit = daysBetween(member.lastVisitOn, today);
  if (daysSinceVisit >= 15) {
    score += 35;
    reasons.push(`No visit in ${daysSinceVisit} days`);
  } else if (daysSinceVisit >= 8) {
    score += 25;
    reasons.push(`No visit in ${daysSinceVisit} days`);
  } else if (daysSinceVisit >= 4) {
    score += 12;
    reasons.push(`Last visit ${daysSinceVisit} days ago`);
  }

  const daysToExpiry = daysBetween(today, member.expiresOn);
  if (daysToExpiry < 0) {
    score += 35;
    reasons.push(`Membership expired ${-daysToExpiry} day(s) ago`);
  } else if (daysToExpiry <= 7) {
    score += 25;
    reasons.push(
      daysToExpiry === 0
        ? "Membership expires today"
        : `Membership expires in ${daysToExpiry} day(s)`,
    );
  }

  if (member.duesPaise > 0) {
    score += 20;
    reasons.push("Dues pending");
    if (member.duesSince && daysBetween(member.duesSince, today) >= 15) {
      score += 10;
      reasons.push(
        `Dues pending for ${daysBetween(member.duesSince, today)} days`,
      );
    }
  }

  const memberAgeDays = daysBetween(member.joinedOn, today);
  if (memberAgeDays < 60) {
    score += 10;
    reasons.push("Joined recently (under 60 days)");
  }

  if (score > 100) score = 100;
  const band = score >= 50 ? "high" : score >= 25 ? "medium" : "low";
  return { member, score, band, reasons };
}

// Ranked call list: highest risk first. Ties broken by whoever has
// been away longest, because that call is the most urgent.
export function churnCallList(members: Member[], today: string): ChurnScore[] {
  return members
    .map((m) => scoreMember(m, today))
    .filter((s) => s.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return (
        daysBetween(b.member.lastVisitOn, today) -
        daysBetween(a.member.lastVisitOn, today)
      );
    });
}
