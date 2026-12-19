# Fitness Kernel — Trial Demo

A free trial slice of **Fitness Kernel**, the gym management software I
build for Indian gyms. The full product runs real gyms (first customer:
Healion Fitness) with WhatsApp automation, AI retention digests, UPI
collections, GST billing and multi-branch support:
**[fitnesskernel.vyuhasystems.com](https://fitnesskernel.vyuhasystems.com)**

This repo is the demo version: one sample gym ("Iron Paradise Fitness"),
24 made-up members, no accounts, nothing saved. It exists so a gym owner
can click through the daily workflow, and so anyone evaluating my work
can read real product code instead of a tutorial project.

> Demo data only. Names, phone numbers, the GSTIN and the UPI id are all
> made up. "Today" is pinned to 19 Dec 2026 so the expiring/overdue
> examples stay stable whenever you open it.

## What's inside

| Screen | What it shows |
| --- | --- |
| **Owner dashboard** | Active members, collections this month, dues pending, expiring this week, churn risk — all calculated from the member data, nothing hard-coded |
| **Members** | Search by name/phone/code, filter by status, expiry states (active / expiring soon / expired) |
| **GST invoice** | Tax-inclusive or exclusive, CGST/SGST split, financial-year invoice numbers, amount in words, print view |
| **Dues & UPI** | Oldest dues first, UPI payment link per member (demo VPA), reminded/paid queue states |
| **QR check-in** | Member code entry standing in for a QR scan, attendance log, duplicate check-in guard, expired-membership warning |
| **Churn call list** | Transparent scoring — days away, expiry, pending dues — ranked with a plain-English reason for every point |

## Trial vs full Fitness Kernel

| | This trial | Full product |
| --- | --- | --- |
| Members, plans, expiry tracking | ✅ sample data | ✅ your real data |
| GST invoices | ✅ | ✅ + filing-ready reports |
| Dues list + UPI links | ✅ demo VPA | ✅ your UPI id, auto-reconciled |
| QR check-in | ✅ code entry | ✅ scanner + member app |
| Churn call list | ✅ scoring logic | ✅ + AI digest & WhatsApp nudges |
| WhatsApp reminders/receptionist | ❌ | ✅ |
| Accounts, staff roles, permissions | ❌ | ✅ |
| Multi-branch / multi-gym tenancy | ❌ | ✅ |
| Payroll, class booking, athlete app | ❌ | ✅ |
| Data persistence | resets on refresh | ✅ database-backed |

Gym owners: the full version is at
[fitnesskernel.vyuhasystems.com](https://fitnesskernel.vyuhasystems.com).

## Architecture notes

- **Next.js App Router + TypeScript.** Dashboard and churn pages are
  server components; the interactive screens (search, invoice form,
  dues queue, check-in) are client components. No CSS framework — one
  plain stylesheet, because an admin tool does not need more.
- **Business logic lives in `lib/`, not in pages.** `lib/gst.ts`,
  `lib/churn.ts`, `lib/upi.ts`, `lib/members.ts` are pure functions.
  Pages only render what the lib returns, which is what makes the
  maths unit-testable.
- **Money is integer paise everywhere.** ₹1,500 is stored as `150000`.
  Floats in invoices eventually produce one-paisa mismatches; integers
  do not drift. The CGST/SGST split gives the odd paisa to CGST so the
  two halves always add back to the GST total.
- **Churn scoring is explainable on purpose.** No model, just weighted
  signals (absence, expiry, dues, new-member risk) where every point
  carries a reason the owner can read before calling. The full product
  feeds the same signals into an AI digest.
- **Dates are `YYYY-MM-DD` strings** with UTC day maths, so timezones
  never shift an expiry by a day.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # unit tests (node test runner, no extra deps)
npm run build   # production build — all routes prerender static
```

Try on the check-in screen: `FK-002` (normal), `FK-001` (already
checked in — duplicate blocked), `FK-007` (expired membership),
`FK-999` (unknown code).

## Tests

17 unit tests cover the parts where being wrong costs money or trust:
GST inclusive/exclusive maths, odd-paisa CGST/SGST split, invoice
numbering across the April–March financial year, amount-in-words,
churn scoring steps and cap, call-list ranking, and the UPI payload
format.

## About the author

Built by **Manjeet Ahuja** — full-stack web developer (WordPress/PHP/
JavaScript, Next.js) with technical SEO and e-commerce operations
experience, based in Rajkot, India and relocating to Brisbane,
Australia. Portfolio: [manjeetahuja.online](https://manjeetahuja.online)

Topics: `nextjs` `typescript` `gym-management` `saas` `india` `gst` `upi`
