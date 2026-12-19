"use client";

import { useState } from "react";
import { MEMBERS, TODAY, TODAYS_CHECKINS, type CheckIn } from "@/lib/seed";
import { memberStatus } from "@/lib/members";
import { formatDate } from "@/lib/dates";

// QR check-in desk. In the gym the member shows a QR with their code
// and the desk scanner reads it; typing the code here stands in for
// the scan. Two guards matter: unknown code, and the same member
// checking in twice (front desks see this daily — phone scanned,
// then card scanned again).
export default function CheckinPage() {
  const [code, setCode] = useState("");
  const [log, setLog] = useState<CheckIn[]>(TODAYS_CHECKINS);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(
    null,
  );

  function checkIn() {
    const entered = code.trim().toUpperCase();
    if (!entered) return;

    const member = MEMBERS.find((m) => m.id === entered);
    if (!member) {
      setMessage({ ok: false, text: `No member found for code ${entered}.` });
      return;
    }

    const already = log.find((entry) => entry.memberId === member.id);
    if (already) {
      setMessage({
        ok: false,
        text: `${member.name} already checked in today at ${already.time}. Duplicate entry blocked.`,
      });
      return;
    }

    const status = memberStatus(member, TODAY);
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes(),
    ).padStart(2, "0")}`;
    setLog((entries) => [
      { memberId: member.id, name: member.name, time },
      ...entries,
    ]);
    setCode("");
    setMessage({
      ok: true,
      text:
        status === "expired"
          ? `${member.name} checked in — but membership expired on ${formatDate(member.expiresOn)}. Renewal needed at desk.`
          : status === "expiring"
            ? `${member.name} checked in. Membership expires ${formatDate(member.expiresOn)} — good moment to ask about renewal.`
            : `Welcome, ${member.name}. Checked in at ${time}.`,
    });
  }

  return (
    <>
      <h1>QR check-in</h1>
      <p className="sub">
        Type a member code as if their QR was scanned. Try FK-002 (normal),
        FK-001 (already in today), FK-007 (expired) or FK-999 (unknown).
      </p>

      <div className="panel">
        <div className="toolbar">
          <input
            placeholder="Member code, e.g. FK-002"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") checkIn();
            }}
            style={{ flex: 1, minWidth: 220 }}
          />
          <button onClick={checkIn}>Check in</button>
        </div>

        {message && (
          <div className={`notice ${message.ok ? "ok" : "err"}`}>
            {message.text}
          </div>
        )}

        <h2>Today&apos;s attendance ({log.length})</h2>
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Member</th>
              <th>Code</th>
            </tr>
          </thead>
          <tbody>
            {log.map((entry) => (
              <tr key={entry.memberId}>
                <td>{entry.time}</td>
                <td>{entry.name}</td>
                <td>{entry.memberId}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="muted">
          Attendance resets when the page reloads — the trial keeps no
          database. The full product stores every visit, which is also what
          feeds the churn scoring.
        </p>
      </div>
    </>
  );
}
