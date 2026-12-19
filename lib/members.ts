// Derived member states and dashboard totals. Kept out of the pages
// so the same logic can be unit-tested and reused on every screen.

import type { Member, Payment } from "./seed.ts";
import { daysBetween } from "./dates.ts";
import { scoreMember } from "./churn.ts";

export type MemberStatus = "active" | "expiring" | "expired";

export function memberStatus(member: Member, today: string): MemberStatus {
  const daysLeft = daysBetween(today, member.expiresOn);
  if (daysLeft < 0) return "expired";
  if (daysLeft <= 7) return "expiring";
  return "active";
}

export type DashboardTotals = {
  totalMembers: number;
  activeMembers: number;
  expiringThisWeek: number;
  expiredMembers: number;
  duesPendingPaise: number;
  membersWithDues: number;
  collectedThisMonthPaise: number;
  churnRiskCount: number;
};

export function dashboardTotals(
  members: Member[],
  payments: Payment[],
  today: string,
): DashboardTotals {
  const thisMonth = today.slice(0, 7); // "2026-12"

  return {
    totalMembers: members.length,
    activeMembers: members.filter((m) => memberStatus(m, today) !== "expired")
      .length,
    expiringThisWeek: members.filter(
      (m) => memberStatus(m, today) === "expiring",
    ).length,
    expiredMembers: members.filter(
      (m) => memberStatus(m, today) === "expired",
    ).length,
    duesPendingPaise: members.reduce((sum, m) => sum + m.duesPaise, 0),
    membersWithDues: members.filter((m) => m.duesPaise > 0).length,
    collectedThisMonthPaise: payments
      .filter((p) => p.paidOn.startsWith(thisMonth))
      .reduce((sum, p) => sum + p.amountPaise, 0),
    churnRiskCount: members.filter(
      (m) => scoreMember(m, today).band === "high",
    ).length,
  };
}
