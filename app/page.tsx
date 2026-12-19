import Link from "next/link";
import { MEMBERS, PAYMENTS, TODAY, TODAYS_CHECKINS } from "@/lib/seed";
import { dashboardTotals, memberStatus } from "@/lib/members";
import { churnCallList } from "@/lib/churn";
import { formatPaiseShort } from "@/lib/money";
import { daysBetween, formatDate } from "@/lib/dates";

// Owner dashboard. Every number below is computed from the seed data
// at request time — nothing is hard-coded into the page.
export default function DashboardPage() {
  const totals = dashboardTotals(MEMBERS, PAYMENTS, TODAY);
  const expiringSoon = MEMBERS.filter(
    (m) => memberStatus(m, TODAY) === "expiring",
  ).sort((a, b) => a.expiresOn.localeCompare(b.expiresOn));
  const topCalls = churnCallList(MEMBERS, TODAY).slice(0, 5);

  return (
    <>
      <h1>Owner dashboard</h1>
      <p className="sub">
        {formatDate(TODAY)} · sample data, totals calculated live from the
        demo member list
      </p>

      <div className="cards">
        <div className="card">
          <div className="label">Active members</div>
          <div className="value">{totals.activeMembers}</div>
          <div className="note">of {totals.totalMembers} on the books</div>
        </div>
        <div className="card">
          <div className="label">Collected this month</div>
          <div className="value">
            {formatPaiseShort(totals.collectedThisMonthPaise)}
          </div>
          <div className="note">UPI, cash and card</div>
        </div>
        <div className="card warn">
          <div className="label">Dues pending</div>
          <div className="value">
            {formatPaiseShort(totals.duesPendingPaise)}
          </div>
          <div className="note">
            from {totals.membersWithDues} members ·{" "}
            <Link href="/dues">recovery queue</Link>
          </div>
        </div>
        <div className="card warn">
          <div className="label">Expiring this week</div>
          <div className="value">{totals.expiringThisWeek}</div>
          <div className="note">{totals.expiredMembers} already expired</div>
        </div>
        <div className="card bad">
          <div className="label">High churn risk</div>
          <div className="value">{totals.churnRiskCount}</div>
          <div className="note">
            <Link href="/churn">see who to call</Link>
          </div>
        </div>
        <div className="card">
          <div className="label">Check-ins today</div>
          <div className="value">{TODAYS_CHECKINS.length}</div>
          <div className="note">
            <Link href="/checkin">open check-in desk</Link>
          </div>
        </div>
      </div>

      <div className="panel">
        <h2>Expiring in the next 7 days</h2>
        <table>
          <thead>
            <tr>
              <th>Member</th>
              <th>Plan</th>
              <th>Expires</th>
              <th>Last visit</th>
              <th>Phone</th>
            </tr>
          </thead>
          <tbody>
            {expiringSoon.map((m) => (
              <tr key={m.id}>
                <td>{m.name}</td>
                <td>{m.plan}</td>
                <td>
                  {formatDate(m.expiresOn)} (
                  {daysBetween(TODAY, m.expiresOn)}d left)
                </td>
                <td>{formatDate(m.lastVisitOn)}</td>
                <td>{m.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="panel">
        <h2>Call these members first</h2>
        <p className="muted">
          Ranked by churn score — absence, expiry and pending dues. Full
          list with reasons on the <Link href="/churn">churn calls</Link>{" "}
          screen.
        </p>
        <table>
          <thead>
            <tr>
              <th>Member</th>
              <th className="num">Score</th>
              <th>Why</th>
            </tr>
          </thead>
          <tbody>
            {topCalls.map((c) => (
              <tr key={c.member.id}>
                <td>{c.member.name}</td>
                <td className="num">
                  <span className={`badge ${c.band}`}>{c.score}</span>
                </td>
                <td className="reasons">{c.reasons.join(" · ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
