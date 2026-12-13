"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FileSpreadsheet,
  ReceiptText,
  ShieldCheck,
} from "lucide-react";

const ZOHO_PILLARS = [
  {
    icon: ReceiptText,
    title: "Live GST & E-Invoicing",
    desc: "Practice GSTR-1, GSTR-3B, e-Way Bills, and automated tax compliance.",
  },
  {
    icon: FileSpreadsheet,
    title: "Automated Bank Reconciliation",
    desc: "Master real-time bank feeds, multi-currency ledgers, and vendor payables.",
  },
  {
    icon: ShieldCheck,
    title: "TDS, Payroll & Finalisation",
    desc: "Prepare P&L statements, balance sheets, and audit-ready financial reports.",
  },
  {
    icon: Award,
    title: "Official Zoho Certification",
    desc: "Prepare for industry-recognised Zoho Books certification & placement drives.",
  },
];

export function ZohoSpotlightSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="zoho-spotlight-heading"
      className="relative overflow-hidden bg-[#111111] py-16 text-white md:py-24"
    >
      {/* Signature Diagonal Red Slash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-full w-80 -skew-x-12 bg-gradient-to-b from-[#B5121B]/25 via-[#B5121B]/10 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#F2B400]/10 blur-3xl"
      />

      <div className="container-page relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Narrative */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F2B400]/40 bg-[#F2B400]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F2B400]">
              <Award className="h-3.5 w-3.5" />
              <span>Official Zoho Partner</span>
            </div>

            <h2
              id="zoho-spotlight-heading"
              className="heading-2 mt-4 text-white"
            >
              Master Cloud Accounting with{" "}
              <span className="text-[#F2B400]">Zoho Books</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-white/80 md:text-base">
              Srikara Academy is an Official Zoho Partner for Zoho Books
              Training in Coimbatore—giving commerce & finance students
              direct hands-on mastery on the cloud accounting platform used by
              modern businesses worldwide.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-white/90">
              {[
                "100% Practical Cloud Accounting Workflows",
                "Combined Tally Prime + Zoho Books + GST Mastery",
                "High Demand Across CA Firms & Corporate Finance Teams",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F2B400]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/courses/accounting-finance-taxation"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#B5121B] px-6 text-sm font-bold text-white transition-colors hover:bg-[#8F0010]"
              >
                <span>Explore Zoho Books & Accounting</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/book-demo"
                className="inline-flex h-12 items-center rounded-xl border border-white/25 bg-white/5 px-5 text-sm font-bold text-white transition-colors hover:border-[#F2B400] hover:text-[#F2B400]"
              >
                Book Free Demo
              </Link>
            </div>
          </motion.div>

          {/* Right 2x2 Dark Contrast Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {ZOHO_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group rounded-2xl border border-white/10 bg-[#1B1B1B] p-6 transition-all duration-300 hover:border-[#F2B400]/50 hover:bg-[#222222]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B5121B]/20 text-[#F2B400] transition-colors group-hover:bg-[#B5121B] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                    {item.desc}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
