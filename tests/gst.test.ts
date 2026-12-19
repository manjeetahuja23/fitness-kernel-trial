// Run with: npm test  (node's built-in test runner, no extra deps)
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  amountInWords,
  gstFromExclusive,
  gstFromInclusive,
  invoiceNumber,
} from "../lib/gst.ts";

test("inclusive: Rs 1,770 at 18% splits back to 1,500 + 270", () => {
  const bill = gstFromInclusive(177000, 18);
  assert.equal(bill.taxablePaise, 150000);
  assert.equal(bill.gstPaise, 27000);
  assert.equal(bill.cgstPaise, 13500);
  assert.equal(bill.sgstPaise, 13500);
  assert.equal(bill.totalPaise, 177000);
});

test("inclusive: monthly plan Rs 1,500 at 18%", () => {
  const bill = gstFromInclusive(150000, 18);
  // 150000 * 100 / 118 = 127118.64 -> taxable rounds to 127119
  assert.equal(bill.taxablePaise, 127119);
  assert.equal(bill.gstPaise, 22881);
  assert.equal(bill.cgstPaise + bill.sgstPaise, bill.gstPaise);
  assert.equal(bill.taxablePaise + bill.gstPaise, 150000);
});

test("exclusive: tax added on top of taxable value", () => {
  const bill = gstFromExclusive(400000, 18); // quarterly plan
  assert.equal(bill.gstPaise, 72000);
  assert.equal(bill.cgstPaise, 36000);
  assert.equal(bill.sgstPaise, 36000);
  assert.equal(bill.totalPaise, 472000);
});

test("odd paisa: CGST takes the extra paisa, split still adds up", () => {
  // 101 paise GST cannot halve evenly.
  const bill = gstFromExclusive(10100, 1); // 1% of Rs 101 = 101 paise
  assert.equal(bill.gstPaise, 101);
  assert.equal(bill.cgstPaise, 51);
  assert.equal(bill.sgstPaise, 50);
  assert.equal(bill.cgstPaise + bill.sgstPaise, bill.gstPaise);
});

test("zero rate and zero amount stay zero", () => {
  assert.equal(gstFromInclusive(150000, 0).gstPaise, 0);
  assert.equal(gstFromInclusive(150000, 0).taxablePaise, 150000);
  assert.equal(gstFromExclusive(0, 18).totalPaise, 0);
});

test("negative inputs are rejected", () => {
  assert.throws(() => gstFromInclusive(-100, 18));
  assert.throws(() => gstFromExclusive(100, -5));
});

test("invoice number uses Indian financial year (Apr-Mar)", () => {
  assert.equal(invoiceNumber(42, "2026-12-19"), "FK/2026-27/0042");
  assert.equal(invoiceNumber(1, "2027-02-10"), "FK/2026-27/0001");
  assert.equal(invoiceNumber(7, "2027-04-01"), "FK/2027-28/0007");
});

test("amount in words, Indian numbering", () => {
  assert.equal(amountInWords(150000), "Rupees One Thousand Five Hundred Only");
  assert.equal(amountInWords(1200000), "Rupees Twelve Thousand Only");
  assert.equal(
    amountInWords(12345678),
    "Rupees One Lakh Twenty Three Thousand Four Hundred Fifty Six and Seventy Eight Paise Only",
  );
  assert.equal(amountInWords(0), "Rupees Zero Only");
});
