"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Calculator,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  Compass,
  FileCheck2,
  GraduationCap,
  Laptop,
  Layers,
  MessageSquare,
  Palette,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import type { Course } from "@/lib/types";

interface BookDemoLandingClientProps {
  courses: Course[];
  defaultCourseTitle?: string;
}

const WHY_DEMO_CARDS = [
  {
    icon: Laptop,
    title: "Live Practical Teaching Preview",
    desc: "Watch our trainers walk through real codebases, Power BI dashboards, live GST portals, and Figma workflows—no boring slide decks.",
  },
  {
    icon: Users,
    title: "Industry-Working Mentors",
    desc: "Interact directly with senior developers, data analysts, and chartered accounting mentors who train you on production standards.",
  },
  {
    icon: Layers,
    title: "Real Datasets & Business Ledgers",
    desc: "Inspect the actual capstone projects, client datasets, and accounting vouchers you will build during the programme.",
  },
  {
    icon: MessageSquare,
    title: "1-on-1 Skill & Goal Mapping",
    desc: "Get an honest, personalized learning roadmap based on your current degree, work experience, and target job role.",
  },
  {
    icon: CalendarCheck,
    title: "Flexible Batch & 0% EMI Options",
    desc: "Compare weekday, weekend, Coimbatore classroom, and live online schedules along with transparent fee & instalment plans.",
  },
  {
    icon: Briefcase,
    title: "Placement Readiness Walkthrough",
    desc: "See how our resume workshops, mock technical/HR interviews, and hiring partner drives prepare you for job offers.",
  },
];

const AUDIENCE_TOP = [
  {
    icon: GraduationCap,
    title: "Students & Fresh Graduates",
    desc: "Bridge the gap between college theory and industry expectations with job-ready projects and interview prep.",
  },
  {
    icon: Briefcase,
    title: "Working Professionals",
    desc: "Upskill into high-demand AI, Full Stack, Data Analytics, or Corporate Accounting roles with flexible weekend & evening batches.",
  },
  {
    icon: Compass,
    title: "Career Switchers",
    desc: "Transition smoothly from non-IT or general roles into structured tech, analytics, UX/UI, or finance careers.",
  },
];

const CAREER_OUTCOMES = [
  {
    role: "Full Stack & Software Developer",
    desc: "Build scalable web apps with Java, Python, React & SQL for product and IT services companies.",
    tag: "High-Growth IT Track",
    image: "/images/cat-technology.jpg",
  },
  {
    role: "Data Analyst & BI Specialist",
    desc: "Turn raw business data into executive Power BI dashboards, SQL reports, and AI-assisted insights.",
    tag: "Most In-Demand 2026",
    image: "/images/cat-data-analytics.jpg",
  },
  {
    role: "Accounts, GST & Finance Executive",
    desc: "Handle end-to-end TallyPrime, GST returns, Zoho Books, and payroll compliance for corporates.",
    tag: "100% Practical Lab",
    image: "/images/cat-accounting-finance.jpg",
  },
  {
    role: "AI Digital Marketer & UX Designer",
    desc: "Launch performance campaigns and craft conversion-focused UI systems with Figma and GenAI tools.",
    tag: "Creative & Growth",
    image: "/images/cat-digital-marketing.jpg",
  },
];

const DEMO_OVERVIEW_PILLS = [
  { icon: Clock, label: "60-Minute Interactive Live Session" },
  { icon: Compass, label: "Personalized Career Roadmap" },
  { icon: BookOpen, label: "Complete Syllabus & Project Walkthrough" },
  { icon: Briefcase, label: "Placement & Mock Interview Briefing" },
  { icon: Laptop, label: "Coimbatore Classroom & Live Online" },
  { icon: Award, label: "Industry Certification Preview" },
];

const HIRING_LOGOS = [
  { name: "TCS", src: "/images/tcs.svg" },
  { name: "Infosys", src: "/images/infosys.svg" },
  { name: "Zoho", src: "/images/zoho.svg" },
  { name: "Cognizant", src: "/images/cognizant.svg" },
  { name: "Accenture", src: "/images/accenture.svg" },
  { name: "HCLTech", src: "/images/hcltech.svg" },
];

