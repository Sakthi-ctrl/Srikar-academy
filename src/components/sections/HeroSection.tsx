"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BarChart3,
  Bot,
  Building2,
  Calculator,
  Calendar,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Code2,
  Megaphone,
  Play,
  Sparkles,
  Star,
  Users,
  X,
} from "lucide-react";
import {
  AnimatedCounter,
  MagneticWrap,
} from "@/components/ui/MotionPrimitives";
import type { SuccessStory } from "@/lib/types";

interface CourseChip {
  id: string;
  posClass: string;
  line1: string;
  line2: string;
  href: string;
  duration: string;
  highlights: string[];
  summary: string;
  icon: React.ComponentType<{ className?: string }>;
  floatDelay: number;
}

const HERO_CHIPS: CourseChip[] = [
  {
    id: "software",
    posClass: "top-6 left-4 sm:left-6",
    line1: "Software",
    line2: "Development",
    href: "/courses/technology-software-development",
    duration: "16–24 Weeks",
    highlights: ["Java / Python Full Stack", "React & Next.js", "REST APIs & Cloud"],
    summary:
      "Build production-grade full-stack applications with daily coding sprints and live deployment.",
    icon: Code2,
    floatDelay: 0,
  },
  {
    id: "aiml",
    posClass: "top-[38%] left-0",
    line1: "AI & ML",
    line2: "",
    href: "/courses/technology-software-development",
    duration: "16 Weeks",
    highlights: ["GenAI & LLMs", "Prompt Engineering", "Applied ML Models"],
    summary:
      "Design AI-assisted workflows, RAG applications, and predictive ML pipelines from scratch.",
    icon: Bot,
    floatDelay: 0.45,
  },
  {
    id: "marketing",
    posClass: "bottom-10 left-4 sm:left-8",
    line1: "Digital",
    line2: "Marketing",
    href: "/courses/digital-marketing-creative-design",
    duration: "10–14 Weeks",
    highlights: ["SEO & Performance Ads", "AI Content Studio", "UI/UX & Figma"],
    summary:
      "Run live Meta & Google ad campaigns, rank websites with SEO, and design high-converting creatives.",
    icon: Megaphone,
    floatDelay: 0.9,
  },
  {
    id: "analytics",
    posClass: "top-6 right-4 sm:right-6",
    line1: "Data",
    line2: "Analytics",
    href: "/courses/technology-software-development",
    duration: "12–16 Weeks",
    highlights: ["SQL & Power BI", "Python & Pandas", "Business Dashboards"],
    summary:
      "Master enterprise reporting, SQL querying, and executive BI dashboards on real datasets.",
    icon: BarChart3,
    floatDelay: 0.3,
  },
  {
    id: "accounting",
    posClass: "top-[36%] right-0",
    line1: "Accounting",
    line2: "& Finance",
    href: "/courses/accounting-finance-taxation",
    duration: "8–12 Weeks",
    highlights: ["Zoho Books Official", "Tally Prime & GST", "TDS & Income Tax"],
    summary:
      "Train on live company ledgers, GST return filing, and Official Zoho Books certification.",
    icon: Calculator,
    floatDelay: 0.75,
  },
];

const FALLBACK_PLACEMENTS = [
  {
    name: "Arun K.",
    role: "Data Analyst",
    company: "Infosys",
    image: "/images/students/bharath.png",
  },
  {
    name: "Madhumitha S.",
    role: "Accountant · ₹4.0 LPA",
    company: "Zoho Books Partner Firm",
    image: "/images/students/madhumitha.png",
  },
  {
    name: "Raksana M.",
    role: "Accounts Executive · ₹3.5 LPA",
    company: "Corporate Finance Team",
    image: "/images/students/raksana.png",
  },
];

