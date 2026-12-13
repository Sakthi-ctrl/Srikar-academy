"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  RotateCcw,
  Sparkles,
} from "lucide-react";

type TrackKey = "fullstack" | "analytics" | "accounting" | "marketing";

interface QuizRecommendation {
  title: string;
  duration: string;
  href: string;
  reason: string;
  outcomes: string[];
}

const RECOMMENDATIONS: Record<TrackKey, QuizRecommendation> = {
  fullstack: {
    title: "Python / Java Full Stack with GenAI",
    duration: "16–24 Weeks · Classroom / Live Online",
    href: "/courses/technology-software-development",
    reason:
      "Ideal for building strong coding foundations, modern web apps, and AI-enabled software engineering skills.",
    outcomes: ["React, Python/Java & SQL", "3 Live Cloud Projects", "Technical Mock Interviews"],
  },
  analytics: {
    title: "Data Analytics & Applied AI/ML",
    duration: "12–16 Weeks · Classroom / Live Online",
    href: "/courses/technology-software-development",
    reason:
      "Perfect if you enjoy working with business data, SQL queries, Power BI dashboards, and predictive models.",
    outcomes: ["Excel, SQL & Power BI", "Python Data Stack", "Executive Portfolio Dashboards"],
  },
  accounting: {
    title: "Zoho Books Official + Tally Prime & GST",
    duration: "8–12 Weeks · Classroom / Live Online",
    href: "/courses/accounting-finance-taxation",
    reason:
      "Tailored for commerce graduates and finance aspirants seeking fast placement in accounting & tax roles.",
    outcomes: ["Official Zoho Books Training", "Live GSTR-1 & 3B Filing", "CA-Style Audit Projects"],
  },
  marketing: {
    title: "AI Digital Marketing & UI/UX Design",
    duration: "10–14 Weeks · Classroom / Live Online",
    href: "/courses/digital-marketing-creative-design",
    reason:
      "Best fit for creative thinkers who want to master Figma, SEO, performance ads, and AI content workflows.",
    outcomes: ["Figma UI/UX Portfolio", "Live Google & Meta Ads", "Agency-Ready Case Studies"],
  },
};

const QUESTIONS = [
  {
    id: "q1",
    prompt: "1. What is your current background?",
    options: [
      { label: "Engineering / CS / Tech Student", track: "fullstack" as TrackKey },
      { label: "B.Com / M.Com / Finance Graduate", track: "accounting" as TrackKey },
      { label: "Any Degree / Career Switcher", track: "analytics" as TrackKey },
      { label: "Creative / Business / Marketing", track: "marketing" as TrackKey },
    ],
  },
  {
    id: "q2",
    prompt: "2. Which kind of daily work excites you most?",
    options: [
      { label: "Writing code & building web/AI apps", track: "fullstack" as TrackKey },
      { label: "Analysing numbers, charts & insights", track: "analytics" as TrackKey },
      { label: "Managing ledgers, GST & finance", track: "accounting" as TrackKey },
      { label: "Designing interfaces & running campaigns", track: "marketing" as TrackKey },
    ],
  },
  {
    id: "q3",
    prompt: "3. What is your preferred learning mode?",
    options: [
      { label: "Weekday Classroom (Coimbatore)", track: "fullstack" as TrackKey },
      { label: "Weekend / Evening Fast-Track", track: "accounting" as TrackKey },
      { label: "Live Online Interactive Batch", track: "analytics" as TrackKey },
      { label: "Hybrid (Campus + Online)", track: "marketing" as TrackKey },
    ],
  },
];

