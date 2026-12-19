// Run with: npm test  (node's built-in test runner, no extra deps)
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildUpiPayload } from "../lib/upi.ts";

test("payload carries vpa, name, amount in rupees, INR and note", () => {
  const payload = buildUpiPayload({
    vpa: "ironparadise.demo@upi",
    payeeName: "Iron Paradise Fitness",
    amountPaise: 150000,
    note: "Membership dues FK-007 Arjun Nair",
  });
  assert.ok(payload.startsWith("upi://pay?"));
  const params = new URLSearchParams(payload.slice("upi://pay?".length));
  assert.equal(params.get("pa"), "ironparadise.demo@upi");
  assert.equal(params.get("pn"), "Iron Paradise Fitness");
  assert.equal(params.get("am"), "1500.00");
  assert.equal(params.get("cu"), "INR");
  assert.equal(params.get("tn"), "Membership dues FK-007 Arjun Nair");
});

test("paise amounts keep two decimals, spaces use %20 not +", () => {
  const payload = buildUpiPayload({
    vpa: "demo@upi",
    payeeName: "A B Gym",
    amountPaise: 99950,
    note: "test note",
  });
  assert.match(payload, /am=999\.50/);
  assert.ok(!payload.includes("+"));
});