const TESTIMONIALS = [
  {
    quote:
      "The free demo session made everything crystal clear. The trainer walked us through a live Power BI & SQL project, and I joined the weekend batch the very next week.",
    name: "Karthik Subramanian",
    role: "Data Analyst · Placed in Coimbatore",
  },
  {
    quote:
      "I was unsure whether to pick TallyPrime + GST or Full Stack. The 1-on-1 counselling during the demo helped me choose the right track and build confidence for interviews.",
    name: "Priyadharshini R.",
    role: "Accounts & GST Executive",
  },
];

const DEMO_FAQS = [
  {
    q: "Is the demo session completely free?",
    a: "Yes. Booking and attending the demo class at our Gandhipuram, Coimbatore campus or via Live Online is 100% free with zero obligation to enrol.",
  },
  {
    q: "What happens during the 60-minute demo?",
    a: "You will meet the lead mentor for your chosen domain, watch a live practical walkthrough (coding, analytics, accounting, or design), review real student projects, and get a 1-on-1 career & batch schedule consultation.",
  },
  {
    q: "Can I attend the demo online if I am outside Coimbatore?",
    a: "Yes! Choose 'Live Online' in the booking form and our admissions team will share a Google Meet / Zoom link for your preferred time slot.",
  },
  {
    q: "Do I need prior coding or technical experience to book a demo?",
    a: "Not at all. Most of our tracks start from fundamentals and include beginner-friendly foundation modules.",
  },
  {
    q: "Will I receive fee structure and 0% EMI details during the demo?",
    a: "Yes, our academic counsellor will share complete fee transparency, scholarship eligibility, and 0% EMI instalment options after the session.",
  },
];

