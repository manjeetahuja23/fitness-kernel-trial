import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { GYM } from "@/lib/seed";

export const metadata: Metadata = {
  title: "Fitness Kernel Trial — Gym CRM Demo",
  description:
    "Trial demo of Fitness Kernel, gym management software for Indian gyms: members, GST invoices, UPI dues recovery, QR check-in and churn call list. Seed data only.",
};

const NAV = [
  { href: "/", label: "Dashboard" },
  { href: "/members", label: "Members" },
  { href: "/invoice", label: "GST Invoice" },
  { href: "/dues", label: "Dues & UPI" },
  { href: "/checkin", label: "Check-in" },
  { href: "/churn", label: "Churn Calls" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="trial-banner">
          Trial demo with sample data — the full Fitness Kernel (WhatsApp
          automation, AI retention, multi-branch, real payments) is at{" "}
          <a href="https://fitnesskernel.vyuhasystems.com">
            fitnesskernel.vyuhasystems.com
          </a>
        </div>

        <header className="topbar">
          <div>
            <div className="gym-name">{GYM.name}</div>
            <div className="gym-city">{GYM.city} · Fitness Kernel Trial</div>
          </div>
          <nav>
            {NAV.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </header>

        <main className="page">{children}</main>

        <footer className="footer">
          Demo only — members, amounts and the UPI id are made up, and
          nothing you type here is saved. Built by Manjeet Ahuja, the
          developer behind Fitness Kernel.
        </footer>
      </body>
    </html>
  );
}
