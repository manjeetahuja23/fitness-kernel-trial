"use client";

import { useMemo, useState } from "react";
import { GYM, MEMBERS, PLANS, TODAY } from "@/lib/seed";
import {
  amountInWords,
  gstFromExclusive,
  gstFromInclusive,
  invoiceNumber,
} from "@/lib/gst";
import { formatPaise, rupeesToPaise } from "@/lib/money";
import { formatDate } from "@/lib/dates";

// GST invoice generator. Gyms quote memberships tax-inclusive, so
// that is the default; the toggle covers the other case. All maths
// runs through lib/gst.ts in integer paise (unit-tested).
export default function InvoicePage() {
  const [memberId, setMemberId] = useState(MEMBERS[0].id);
  const [planName, setPlanName] = useState(PLANS[0].name);
  const [amountRupees, setAmountRupees] = useState("1500");
  const [rate, setRate] = useState(18);
  const [inclusive, setInclusive] = useState(true);
  const [sequence, setSequence] = useState(42);

  const member = MEMBERS.find((m) => m.id === memberId) ?? MEMBERS[0];

  const bill = useMemo(() => {
    const paise = rupeesToPaise(Number(amountRupees) || 0);
    return inclusive
      ? gstFromInclusive(paise, rate)
      : gstFromExclusive(paise, rate);
  }, [amountRupees, rate, inclusive]);

  function pickPlan(name: string) {
    setPlanName(name);
    const plan = PLANS.find((p) => p.name === name);
    if (plan) setAmountRupees(String(plan.pricePaise / 100));
  }

  return (
    <>
      <h1>GST invoice</h1>
      <p className="sub">
        Pick a member and plan, check the CGST/SGST split, then print.
        Amounts are calculated in paise so the split always adds up.
      </p>

      <div className="panel no-print">
        <div className="form-grid">
          <div>
            <label htmlFor="member">Member</label>
            <select
              id="member"
              value={memberId}
              onChange={(e) => setMemberId(e.target.value)}
            >
              {MEMBERS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.id})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="plan">Plan</label>
            <select
              id="plan"
              value={planName}
              onChange={(e) => pickPlan(e.target.value)}
            >
              {PLANS.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.name} — {formatPaise(p.pricePaise)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="amount">Amount (₹)</label>
            <input
              id="amount"
              type="number"
              min="0"
              step="1"
              value={amountRupees}
              onChange={(e) => setAmountRupees(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="rate">GST rate</label>
            <select
              id="rate"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
            >
              <option value={0}>0%</option>
              <option value={5}>5%</option>
              <option value={12}>12%</option>
              <option value={18}>18%</option>
              <option value={28}>28%</option>
            </select>
          </div>
          <div>
            <label htmlFor="inclusive">Amount is</label>
            <select
              id="inclusive"
              value={inclusive ? "inclusive" : "exclusive"}
              onChange={(e) => setInclusive(e.target.value === "inclusive")}
            >
              <option value="inclusive">GST inclusive</option>
              <option value="exclusive">Before GST</option>
            </select>
          </div>
        </div>
        <button onClick={() => window.print()}>Print invoice</button>{" "}
        <button
          className="secondary"
          onClick={() => setSequence((s) => s + 1)}
        >
          Next invoice number
        </button>
      </div>

      <div className="invoice">
        <div className="invoice-head">
          <div>
            <h2>{GYM.name}</h2>
            <div className="muted">
              {GYM.city}
              <br />
              GSTIN: {GYM.gstin} (sample)
            </div>
          </div>
          <div>
            <div>
              <strong>Tax Invoice</strong>
            </div>
            <div className="muted">
              No: {invoiceNumber(sequence, TODAY)}
              <br />
              Date: {formatDate(TODAY)}
            </div>
          </div>
        </div>

        <p>
          Billed to: <strong>{member.name}</strong> ({member.id}) ·{" "}
          {member.phone}
        </p>

        <table>
          <thead>
            <tr>
              <th>Description</th>
              <th className="num">Taxable value</th>
              <th className="num">CGST ({rate / 2}%)</th>
              <th className="num">SGST ({rate / 2}%)</th>
              <th className="num">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Gym membership — {planName} plan</td>
              <td className="num">{formatPaise(bill.taxablePaise)}</td>
              <td className="num">{formatPaise(bill.cgstPaise)}</td>
              <td className="num">{formatPaise(bill.sgstPaise)}</td>
              <td className="num">{formatPaise(bill.totalPaise)}</td>
            </tr>
            <tr className="total-row">
              <td>Total payable</td>
              <td className="num">{formatPaise(bill.taxablePaise)}</td>
              <td className="num">{formatPaise(bill.cgstPaise)}</td>
              <td className="num">{formatPaise(bill.sgstPaise)}</td>
              <td className="num">{formatPaise(bill.totalPaise)}</td>
            </tr>
          </tbody>
        </table>

        <p className="muted">
          Amount in words: {amountInWords(bill.totalPaise)}
          <br />
          SAC 999723 (physical well-being services). This is a demo invoice
          from the Fitness Kernel trial — not a real tax document.
        </p>
      </div>
    </>
  );
}