export function BookDemoLandingClient({
  courses,
  defaultCourseTitle = "",
}: BookDemoLandingClientProps) {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);
  const formRef = React.useRef<HTMLDivElement | null>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const demoCourses = React.useMemo(() => courses.slice(0, 8), [courses]);

  return (
    <div className="bg-white">
      {/* =====================================================================
          1. DARK SPLIT HERO + FLOATING WHITE DEMO BOOKING FORM
         ===================================================================== */}
      <section className="relative overflow-hidden bg-[#0B0A10] py-12 text-white md:py-16">
        <Image
          src="/images/book-demo-hero-bg.jpg"
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-right-bottom"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0A10]/90 via-[#0B0A10]/65 to-transparent"
        />

        <div className="container-page relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-[#F2B400]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>100% Free Live Demo · Coimbatore &amp; Online</span>
              </div>

              <h1 className="heading-1 text-white">
                Unlock Your Career with a{" "}
                <span className="text-[#F2B400]">Live Practical Demo</span>
              </h1>

              <p className="max-w-xl text-sm md:text-base leading-relaxed text-white/80">
                Experience Srikara Academy&apos;s hands-on corporate training
                before you enrol. Meet industry mentors, inspect live projects,
                and get a personalized career roadmap.
              </p>

              {/* Tool / Track Pills */}
              <div className="flex flex-wrap items-center gap-2.5">
                {[
                  { label: "Full Stack Dev", icon: Code2, color: "text-[#38BDF8]" },
                  { label: "Data Analytics & AI", icon: BarChart3, color: "text-[#A78BFA]" },
                  { label: "TallyPrime & GST", icon: Calculator, color: "text-[#34D399]" },
                ].map((pill) => {
                  const Icon = pill.icon;
                  return (
                    <span
                      key={pill.label}
                      className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#0E0B18]/85 px-4 py-2 text-xs md:text-sm font-medium text-white shadow-sm backdrop-blur-sm"
                    >
                      <Icon className={`h-4 w-4 shrink-0 ${pill.color}`} />
                      <span>{pill.label}</span>
                    </span>
                  );
                })}
              </div>

              {/* 2x3 Mini Experience Grid */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 pt-1">
                {[
                  "Live Mentor Walkthrough",
                  "Real Industry Projects",
                  "1-on-1 Skill Mapping",
                  "0% EMI Fee Guidance",
                  "Placement Briefing",
                  "Free Career Roadmap",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-white/85"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#F2B400]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Floating White Form Card */}
            <div ref={formRef} className="lg:col-span-5">
              <div className="rounded-2xl border border-[#EAEAEA] bg-white p-6 text-[#111111] shadow-2xl md:p-7">
                <div className="mb-5 border-b border-[#F0F0F0] pb-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B5121B]">
                    Reserve Your Seat
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-[#111111]">
                    Book Your Free Live Demo Session
                  </h2>
                </div>

                <EnquiryForm
                  type="DEMO_BOOKING"
                  courses={courses.map((c) => ({ slug: c.slug, title: c.title }))}
                  defaultCourseTitle={defaultCourseTitle}
                  submitLabel="Book My Free Demo"
                  sourcePage="/book-demo"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WHY BOOK A DEMO AT SRIKARA ACADEMY? (Dark 2x3 Cards)
         ===================================================================== */}
      <section className="bg-[#121217] py-14 text-white md:py-16 border-t border-white/10">
        <div className="container-page space-y-10">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="heading-2 text-white">
              Why Experience Our Demo First?
            </h2>
            <p className="text-sm text-white/70">
              See our practical teaching quality and placement support system firsthand before making any commitment.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {WHY_DEMO_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="flex items-start justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-[#B5121B]/50"
                >
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="text-xs md:text-sm leading-relaxed text-white/70">
                      {card.desc}
                    </p>
                  </div>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#B5121B]/20 text-[#F2B400] border border-[#B5121B]/30">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. WHO THIS DEMO IS PERFECT FOR (Dark 3 + 1 Grid)
         ===================================================================== */}
      <section className="bg-[#0E0E13] py-14 text-white md:py-16 border-t border-white/10">
        <div className="container-page space-y-8">
          <div className="text-center space-y-2">
            <h2 className="heading-2 text-white">
              Who This Free Demo Is Perfect For
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {AUDIENCE_TOP.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-6 space-y-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#B5121B] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm leading-relaxed text-white/70">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-6 text-center space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F2B400] text-[#111111]">
              <TrendingUp className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-white">
              Job Seekers, Commerce Graduates &amp; Freelancers
            </h3>
            <p className="text-xs md:text-sm text-white/70 max-w-2xl mx-auto">
              Whether you are targeting IT placements, corporate accounting &amp; GST roles, or freelance digital services, our mentors help you pick the highest-ROI skill track.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. WHERE YOUR SKILLS CAN TAKE YOU (Dark 2x2 Outcome Cards)
         ===================================================================== */}
      <section className="bg-[#121217] py-14 text-white md:py-16 border-t border-white/10">
        <div className="container-page space-y-10">
          <div className="text-center space-y-2">
            <h2 className="heading-2 text-white">
              Where Srikara Training Can Take You
            </h2>
            <p className="text-sm text-white/70">
              Explore the high-growth career roles our alumni step into after completing practical training.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {CAREER_OUTCOMES.map((item) => (
              <div
                key={item.role}
                className="flex flex-col sm:flex-row items-center justify-between gap-4 overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-5"
              >
                <div className="space-y-2 flex-1">
                  <span className="inline-block rounded bg-[#B5121B]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#F2B400]">
                    {item.tag}
                  </span>
                  <h3 className="text-base font-semibold text-white">
                    {item.role}
                  </h3>
                  <p className="text-xs md:text-sm leading-relaxed text-white/70">
                    {item.desc}
                  </p>
                </div>
                <div className="relative h-28 w-full sm:w-36 shrink-0 overflow-hidden rounded-lg border border-white/10">
                  <Image
                    src={item.image}
                    alt={item.role}
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. DEMO SESSION OVERVIEW (6 Feature Pills + CTA)
         ===================================================================== */}
      <section className="bg-[#0E0E13] py-14 text-white md:py-16 border-t border-white/10">
        <div className="container-page space-y-8">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="heading-2 text-white">
              Demo Session Overview
            </h2>
            <p className="text-sm text-white/70">
              Everything covered in your complimentary 1-on-1 or small-group demo class.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {DEMO_OVERVIEW_PILLS.map((pill) => {
              const Icon = pill.icon;
              return (
                <div
                  key={pill.label}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#B5121B]/20 text-[#F2B400]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs md:text-sm font-medium text-white">
                    {pill.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={scrollToForm}
              className="inline-flex items-center gap-2 rounded-lg bg-[#B5121B] px-6 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#8F0010] cursor-pointer"
            >
              Reserve My Free Demo Seat
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. EXPLORE DEMO TRACKS & CURRICULUM (Light 4x2 Grid)
         ===================================================================== */}
      <section className="bg-white py-14 md:py-16">
        <div className="container-page space-y-8">
          <div className="text-center space-y-2">
            <h2 className="heading-2 text-[#111111]">
              Popular Courses Available for Demo
            </h2>
            <p className="text-sm text-[#666666]">
              Pick any of our flagship tracks to experience in your free demo session.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {demoCourses.map((course) => (
              <div
                key={course.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#EAEAEA] bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#B5121B]/40 hover:shadow-md"
              >
                <div>
                  <div className="relative h-36 w-full overflow-hidden bg-[#141418]">
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4 space-y-1.5">
                    <h3 className="line-clamp-2 text-sm font-semibold text-[#111111]">
                      {course.title}
                    </h3>
                    <p className="text-xs text-[#666666]">
                      {course.duration} · {course.level}
                    </p>
                  </div>
                </div>
                <div className="px-4 pb-4">
                  <Link
                    href={`/courses/${course.slug}`}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#B5121B] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#8F0010]"
                  >
                    View Syllabus
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. HIRING & PLACEMENT PARTNERS (Light Strip)
         ===================================================================== */}
      <section className="border-y border-[#EAEAEA] bg-[#FAFAFA] py-10">
        <div className="container-page space-y-6">
          <p className="text-center text-sm font-semibold text-[#292929]">
            Our Alumni Work &amp; Interview With Leading Companies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {HIRING_LOGOS.map((logo) => (
              <div key={logo.name} className="relative h-8 w-24 opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0">
                <Image
                  src={logo.src}
                  alt={logo.name}
                  fill
                  sizes="96px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. WHAT OUR LEARNERS SAY (2-Column Testimonials)
         ===================================================================== */}
      <section className="bg-white py-14">
        <div className="container-page space-y-8">
          <div className="text-center space-y-2">
            <h2 className="heading-2 text-[#111111]">What Our Learners Say</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-6 space-y-4"
              >
                <p className="text-sm leading-relaxed text-[#292929]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center justify-between border-t border-[#EAEAEA] pt-3">
                  <div>
                    <p className="text-sm font-semibold text-[#111111]">{t.name}</p>
                    <p className="text-xs text-[#666666]">{t.role}</p>
                  </div>
                  <div className="flex items-center gap-0.5 text-[#F2B400]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-[#F2B400]" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. INDUSTRY CERTIFICATION PREVIEW (Light Split)
         ===================================================================== */}
      <section className="border-t border-[#EAEAEA] bg-[#FAFAFA] py-14">
        <div className="container-page">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 max-w-5xl mx-auto">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="heading-2 text-[#111111]">
                Earn Industry-Recognized Certification
              </h2>
              <div className="space-y-4">
                {[
                  {
                    icon: FileCheck2,
                    title: "Verified Project Portfolio",
                    desc: "Graduate with live deployed projects, GitHub repos, or practical accounting portfolios.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Srikara Academy Credential",
                    desc: "Showcase your verified completion certificate on LinkedIn and resumes.",
                  },
                  {
                    icon: Code2,
                    title: "Hands-On Lab Evaluation",
                    desc: "Certificates are backed by real practical assessments—not just attendance.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#B5121B]/10 text-[#B5121B]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#111111]">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#666666] mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white p-2 shadow-md">
                <Image
                  src="/images/srikara-certificate.jpg"
                  alt="Srikara Academy Certificate of Achievement"
                  width={1024}
                  height={724}
                  unoptimized
                  className="block h-auto w-full rounded-xl object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. GRADIENT CTA BANNER + DARK FAQ ACCORDION
         ===================================================================== */}
      <section className="bg-white py-12">
        <div className="container-page">
          <div className="rounded-2xl bg-gradient-to-r from-[#8F0010] via-[#B5121B] to-[#141418] px-6 py-10 text-center text-white shadow-lg md:px-12">
            <h2 className="heading-2 text-white">
              Experience Practical Training Before You Enrol
            </h2>
            <p className="mt-2 text-sm text-white/85 max-w-xl mx-auto">
              Book your free 60-minute demo session in Coimbatore or Live Online and get a personalized career roadmap.
            </p>
            <button
              type="button"
              onClick={scrollToForm}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#F2B400] px-6 py-3 text-sm font-bold text-[#111111] shadow transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              Book My Free Demo Now
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#111111] py-14 text-white">
        <div className="container-page max-w-3xl space-y-6">
          <div className="text-center space-y-2">
            <h2 className="heading-2 text-white">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3">
            {DEMO_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl border border-white/10 bg-white/[0.04] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-white cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#F2B400] transition-transform ${isOpen ? "rotate-180" : ""
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/10 px-5 py-3.5 text-xs md:text-sm leading-relaxed text-white/75">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
