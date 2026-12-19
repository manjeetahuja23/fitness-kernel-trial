// Run with: npm test  (node's built-in test runner, no extra deps)
import { test } from "node:test";
import assert from "node:assert/strict";
import { churnCallList, scoreMember } from "../lib/churn.ts";
import { MEMBERS, TODAY, type Member } from "../lib/seed.ts";

function member(overrides: Partial<Member>): Member {
  return {
    id: "FK-900",
    name: "Test Member",
    phone: "90000 00000",
    plan: "Monthly",
    joinedOn: "2026-01-01",
    expiresOn: "2027-06-01",
    lastVisitOn: TODAY,
    duesPaise: 0,
    duesSince: null,
    ...overrides,
  };
}

test("happy member scores zero with no reasons", () => {
  const result = scoreMember(member({}), TODAY);
  assert.equal(result.score, 0);
  assert.equal(result.band, "low");
  assert.deepEqual(result.reasons, []);
});

test("absence points step up at 4, 8 and 15 days", () => {
  assert.equal(scoreMember(member({ lastVisitOn: "2026-12-15" }), TODAY).score, 12);
  assert.equal(scoreMember(member({ lastVisitOn: "2026-12-11" }), TODAY).score, 25);
  assert.equal(scoreMember(member({ lastVisitOn: "2026-12-04" }), TODAY).score, 35);
});

test("expired beats expiring-soon, expiring today is named", () => {
  const expired = scoreMember(member({ expiresOn: "2026-12-14" }), TODAY);
  assert.equal(expired.score, 35);
  assert.match(expired.reasons.join(" "), /expired 5 day/);

  const today = scoreMember(member({ expiresOn: TODAY }), TODAY);
  assert.equal(today.score, 25);
  assert.match(today.reasons.join(" "), /expires today/);
});

test("dues add points, old dues add more", () => {
  const recent = scoreMember(
    member({ duesPaise: 150000, duesSince: "2026-12-15" }),
    TODAY,
  );
  assert.equal(recent.score, 20);

  const old = scoreMember(
    member({ duesPaise: 150000, duesSince: "2026-11-29" }),
    TODAY,
  );
  assert.equal(old.score, 30);
});

test("new members get the early-quit points", () => {
  const result = scoreMember(member({ joinedOn: "2026-12-10" }), TODAY);
  assert.equal(result.score, 10);
});

test("score is capped at 100 and banded high", () => {
  const worst = scoreMember(
    member({
      joinedOn: "2026-12-01",
      expiresOn: "2026-12-10",
      lastVisitOn: "2026-11-20",
      duesPaise: 400000,
      duesSince: "2026-11-25",
    }),
    TODAY,
  );
  assert.equal(worst.score, 100);
  assert.equal(worst.band, "high");
  assert.ok(worst.reasons.length >= 4);
});

test("call list is ranked, excludes zero scores, uses seed data", () => {
  const list = churnCallList(MEMBERS, TODAY);
  assert.ok(list.length > 0);
  assert.ok(list.every((c) => c.score > 0));
  for (let i = 1; i < list.length; i++) {
    assert.ok(list[i - 1].score >= list[i].score);
  }
  // Neha Kulkarni: expired 20 days ago, away 24 days, dues pending
  // since expiry, and joined under 60 days ago. Full marks, sadly.
  assert.equal(list[0].member.name, "Neha Kulkarni");
  assert.equal(list[0].score, 100);
  assert.equal(list[0].band, "high");
});