export function CareerQuizSection() {
  const prefersReduced = useReducedMotion();
  const [step, setStep] = React.useState(0);
  const [picks, setPicks] = React.useState<TrackKey[]>([]);
  const [modeNote, setModeNote] = React.useState("");

  const handleSelect = (track: TrackKey, label: string) => {
    if (step === 2) {
      setModeNote(label);
    }
    const next = [...picks, track];
    setPicks(next);
    setStep((prev) => prev + 1);
  };

  const resetQuiz = () => {
    setStep(0);
    setPicks([]);
    setModeNote("");
  };

  const recommendedKey: TrackKey = React.useMemo(() => {
    if (picks.length === 0) return "fullstack";
    // Weight Q1 and Q2 strongly
    const counts: Record<TrackKey, number> = {
      fullstack: 0,
      analytics: 0,
      accounting: 0,
      marketing: 0,
    };
    picks.slice(0, 2).forEach((t, i) => {
      counts[t] += i === 1 ? 2 : 1;
    });
    return (Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ??
      "fullstack") as TrackKey;
  }, [picks]);

  const result = RECOMMENDATIONS[recommendedKey];

  return (
    <section
      aria-labelledby="career-quiz-heading"
      className="relative overflow-hidden border-b border-[#E5E5E5] bg-white py-16 md:py-24"
    >
      <div className="container-page">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-[#E5E5E5] bg-[#111111] text-white shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Intro Panel */}
            <div className="relative flex flex-col justify-between bg-gradient-to-br from-[#B5121B] to-[#8F0010] p-7 lg:col-span-5 lg:p-9">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F2B400]">
                  <Compass className="h-3.5 w-3.5" />
                  <span>3-Question Finder</span>
                </div>
                <h2
                  id="career-quiz-heading"
                  className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
                >
                  Which Course Fits You Best?
                </h2>
                <p className="mt-2.5 text-xs leading-relaxed text-white/85 sm:text-sm">
                  Answer 3 quick questions and get an instant course
                  recommendation tailored to your background and career goal.
                </p>
              </div>

              <div className="mt-8">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-white/80">
                  <span>Progress</span>
                  <span>
                    {Math.min(step, 3)} / 3
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-black/25">
                  <div
                    className="h-full rounded-full bg-[#F2B400] transition-all duration-300"
                    style={{ width: `${(Math.min(step, 3) / 3) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Right Interactive Quiz / Result */}
            <div className="p-7 lg:col-span-7 lg:p-9">
              <AnimatePresence mode="wait">
                {step < QUESTIONS.length ? (
                  <motion.div
                    key={QUESTIONS[step].id}
                    initial={prefersReduced ? false : { opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, x: -14 }}
                    transition={{ duration: 0.25 }}
                  >
                    <h3 className="text-lg font-extrabold text-white">
                      {QUESTIONS[step].prompt}
                    </h3>
                    <div className="mt-5 grid grid-cols-1 gap-3">
                      {QUESTIONS[step].options.map((opt) => (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => handleSelect(opt.track, opt.label)}
                          className="group flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.05] px-4 py-3.5 text-left text-sm font-semibold text-white transition-all hover:border-[#F2B400] hover:bg-white/[0.1] cursor-pointer"
                        >
                          <span>{opt.label}</span>
                          <ArrowRight className="h-4 w-4 text-[#F2B400] transition-transform group-hover:translate-x-1" />
                        </button>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="result"
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F2B400]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F2B400]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Recommended Track</span>
                    </div>

                    <h3 className="mt-3 text-xl font-extrabold text-white sm:text-2xl">
                      {result.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#F2B400]">
                      {result.duration}
                      {modeNote ? ` · Preferred: ${modeNote}` : ""}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-white/80">
                      {result.reason}
                    </p>

                    <ul className="mt-4 space-y-2 text-xs text-white/90">
                      {result.outcomes.map((o) => (
                        <li key={o} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-[#F2B400]" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={result.href}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#B5121B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#8F0010]"
                      >
                        <span>View Full Syllabus</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/book-demo"
                        className="inline-flex items-center rounded-xl border border-white/25 px-4 py-2.5 text-xs font-bold text-white hover:border-[#F2B400]"
                      >
                        Book Free Counselling
                      </Link>
                      <button
                        type="button"
                        onClick={resetQuiz}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-white/70 hover:text-white cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Retake</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
