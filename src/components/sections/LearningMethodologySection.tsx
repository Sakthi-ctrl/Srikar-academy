"use client";

import * as React from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  FolderGit2,
  Laptop,
} from "lucide-react";

const JOURNEY_STAGES = [
  {
    step: "01",
    title: "Learn",
    subtitle: "Concept Mastery",
    desc: "Structured trainer-led sessions that build rock-solid fundamentals.",
    icon: BookOpen,
  },
  {
    step: "02",
    title: "Practice",
    subtitle: "Daily Labs",
    desc: "Hands-on coding challenges, live ledgers, and guided lab drills.",
    icon: Laptop,
  },
  {
    step: "03",
    title: "Project",
    subtitle: "Real Portfolio",
    desc: "Build industry-grade capstone projects verified by senior mentors.",
    icon: FolderGit2,
  },
  {
    step: "04",
    title: "Certify",
    subtitle: "Official Credentials",
    desc: "Earn Srikara & Official Zoho Partner certifications for your resume.",
    icon: Award,
  },
  {
    step: "05",
    title: "Get Placed",
    subtitle: "Career Launch",
    desc: "Mock interviews, ATS resume polish, and direct hiring partner drives.",
    icon: Briefcase,
  },
];

export function LearningMethodologySection() {
  const prefersReduced = useReducedMotion();
  const containerRef = React.useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <section
      ref={containerRef}
      aria-labelledby="learning-journey-heading"
      className="relative overflow-hidden border-b border-[#E5E5E5] bg-[#F5F5F5] py-16 md:py-24"
    >
      <div className="container-page">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B5121B]/20 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B5121B]">
              <span className="signature-slash" />
              <span>Learning Journey</span>
            </div>
            <h2
              id="learning-journey-heading"
              className="heading-2 mt-3 text-[#111111]"
            >
              From Day One to{" "}
              <span className="text-[#B5121B]">Offer Letter</span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#666666] md:text-base">
              A proven 5-stage progression engineered to take you from beginner
              to job-ready professional.
            </p>
          </div>

          <Link
            href="/courses"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#111111] bg-white px-5 py-2.5 text-xs font-bold text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
          >
            <span>Explore All Courses</span>
            <ArrowRight className="h-4 w-4 text-[#B5121B]" />
          </Link>
        </div>

        {/* Scroll-Driven Timeline Track */}
        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-8 hidden h-[3px] rounded-full bg-[#E5E5E5] lg:block"
          >
            <motion.div
              style={
                prefersReduced
                  ? { scaleX: 1, transformOrigin: "left" }
                  : { scaleX: lineScale, transformOrigin: "left" }
              }
              className="h-full w-full rounded-full bg-gradient-to-r from-[#B5121B] via-[#B90012] to-[#F2B400]"
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {JOURNEY_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <motion.article
                  key={stage.step}
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group relative flex flex-col rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B5121B]/40 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#111111] text-white transition-colors group-hover:bg-[#B5121B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-extrabold tracking-widest text-[#B5121B]">
                      {stage.step}
                    </span>
                  </div>

                  <p className="mt-5 text-[11px] font-bold uppercase tracking-wider text-[#9A7100]">
                    {stage.subtitle}
                  </p>
                  <h3 className="mt-1 text-lg font-extrabold text-[#111111] group-hover:text-[#B5121B] transition-colors">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#666666]">
                    {stage.desc}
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
