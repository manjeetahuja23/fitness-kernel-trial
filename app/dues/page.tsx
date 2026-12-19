"use client";

import { useMemo, useState } from "react";
import { GYM, MEMBERS, TODAY } from "@/lib/seed";
import { buildUpiPayload } from "@/lib/upi";
import { formatPaiseShort } from "@/lib/money";
import { daysBetween, formatDate } from "@/lib/dates";

// Dues recovery queue. In the full product each row sends a WhatsApp
// reminder with this UPI link/QR and payments reconcile themselves.
// Here the queue state lives in the page only — refresh resets it,
// which is exactly the trial limit.
type QueueState = "pending" | "reminded" | "paid";

export default function DuesPage() {
  const [states, setStates] = useState<Record<string, QueueState>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const queue = useMemo(
    () =>
      MEMBERS.filter((m) => m.duesPaise > 0).sort((a, b) =>
        (a.duesSince ?? "").localeCompare(b.duesSince ?? ""),
      ),
    [],
  );

  const stillPending = queue.filter(
    (m) => (states[m.id] ?? "pending") !== "paid",
  );
  const pendingTotal = stillPending.reduce((sum, m) => sum + m.duesPaise, 0);

  function upiLink(memberId: string, name: string, duesPaise: number) {
    return buildUpiPayload({
      vpa: GYM.upiVpa,
      payeeName: "Iron Paradise Fitness",
      amountPaise: duesPaise,
      note: `Membership dues ${memberId} ${name}`,
    });
  }

  async function copyLink(memberId: string, link: string) {
    try {
      await navigator.clipboard.writeText(link);
      setCopiedId(memberId);
    } catch {
      // Clipboard can be blocked; the link text is visible to copy by hand.
      setCopiedId(null);
    }
  }

  return (
    <>
      <h1>Dues &amp; UPI recovery</h1>
      <p className="sub">
        {stillPending.length} member(s) still owe{" "}
        {formatPaiseShort(pendingTotal)} · oldest dues first · UPI id is a
        demo VPA, so links will not collect real money
      </p>

      <div className="panel">
        <table>
          <thead>
            <tr>
              <th>Member</th>
              <th className="num">Amount due</th>
              <th>Due since</th>
              <th>UPI payment link</th>
              <th>Queue</th>
            </tr>
          </thead>
          <tbody>
            {queue.map((m) => {
              const state = states[m.id] ?? "pending";
              const link = upiLink(m.id, m.name, m.duesPaise);
              const overdueDays = m.duesSince
                ? daysBetween(m.duesSince, TODAY)
                : 0;
              return (
                <tr key={m.id}>
                  <td>
                    {m.name}
                    <div className="muted">
                      {m.id} · {m.phone}
                    </div>
                  </td>
                  <td className="num">{formatPaiseShort(m.duesPaise)}</td>
                  <td>
                    {m.duesSince ? formatDate(m.duesSince) : "—"}
                    <div className="muted">{overdueDays} day(s) overdue</div>
                  </td>
                  <td>
                    <div className="mono">{link}</div>
                    <button
                      className="secondary"
                      onClick={() => copyLink(m.id, link)}
                    >
                      {copiedId === m.id ? "Copied" : "Copy link"}
                    </button>
                  </td>
                  <td>
                    <span
                      className={`badge ${state === "paid" ? "done" : state === "reminded" ? "expiring" : "pending"}`}
                    >
                      {state}
                    </span>
                    <div style={{ marginTop: 8, display: "flex", gap: 6 }}>
                      <button
                        className="secondary"
                        disabled={state !== "pending"}
                        onClick={() =>
                          setStates((s) => ({ ...s, [m.id]: "reminded" }))
                        }
                      >
                        Mark reminded
                      </button>
                      <button
                        disabled={state === "paid"}
                        onClick={() =>
                          setStates((s) => ({ ...s, [m.id]: "paid" }))
                        }
                      >
                        Mark paid
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="muted">
        Full Fitness Kernel: this queue sends WhatsApp reminders with a UPI
        QR automatically, and marks members paid when money lands — no
        front-desk chasing.{" "}
        <a href="https://fitnesskernel.vyuhasystems.com">
          fitnesskernel.vyuhasystems.com
        </a>
      </p>
    </>
  );
}
