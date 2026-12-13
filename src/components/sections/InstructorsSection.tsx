"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Award, Briefcase, Code2, RotateCw } from "lucide-react";

interface Instructor {
  id: string;
  name: string;
  initials: string;
  role: string;
  domain: string;
  experience: string;
  highlights: string[];
  bio: string;
}

const INSTRUCTORS: Instructor[] = [
  {
    id: "i1",
    name: "Aravind Krishnan",
    initials: "AK",
    role: "Principal Full Stack & AI Architect",
    domain: "Java · Python · GenAI",
    experience: "12+ Years Industry Exp.",
    highlights: ["Ex-Tech Lead (MNC)", "40+ Production Deployments", "System Design Mentor"],
    bio: "Guides students from core programming syntax to deploying scalable full-stack & LLM applications with clean architecture.",
  },
  {
    id: "i2",
    name: "Divya Narayanan",
    initials: "DN",
    role: "Lead Data Analytics & BI Mentor",
    domain: "SQL · Power BI · Python ML",
    experience: "10+ Years Industry Exp.",
    highlights: ["Enterprise BI Specialist", "Real Dataset Case Studies", "Mock Interview Coach"],
    bio: "Trains learners to turn raw business datasets into executive Power BI dashboards and SQL-backed analytics pipelines.",
  },
  {
    id: "i3",
    name: "Senthil Kumar R.",
    initials: "SK",
    role: "Senior Finance & Zoho Books Trainer",
    domain: "Zoho Books · Tally · GST",
    experience: "14+ Years Industry Exp.",
    highlights: ["Certified Zoho Trainer", "GST & Income Tax Practice", "Audit Workflow Mentor"],
    bio: "Specialises in practical cloud accounting, GST return filing, TDS reconciliation, and interview prep for finance roles.",
  },
  {
    id: "i4",
    name: "Priya Dharshini V.",
    initials: "PD",
    role: "Digital Growth & UI/UX Lead",
    domain: "Figma · SEO · Performance Ads",
    experience: "9+ Years Industry Exp.",
    highlights: ["Portfolio & Case Studies", "Live Meta & Google Ads", "AI Creative Workflows"],
    bio: "Mentors aspiring designers and marketers to build 30-day Figma portfolios and run ROI-driven digital campaigns.",
  },
];

export function InstructorsSection() {
  const prefersReduced = useReducedMotion();
  const [flippedId, setFlippedId] = React.useState<string | null>(null);

  return (
    <section
      aria-labelledby="instructors-heading"
      className="relative border-b border-[#E5E5E5] bg-[#F5F5F5]/75 py-16 md:py-24"
    >
      <div className="container-page">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B5121B]/20 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B5121B]">
              <span className="signature-slash" />
              <span>Expert Faculty</span>
            </div>
            <h2
              id="instructors-heading"
              className="heading-2 mt-3 text-[#111111]"
            >
              Learn From{" "}
              <span className="text-[#B5121B]">Industry Practitioners</span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#666666] md:text-base">
              Hover or tap any mentor card to explore their industry background
              and training focus.
            </p>
          </div>

          <Link
            href="/book-demo"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#111111] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#B5121B]"
          >
            <span>Book 1-on-1 Mentor Demo</span>
            <ArrowRight className="h-4 w-4 text-[#F2B400]" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INSTRUCTORS.map((inst, idx) => {
            const isFlipped = flippedId === inst.id;

            return (
              <motion.div
                key={inst.id}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                onMouseEnter={() => setFlippedId(inst.id)}
                onMouseLeave={() => setFlippedId(null)}
                onClick={() => setFlippedId(isFlipped ? null : inst.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setFlippedId(isFlipped ? null : inst.id);
                  }
                }}
                aria-label={`${inst.name}, ${inst.role}. Activate to flip mentor details.`}
                className="group relative h-[320px] cursor-pointer [perspective:1000px]"
              >
                <div
                  className={`relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] ${
                    isFlipped ? "[transform:rotateY(180deg)]" : ""
                  }`}
                >
                  {/* Front Face */}
                  <div className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#E5E5E5] bg-white p-6 shadow-xs [backface-visibility:hidden]">
                    <div>
                      <div className="flex items-start justify-between">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#B5121B] to-[#111111] text-lg font-extrabold text-white shadow-sm">
                          {inst.initials}
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F5] px-2.5 py-1 text-[10px] font-bold text-[#666666]">
                          <RotateCw className="h-3 w-3 text-[#B5121B]" />
                          Details
                        </span>
                      </div>

                      <p className="mt-5 text-[11px] font-bold uppercase tracking-wider text-[#B5121B]">
                        {inst.domain}
                      </p>
                      <h3 className="mt-1 text-lg font-extrabold text-[#111111]">
                        {inst.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#666666]">
                        {inst.role}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#F0F0F0] pt-4 text-xs font-semibold text-[#111111]">
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5 text-[#B5121B]" />
                        {inst.experience}
                      </span>
                      <Award className="h-4 w-4 text-[#F2B400]" />
                    </div>
                  </div>

                  {/* Back Face */}
                  <div className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#292929] bg-[#111111] p-6 text-white shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#F2B400]">
                          Mentor Profile
                        </span>
                        <Code2 className="h-4 w-4 text-[#B5121B]" />
                      </div>
                      <h3 className="mt-2 text-base font-extrabold text-white">
                        {inst.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-white/80">
                        {inst.bio}
                      </p>
                      <ul className="mt-4 space-y-1.5 text-xs text-white/90">
                        {inst.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#F2B400]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href="/book-demo"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#B5121B] py-2.5 text-xs font-bold text-white hover:bg-[#8F0010]"
                    >
                      <span>Attend Demo Session</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
