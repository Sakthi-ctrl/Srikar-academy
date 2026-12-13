"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpenCheck,
  Briefcase,
  Code2,
  FileCheck2,
  Infinity as InfinityIcon,
  MessageSquareQuote,
} from "lucide-react";

interface StudyPillar {
  number: string;
  title: string;
  description: string;
  tag: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: "crimson" | "gold" | "obsidian";
}

const STUDY_PILLARS: StudyPillar[] = [
  {
    number: "01",
    title: "Job-focused Curriculum",
    description:
      "Syllabus updated every 6 months to match what companies are actually asking for.",
    tag: "Updated Bi-Annually",
    icon: BookOpenCheck,
    accent: "crimson",
  },
  {
    number: "02",
    title: "Industry Expert Trainers",
    description:
      "Learn from professionals who are currently working in top MNCs.",
    tag: "MNC Practitioners",
    icon: Briefcase,
    accent: "obsidian",
  },
  {
    number: "03",
    title: "Lifetime Support",
    description:
      "Our mentorship doesn't end with the course. We support your career growth",
    tag: "Continuous Mentorship",
    icon: InfinityIcon,
    accent: "gold",
  },
  {
    number: "04",
    title: "Daily Practice",
    description:
      "Assignments and coding challenges everyday to build muscle memory.",
    tag: "Hands-On Mastery",
    icon: Code2,
    accent: "obsidian",
  },
  {
    number: "05",
    title: "Portfolio Building",
    description:
      "We help you build a LinkedIn profile and Resume that gets shortlisted.",
    tag: "Recruiter Ready",
    icon: FileCheck2,
    accent: "crimson",
  },
  {
    number: "06",
    title: "Mock Interviews",
    description:
      "Face simulated interviews to remove fear and anxiety before the real one.",
    tag: "Interview Confidence",
    icon: MessageSquareQuote,
    accent: "gold",
  },
];

const ACCENT_ICON_STYLES: Record<StudyPillar["accent"], string> = {
  crimson:
    "bg-[#B90012]/10 text-[#B90012] border-[#B90012]/20 group-hover:bg-[#B90012] group-hover:text-white group-hover:border-[#B90012]",
  obsidian:
    "bg-[#111111]/8 text-[#111111] border-[#111111]/15 group-hover:bg-[#111111] group-hover:text-[#F2B400] group-hover:border-[#111111]",
  gold:
    "bg-[#F2B400]/15 text-[#9A7100] border-[#F2B400]/35 group-hover:bg-[#F2B400] group-hover:text-[#111111] group-hover:border-[#F2B400]",
};

export function WhyStudyHereSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="why-study-here-heading"
      className="relative overflow-hidden bg-[#F5F5F5]/75 py-20 md:py-24 border-b border-[#E5E5E5]"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(#D4D4D4 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#B90012]/[0.04] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-[#F2B400]/[0.06] blur-3xl"
      />

      <div className="container-page relative z-10">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B90012]/20 bg-white px-4 py-1.5 shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-[#B90012]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B90012]">
              WHY STUDY HERE
            </span>
          </div>

          <h2
            id="why-study-here-heading"
            className="mt-5 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]"
          >
            Training Designed for{" "}
            <span className="relative inline-block text-[#B90012]">
              Real Jobs
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-[#F2B400]"
              />
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#555555] sm:text-[17px]">
            Our courses are designed based on current industry requirements,
            ensuring students gain practical skills that companies are looking
            for.
          </p>
        </motion.div>

        {/* 6-Card Corporate Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STUDY_PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;

            return (
              <motion.article
                key={pillar.number}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -5, transition: { duration: 0.22, ease: "easeOut" } }
                }
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white p-7 shadow-xs transition-all duration-300 hover:border-[#B90012]/35 hover:shadow-[0_18px_40px_-18px_rgba(17,17,17,0.16)]"
              >
                {/* Top animated corporate accent bar */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#B90012] via-[#B90012] to-[#F2B400] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <div>
                  {/* Card Top Row: Icon + Number */}
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-300 ${ACCENT_ICON_STYLES[pillar.accent]}`}
                    >
                      <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                    </div>

                    <span className="font-mono text-xs font-bold tracking-widest text-[#999999] transition-colors duration-300 group-hover:text-[#B90012]">
                      {pillar.number}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="mt-6 text-lg font-bold tracking-tight text-[#111111] transition-colors duration-200 group-hover:text-[#B90012]">
                    {pillar.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#666666]">
                    {pillar.description}
                  </p>
                </div>

                {/* Footer Metadata Strip */}
                <div className="mt-6 flex items-center justify-between border-t border-[#F0F0F0] pt-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#777777]">
                    {pillar.tag}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-6 rounded-full bg-[#E5E5E5] transition-all duration-300 group-hover:w-10 group-hover:bg-[#F2B400]"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