export function HeroSection({
  subheadline,
  stories = [],
}: {
  subheadline?: string;
  stories?: SuccessStory[];
}) {
  const prefersReduced = useReducedMotion();
  const [selectedChip, setSelectedChip] = React.useState<CourseChip | null>(
    null
  );
  const [tourOpen, setTourOpen] = React.useState(false);
  const [storyIdx, setStoryIdx] = React.useState(0);

  const rotatingStories = React.useMemo(() => {
    if (stories.length > 0) {
      return [
        FALLBACK_PLACEMENTS[0],
        ...stories.slice(0, 4).map((s) => ({
          name: s.studentName,
          role: s.currentOutcome,
          company: s.ctcLabel || "Placed Graduate",
          image: s.image || "/images/students/madhumitha.png",
        })),
      ];
    }
    return FALLBACK_PLACEMENTS;
  }, [stories]);

  React.useEffect(() => {
    if (rotatingStories.length <= 1) return;
    const id = window.setInterval(() => {
      setStoryIdx((prev) => (prev + 1) % rotatingStories.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [rotatingStories.length]);

  const activeStory = rotatingStories[storyIdx] ?? FALLBACK_PLACEMENTS[0];
  const prevStory = () =>
    setStoryIdx(
      (prev) => (prev - 1 + rotatingStories.length) % rotatingStories.length
    );
  const nextStory = () =>
    setStoryIdx((prev) => (prev + 1) % rotatingStories.length);

  const renderChipButton = (chip: CourseChip) => {
    const Icon = chip.icon;
    const isSelected = selectedChip?.id === chip.id;

    return (
      <motion.div
        key={chip.id}
        animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
        transition={{
          duration: 3.4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: chip.floatDelay,
        }}
        className={`absolute z-20 hidden sm:block ${chip.posClass}`}
      >
        <MagneticWrap strength={0.2}>
          <button
            type="button"
            onClick={() => setSelectedChip(isSelected ? null : chip)}
            className={`group flex items-center gap-2.5 rounded-full border py-2 pl-2.5 pr-4 text-left shadow-[0_12px_28px_-8px_rgba(17,17,17,0.14)] backdrop-blur-md transition-all cursor-pointer ${
              isSelected
                ? "border-[#B5121B] bg-[#111111] text-white"
                : "border-white bg-white/95 text-[#111111] hover:border-[#B5121B]/50 hover:shadow-[0_16px_32px_-8px_rgba(181,18,27,0.18)]"
            }`}
          >
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                isSelected
                  ? "bg-[#B5121B] text-white"
                  : "bg-[#B5121B]/10 text-[#B5121B] group-hover:bg-[#B5121B] group-hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" />
            </span>
            <span className="text-[11px] font-bold leading-tight whitespace-nowrap">
              {chip.line1}
              {chip.line2 ? (
                <>
                  <br />
                  {chip.line2}
                </>
              ) : null}
            </span>
          </button>
        </MagneticWrap>
      </motion.div>
    );
  };

  return (
    <section className="relative overflow-hidden border-b border-[#E5E5E5] bg-gradient-to-br from-[#FFFFFF] via-[#FFF9FA] to-[#FDECEF]/75 pt-10 pb-12 md:pt-14 md:pb-16">
      {/* Ambient Mesh Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full bg-[#B5121B]/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-8 h-[380px] w-[380px] rounded-full bg-[#F2B400]/[0.08] blur-3xl"
      />

      <div className="container-page relative z-10">
        {/* Top 12-Col Split Hero */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-4">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#B5121B]/20 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#B5121B] shadow-2xs"
            >
              <span className="h-2 w-2 rounded-full bg-[#B5121B]" />
              <span>Professional Training &amp; Placement Academy</span>
            </motion.div>

            {/* Word-Reveal Headline */}
            <h1 className="heading-1 mt-5 text-[#111111]">
              <motion.span
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="block"
              >
                Build <span className="text-[#B5121B]">Skills.</span>
              </motion.span>

              <motion.span
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.13 }}
                className="mt-1 block"
              >
                Develop Expertise.
              </motion.span>

              <motion.span
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.21 }}
                className="mt-1 block"
              >
                Move Your{" "}
                <span className="relative inline-block text-[#B5121B]">
                  Career Forward.
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 280 14"
                    fill="none"
                    className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full"
                    preserveAspectRatio="none"
                  >
                    <motion.path
                      d="M2 10C75 2 195 2 278 9"
                      stroke="#B5121B"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      initial={
                        prefersReduced ? { pathLength: 1 } : { pathLength: 0 }
                      }
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.55, delay: 0.4, ease: "easeOut" }}
                    />
                  </svg>
                </span>
              </motion.span>
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.28 }}
              className="mt-6 max-w-lg text-sm leading-relaxed text-[#555555] sm:text-base"
            >
              {subheadline ||
                "Industry-relevant training, hands-on projects, expert mentorship, and assured career support — all at Srikara Academy, Coimbatore."}
            </motion.p>

            {/* CTA Row */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.34 }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <MagneticWrap>
                <Link
                  href="/courses"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#B5121B] px-6 text-sm font-bold text-white shadow-[0_12px_24px_-8px_rgba(181,18,27,0.45)] transition-all hover:bg-[#8F0010]"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticWrap>

              <MagneticWrap strength={0.16}>
                <Link
                  href="/book-demo"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#B5121B]/35 bg-white px-5 text-sm font-bold text-[#111111] shadow-2xs transition-all hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                >
                  <CalendarCheck className="h-4 w-4 text-[#B5121B]" />
                  <span>Book Free Counselling</span>
                </Link>
              </MagneticWrap>

              <button
                type="button"
                onClick={() => setTourOpen(true)}
                className="group inline-flex items-center gap-2.5 px-2 py-1 text-left cursor-pointer"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B5121B] text-white shadow-md transition-transform group-hover:scale-105">
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                </span>
                <span className="text-xs font-bold leading-tight text-[#111111] group-hover:text-[#B5121B]">
                  Watch
                  <br />
                  campus tour
                </span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Enlarged Portrait + Circular Orbital Rings + Circular-Format Chips */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto flex min-h-[390px] max-w-[620px] items-end justify-center sm:min-h-[470px]">
              {/* Concentric Circular Orbit Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#B5121B]/20 sm:h-[430px] sm:w-[430px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#B5121B]/10 sm:h-[320px] sm:w-[320px]"
              />

              {/* Slanted Crimson Parallelogram */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-[220px] -translate-x-1/2 -skew-x-12 rounded-3xl bg-gradient-to-br from-[#B5121B] to-[#8F0010] shadow-[0_24px_50px_-14px_rgba(181,18,27,0.45)] sm:h-[365px] sm:w-[255px]"
              />

              {/* 3-Dash Sparkle Accent */}
              <svg
                aria-hidden="true"
                viewBox="0 0 36 36"
                fill="none"
                className="pointer-events-none absolute left-[31%] top-4 z-20 hidden h-8 w-8 text-[#B5121B] sm:block"
              >
                <path
                  d="M6 16L2 10M13 10L12 3M21 13L25 8"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>

              {/* Enlarged Student Portrait */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="relative z-10 w-[285px] sm:w-[345px] lg:w-[365px]"
              >
                <Image
                  src="/images/hero-student-cutout.png"
                  alt="Srikara Academy student holding laptop"
                  width={480}
                  height={540}
                  priority
                  className="h-auto w-full object-contain drop-shadow-[0_18px_28px_rgba(17,17,17,0.22)]"
                />
              </motion.div>

              {/* 5 Circular-Orbit Course Chips */}
              {HERO_CHIPS.map(renderChipButton)}

              {/* Floating "Placed at..." Card anchored cleanly at bottom-right */}
              <div className="absolute bottom-3 right-0 z-30 flex items-center gap-2">
                <div className="relative w-[195px] sm:w-[215px]">
                  <span
                    aria-hidden="true"
                    className="absolute -right-2 -top-2 z-30 flex h-6 w-6 items-center justify-center rounded-full bg-[#F2B400] text-white shadow-md"
                  >
                    <Star className="h-3 w-3 fill-current" />
                  </span>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStory.name}
                      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.28 }}
                      className="rounded-2xl border border-[#E5E5E5] bg-white/95 p-3 shadow-[0_16px_36px_-10px_rgba(17,17,17,0.22)] backdrop-blur-md"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#666666]">
                        Placed at...
                      </p>
                      <div className="mt-1.5 flex items-center gap-2.5">
                        <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl bg-[#F5F5F5]">
                          <Image
                            src={activeStory.image}
                            alt={activeStory.name}
                            fill
                            sizes="36px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-extrabold text-[#111111]">
                            {activeStory.company}
                          </p>
                          <p className="truncate text-[11px] font-bold text-[#111111]">
                            {activeStory.name}
                          </p>
                          <p className="truncate text-[10px] text-[#666666]">
                            {activeStory.role}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Prev / Next Controls beside Placed Card (matching Reference) */}
                <div className="hidden items-center gap-1 sm:flex">
                  <button
                    type="button"
                    aria-label="Previous placement story"
                    onClick={prevStory}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#111111] shadow-xs hover:border-[#B5121B] hover:text-[#B5121B] cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next placement story"
                    onClick={nextStory}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#111111] shadow-xs hover:border-[#B5121B] hover:text-[#B5121B] cursor-pointer"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Quick Course Preview Card */}
              <AnimatePresence>
                {selectedChip && (
                  <motion.div
                    initial={
                      prefersReduced ? false : { opacity: 0, scale: 0.95, y: 8 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={
                      prefersReduced
                        ? undefined
                        : { opacity: 0, scale: 0.95, y: 8 }
                    }
                    transition={{ duration: 0.2 }}
                    className="absolute inset-x-3 bottom-16 z-40 rounded-2xl border border-[#111111]/15 bg-white p-4 shadow-2xl sm:inset-x-8"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#B5121B]">
                          Quick Preview · {selectedChip.duration}
                        </span>
                        <h3 className="text-base font-extrabold text-[#111111]">
                          {selectedChip.line1} {selectedChip.line2}
                        </h3>
                      </div>
                      <button
                        type="button"
                        aria-label="Close course preview"
                        onClick={() => setSelectedChip(null)}
                        className="rounded-full p-1 text-[#666666] hover:bg-[#F5F5F5] cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#666666]">
                      {selectedChip.summary}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {selectedChip.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-md bg-[#F5F5F5] px-2 py-0.5 text-[10px] font-semibold text-[#111111]"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                    <div className="mt-3.5 flex items-center gap-2">
                      <Link
                        href={selectedChip.href}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#B5121B] px-3 py-2 text-xs font-bold text-white hover:bg-[#8F0010]"
                      >
                        <span>Explore Track</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/book-demo"
                        className="inline-flex items-center justify-center rounded-lg border border-[#E5E5E5] px-3 py-2 text-xs font-bold text-[#111111] hover:border-[#111111]"
                      >
                        Free Demo
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile-Only Clean Chip Row */}
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:hidden">
              {HERO_CHIPS.map((chip) => {
                const Icon = chip.icon;
                const isSelected = selectedChip?.id === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setSelectedChip(isSelected ? null : chip)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold shadow-2xs transition-colors cursor-pointer ${
                      isSelected
                        ? "border-[#B5121B] bg-[#111111] text-white"
                        : "border-[#E5E5E5] bg-white text-[#111111]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 text-[#B5121B]" />
                    <span>
                      {chip.line1} {chip.line2}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full-Width Bottom Floating Corporate Trust Bar with Vertical Dividers */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.38 }}
          className="mt-8 grid grid-cols-2 gap-y-4 rounded-2xl border border-[#E5E5E5]/90 bg-white px-5 py-4 shadow-[0_14px_40px_-14px_rgba(17,17,17,0.12)] sm:grid-cols-3 lg:mt-10 lg:grid-cols-5 lg:divide-x lg:divide-[#E5E5E5] lg:px-4"
        >
          <div className="flex items-center gap-3 lg:px-4">
            <Users className="h-7 w-7 shrink-0 text-[#B5121B]" />
            <div>
              <p className="text-lg font-extrabold tracking-tight text-[#B5121B]">
                <AnimatedCounter value={25000} suffix="+" />
              </p>
              <p className="text-[11px] font-medium text-[#666666]">
                Students Trained
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:px-4">
            <Award className="h-7 w-7 shrink-0 text-[#B5121B]" />
            <div>
              <p className="text-lg font-extrabold tracking-tight text-[#B5121B]">
                <AnimatedCounter value={94} suffix="%" />
              </p>
              <p className="text-[11px] font-medium text-[#666666]">
                Placement Rate
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:px-4">
            <Building2 className="h-7 w-7 shrink-0 text-[#B5121B]" />
            <div>
              <p className="text-lg font-extrabold tracking-tight text-[#B5121B]">
                <AnimatedCounter value={250} suffix="+" />
              </p>
              <p className="text-[11px] font-medium text-[#666666]">
                Hiring Partners
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:px-4">
            <Calendar className="h-7 w-7 shrink-0 text-[#B5121B]" />
            <div>
              <p className="text-lg font-extrabold tracking-tight text-[#B5121B]">
                <AnimatedCounter value={12} suffix="+" />
              </p>
              <p className="text-[11px] font-medium text-[#666666]">
                Years of Experience
              </p>
            </div>
          </div>

          <div className="col-span-2 flex items-center gap-3 sm:col-span-1 lg:px-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/zoho-logo-web.svg"
              alt="Zoho"
              className="h-7 w-auto shrink-0 object-contain"
            />
            <div>
              <p className="text-xs font-extrabold text-[#111111]">
                Zoho Books
              </p>
              <p className="text-[11px] font-medium text-[#666666]">
                Official Partner
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Campus Tour Interactive Preview Modal */}
      <AnimatePresence>
        {tourOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-[#111111]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Srikara Academy Coimbatore Campus Tour"
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-[#111111] text-white shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close campus tour"
                onClick={() => setTourOpen(false)}
                className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-2 text-white hover:bg-[#B5121B] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative aspect-video w-full">
                <Image
                  src="/images/hero-students.jpg"
                  alt="Srikara Academy Coimbatore Classroom & Training Lab"
                  fill
                  className="object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B5121B] px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                    <Sparkles className="h-3 w-3 text-[#F2B400]" />
                    Gandhipuram, Coimbatore
                  </span>
                  <h3 className="mt-2 text-xl font-extrabold sm:text-2xl">
                    Inside Srikara Academy Labs &amp; Placement Cell
                  </h3>
                  <p className="mt-1 text-xs text-white/80 sm:text-sm">
                    Dedicated full-stack coding labs, Zoho Books &amp; Tally GST
                    practice workstations, and 1-on-1 mock interview rooms.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
                <div className="flex items-center gap-3 text-xs text-white/80">
                  <Users className="h-4 w-4 text-[#F2B400]" />
                  <span>Visit us Mon–Sat (09:00 AM – 08:30 PM)</span>
                </div>
                <Link
                  href="/book-demo"
                  onClick={() => setTourOpen(false)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#B5121B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#8F0010]"
                >
                  <span>Schedule In-Person Visit</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
