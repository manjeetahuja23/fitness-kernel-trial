"use client";

import { useMemo, useState } from "react";
import { MEMBERS, TODAY } from "@/lib/seed";
import { memberStatus, type MemberStatus } from "@/lib/members";
import { formatPaiseShort } from "@/lib/money";
import { daysBetween, formatDate } from "@/lib/dates";

const STATUS_LABEL: Record<MemberStatus, string> = {
  active: "Active",
  expiring: "Expiring soon",
  expired: "Expired",
};

export default function MembersPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | MemberStatus | "dues">("all");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MEMBERS.filter((m) => {
      if (filter === "dues" && m.duesPaise === 0) return false;
      if (
        filter !== "all" &&
        filter !== "dues" &&
        memberStatus(m, TODAY) !== filter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.phone.replace(/\s/g, "").includes(q.replace(/\s/g, "")) ||
        m.id.toLowerCase().includes(q)
      );
    }).sort((a, b) => a.expiresOn.localeCompare(b.expiresOn));
  }, [query, filter]);

  return (
    <>
      <h1>Members</h1>
      <p className="sub">
        {visible.length} of {MEMBERS.length} members · sorted by expiry, so
        renewals due soonest sit on top
      </p>

      <div className="toolbar">
        <input
          type="search"
          placeholder="Search name, phone or member code (FK-007)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as typeof filter)}
        >
          <option value="all">All members</option>
          <option value="active">Active</option>
          <option value="expiring">Expiring soon</option>
          <option value="expired">Expired</option>
          <option value="dues">Dues pending</option>
        </select>
      </div>

      <div className="panel">
        <table>
          <thead>
            <tr>
              <th>Member</th>
              <th>Plan</th>
              <th>Status</th>
              <th>Expires</th>
              <th>Last visit</th>
              <th className="num">Dues</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((m) => {
              const status = memberStatus(m, TODAY);
              const daysLeft = daysBetween(TODAY, m.expiresOn);
              return (
                <tr key={m.id}>
                  <td>
                    {m.name}
                    <div className="muted">
                      {m.id} · {m.phone}
                    </div>
                  </td>
                  <td>{m.plan}</td>
                  <td>
                    <span className={`badge ${status}`}>
                      {STATUS_LABEL[status]}
                    </span>
                  </td>
                  <td>
                    {formatDate(m.expiresOn)}
                    <div className="muted">
                      {daysLeft >= 0
                        ? `${daysLeft} day(s) left`
                        : `${-daysLeft} day(s) ago`}
                    </div>
                  </td>
                  <td>
                    {formatDate(m.lastVisitOn)}
                    <div className="muted">
                      {daysBetween(m.lastVisitOn, TODAY)} day(s) ago
                    </div>
                  </td>
                  <td className="num">
                    {m.duesPaise > 0 ? formatPaiseShort(m.duesPaise) : "—"}
                  </td>
                </tr>
              );
            })}
            {visible.length === 0 && (
              <tr>
                <td colSpan={6} className="muted">
                  No members match that search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
