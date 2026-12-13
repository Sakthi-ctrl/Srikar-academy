"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, HelpCircle } from "lucide-react";

const FAQS = [
  {
    q: "Do I need prior coding or accounting experience to join?",
    a: "No prior experience is required for our foundational tracks. Every programme starts from core fundamentals and progresses through guided daily labs to real-world projects.",
  },
  {
    q: "How does placement support work at Srikara Academy?",
    a: "Our placement cell works with 120+ hiring partners across Coimbatore, Chennai, and Bengaluru. You receive ATS resume workshops, LinkedIn optimisation, technical + HR mock interviews, and direct interview scheduling.",
  },
  {
    q: "What is special about Srikara's Zoho Books training?",
    a: "Srikara Academy is an Official Zoho Partner for Zoho Books Training. You practice live GST return filing, e-invoicing, bank reconciliation, and financial reporting—plus prepare for official Zoho certification.",
  },
  {
    q: "Are weekend, evening, or live online batches available?",
    a: "Yes. You can choose weekday classroom sessions at our Gandhipuram (Coimbatore) campus, weekend batches for working professionals, or interactive live online sessions.",
  },
  {
    q: "Can I pay the course fee in 0% EMI instalments?",
    a: "Yes, flexible 0% interest monthly instalments (3, 6, or 9 months) and merit scholarships are available across all career tracks.",
  },
];

export function BlogFaqSection() {
  const prefersReduced = useReducedMotion();
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  return (
    <section
      aria-labelledby="blog-faq-heading"
      className="border-b border-[#E5E5E5] bg-white py-16 md:py-24"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B5121B]/20 bg-[#F5F5F5] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B5121B]">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Got Questions?</span>
            </div>
            <h2
              id="blog-faq-heading"
              className="heading-2 mt-3 text-[#111111]"
            >
              Frequently Asked{" "}
              <span className="text-[#B5121B]">Questions</span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#666666]">
              Everything you need to know about batches, certifications, EMI
              plans, and placement support in Coimbatore.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#B5121B] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#8F0010]"
            >
              <span>Talk to an Advisor</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#FAFAFA] transition-colors hover:border-[#B5121B]/35"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-bold text-[#111111] sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#B5121B] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={
                          prefersReduced
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReduced
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[#E5E5E5] bg-white px-5 py-4 text-sm leading-relaxed text-[#666666]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
