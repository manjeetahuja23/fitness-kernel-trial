import { MEMBERS, TODAY } from "@/lib/seed";
import { churnCallList } from "@/lib/churn";
import { formatPaiseShort } from "@/lib/money";
import { formatDate } from "@/lib/dates";

// Churn call list. Scores come from lib/churn.ts — absence, expiry
// proximity and pending dues, each point explained in plain words.
// The full product turns this into an AI owner digest + WhatsApp
// follow-ups; here the owner just gets an honest ranked list.
export default function ChurnPage() {
  const calls = churnCallList(MEMBERS, TODAY);
  const high = calls.filter((c) => c.band === "high").length;

  return (
    <>
      <h1>Churn call list</h1>
      <p className="sub">
        {calls.length} members worth a call, {high} of them high risk ·
        scored on days since last visit, expiry and pending dues — every
        point has a reason you can read before dialling
      </p>

      <div className="panel">
        <table>
          <thead>
            <tr>
              <th className="num">Score</th>
              <th>Member</th>
              <th>Plan / expires</th>
              <th>Why they might quit</th>
              <th>Call</th>
            </tr>
          </thead>
          <tbody>
            {calls.map((c) => (
              <tr key={c.member.id}>
                <td className="num">
                  <span className={`badge ${c.band}`}>{c.score}</span>
                </td>
                <td>
                  {c.member.name}
                  <div className="muted">{c.member.id}</div>
                </td>
                <td>
                  {c.member.plan}
                  <div className="muted">
                    expires {formatDate(c.member.expiresOn)}
                    {c.member.duesPaise > 0 &&
                      ` · owes ${formatPaiseShort(c.member.duesPaise)}`}
                  </div>
                </td>
                <td className="reasons">{c.reasons.join(" · ")}</td>
                <td>{c.member.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="muted">
        How scoring works: 15+ days away = 35 points, expired = 35 (expiring
        within a week = 25), dues pending = 20 (+10 if pending 15+ days),
        joined under 60 days ago = 10. Capped at 100. No black box — the
        owner sees exactly why each name is on the list. Full Fitness
        Kernel adds AI-written WhatsApp nudges and a daily owner digest on
        top of these signals.
      </p>
    </>
  );
}
