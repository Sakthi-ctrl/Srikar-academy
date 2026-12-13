"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  FileCheck2,
  FolderGit2,
  GraduationCap,
  Laptop,
  Layers,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench,
} from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { buildCourseJsonLd } from "@/lib/seo";
import type { Course, CourseCategory } from "@/lib/types";

const HIRING_LOGOS = [
  { name: "TCS", src: "/images/tcs.svg" },
  { name: "Infosys", src: "/images/infosys.svg" },
  { name: "Zoho", src: "/images/zoho.svg" },
  { name: "Cognizant", src: "/images/cognizant.svg" },
  { name: "Accenture", src: "/images/accenture.svg" },
  { name: "HCLTech", src: "/images/hcltech.svg" },
];

const LEARNER_GAINS = [
  {
    quote:
      "The module-by-module practical labs helped me build real projects I could confidently explain in technical interviews.",
    name: "Aravindhan K.",
    role: "Software Engineer · Coimbatore",
  },
  {
    quote:
      "Having trainers review every assignment and conduct mock interviews made transitioning into a corporate role much smoother.",
    name: "Sneha Balasubramanian",
    role: "Business & Data Analyst",
  },
  {
    quote:
      "Crystal-clear syllabus structure from fundamentals to live deployment. Worth every hour spent in the classroom.",
    name: "Vigneshwaran M.",
    role: "Full Stack & Cloud Associate",
  },
];

const SUBNAV_LINKS = [
  { label: "Course Overview", href: "#overview" },
  { label: "Syllabus", href: "#syllabus" },
  { label: "Projects & Tools", href: "#projects-tools" },
  { label: "Certification", href: "#certification" },
  { label: "FAQs", href: "#faqs" },
  { label: "Enquire Now", href: "#course-enquiry" },
];

export function CourseDetailTemplate({
  course,
  category,
  relatedCourses,
  allCoursesForForm,
}: {
  course: Course;
  category?: CourseCategory | null;
  relatedCourses: Course[];
  allCoursesForForm: Pick<Course, "slug" | "title">[];
}) {
  const courseJsonLd = buildCourseJsonLd(course);
  const [expandedModules, setExpandedModules] = React.useState<number[]>([0]);
  const [openFaqIdx, setOpenFaqIdx] = React.useState<number | null>(0);

  const modeLabels = course.trainingModes.map((m) =>
    m === "CLASSROOM"
      ? "Classroom (Coimbatore)"
      : m === "ONLINE"
      ? "Live Online"
      : "Hybrid"
  );

  const sortedModules = React.useMemo(
    () => [...course.modules].sort((a, b) => a.sortOrder - b.sortOrder),
    [course.modules]
  );

  const allExpanded =
    sortedModules.length > 0 && expandedModules.length === sortedModules.length;

  const toggleModule = (idx: number) => {
    setExpandedModules((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const toggleExpandAll = () => {
    setExpandedModules(
      allExpanded ? [] : sortedModules.map((_, idx) => idx)
    );
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />

      {/* =====================================================================
          1. DARK HERO SECTION + 4-COLUMN STATS BAR (Matches Reference Top)
         ===================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F0E15] via-[#1A1625] to-[#111111] pb-12 pt-8 text-white md:pb-16 md:pt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-[#B5121B]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-[#F2B400]/10 blur-3xl"
        />

        <div className="container-page relative z-10 space-y-8">
          <Breadcrumb
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Courses", path: "/courses" },
              ...(category
                ? [{ name: category.name, path: `/courses/${category.slug}` }]
                : []),
              { name: course.title, path: `/courses/${course.slug}` },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Details */}
            <div className="lg:col-span-7 space-y-5">
              {category && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1 text-xs font-semibold text-[#F2B400]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {category.name}
                </span>
              )}

              <h1 className="heading-1 text-white">{course.title}</h1>

              <p className="max-w-2xl text-sm md:text-base leading-relaxed text-white/80">
                {course.subtitle || course.shortDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#course-enquiry"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#B5121B] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#8F0010]"
                >
                  Enquire / Book Free Demo
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#111111]"
                >
                  Browse All Courses
                </Link>
              </div>
            </div>

            {/* Right Course Banner Visual */}
            <div className="lg:col-span-5">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-[#141418] shadow-2xl">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Bottom 4-Column Stat Strip */}
          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-md md:grid-cols-4 md:p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B5121B]/25 text-[#F2B400]">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/60">
                  Duration
                </p>
                <p className="text-sm font-semibold text-white">
                  {course.duration}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B5121B]/25 text-[#F2B400]">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/60">
                  Skill Level
                </p>
                <p className="text-sm font-semibold text-white">
                  {course.level}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B5121B]/25 text-[#F2B400]">
                <Laptop className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/60">
                  Training Mode
                </p>
                <p className="text-sm font-semibold text-white">
                  {modeLabels.join(" · ")}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B5121B]/25 text-[#F2B400]">
                <Layers className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/60">
                  Curriculum
                </p>
                <p className="text-sm font-semibold text-white">
                  {sortedModules.length} Modules ·{" "}
                  {course.projects.length > 0
                    ? `${course.projects.length}+ Projects`
                    : "Live Labs"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. HIRING PARTNERS LOGO STRIP
         ===================================================================== */}
      <section className="border-b border-[#EAEAEA] bg-white py-8">
        <div className="container-page space-y-5">
          <p className="text-center text-xs md:text-sm font-semibold text-[#292929]">
            Professionals &amp; Alumni Placed Across Leading Organizations
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {HIRING_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="relative h-7 w-22 opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  fill
                  sizes="88px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. COURSE SECTION SUB-NAVIGATION BAR
         ===================================================================== */}
      <nav
        aria-label="Course Sections"
        className="relative z-10 border-b border-white/10 bg-[#181622] text-white shadow-sm"
      >
        <div className="container-page flex items-center justify-start md:justify-center gap-2 overflow-x-auto py-2.5">
          {SUBNAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-lg px-3.5 py-1.5 text-xs md:text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* =====================================================================
          4. COURSE OVERVIEW (Clean 2-Column Split)
         ===================================================================== */}
      <section id="overview" className="py-14 md:py-16 bg-white scroll-mt-28">
        <div className="container-page space-y-8">
          <div className="text-center space-y-2">
            <h2 className="heading-2 text-[#111111]">Course Overview</h2>
            <p className="text-sm text-[#666666] max-w-2xl mx-auto">
              Structured, hands-on training designed for real-world job readiness in Coimbatore &amp; global tech/finance teams.
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-6 md:p-8 space-y-5">
              <p className="text-sm md:text-base leading-relaxed text-[#292929]">
                {course.overview}
              </p>

              {course.learningObjectives.length > 0 && (
                <div className="space-y-3 pt-2 border-t border-[#EAEAEA]">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#B5121B]">
                    What You Will Master
                  </h3>
                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {course.learningObjectives.map((obj) => (
                      <li
                        key={obj}
                        className="flex items-start gap-2.5 text-xs md:text-sm text-[#292929]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B5121B]" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-xl border border-[#EAEAEA] bg-white p-4 text-xs md:text-sm text-[#444444]">
                <span className="font-semibold text-[#111111]">Eligibility: </span>
                {course.eligibility}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#EAEAEA] shadow-md">
                <Image
                  src="/images/facility-classroom.jpg"
                  alt="Srikara Academy Practical Training Classroom"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. SYLLABUS OVERVIEW (Clean Accordion Container Matching Reference)
         ===================================================================== */}
      <section
        id="syllabus"
        className="border-t border-[#EAEAEA] bg-white py-14 md:py-16 scroll-mt-28"
      >
        <div className="container-page space-y-8">
          <div className="text-center space-y-2">
            <h2 className="heading-2 text-[#111111]">
              Explore Our Industry-Aligned Curriculum
            </h2>
            <p className="text-sm text-[#666666]">
              Step-by-step module breakdown from core fundamentals to capstone implementation.
            </p>
          </div>

          <div className="mx-auto max-w-4xl rounded-2xl border border-[#B5121B]/12 bg-[#F8F5F7] p-3 md:p-4">
            <div className="rounded-xl border border-[#EAEAEA] bg-white p-4 shadow-xs md:p-6">
              {/* Top Header Row: Course Syllabus + Expand all */}
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-medium text-[#555555]">
                  Course Syllabus
                </span>
                <button
                  type="button"
                  onClick={toggleExpandAll}
                  className="text-xs font-semibold text-[#B5121B] hover:underline cursor-pointer"
                >
                  {allExpanded ? "Collapse all" : "Expand all"}
                </button>
              </div>

              {/* Accordion Module Stack */}
              <div className="divide-y divide-[#EAEAEA] overflow-hidden rounded-xl border border-[#EAEAEA]">
                {sortedModules.map((mod, idx) => {
                  const isOpen = expandedModules.includes(idx);
                  return (
                    <div key={mod.id} className="bg-white">
                      <button
                        type="button"
                        onClick={() => toggleModule(idx)}
                        aria-expanded={isOpen}
                        className={`flex w-full items-center justify-between px-5 py-4 text-left transition-colors cursor-pointer ${
                          isOpen
                            ? "bg-gradient-to-r from-[#B5121B] to-[#8F0010] text-white"
                            : "bg-white text-[#111111] hover:bg-[#FAFAFA]"
                        }`}
                      >
                        <span className="text-sm md:text-[15px] font-semibold">
                          Module {String(idx + 1).padStart(2, "0")}: {mod.title}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-white" : "text-[#555555]"
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <ul className="space-y-2.5 bg-white px-5 py-4">
                          {mod.topics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-start gap-3 text-xs md:text-sm text-[#292929]"
                            >
                              <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B5121B]" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. TOOLS, PROJECTS & CAREER OPPORTUNITIES
         ===================================================================== */}
      <section
        id="projects-tools"
        className="py-14 md:py-16 bg-white scroll-mt-28"
      >
        <div className="container-page space-y-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Tools */}
            <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#B5121B]/10 text-[#B5121B]">
                  <Wrench className="h-4 w-4" />
                </span>
                <h3 className="text-base font-bold text-[#111111]">
                  Tools &amp; Technologies
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {course.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-[#E5E5E5] bg-white px-3 py-1.5 text-xs font-medium text-[#292929]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#B5121B]/10 text-[#B5121B]">
                  <FolderGit2 className="h-4 w-4" />
                </span>
                <h3 className="text-base font-bold text-[#111111]">
                  Capstone Projects
                </h3>
              </div>
              <ul className="space-y-2">
                {course.projects.map((proj) => (
                  <li
                    key={proj}
                    className="flex items-start gap-2 text-xs md:text-sm text-[#292929]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B5121B]" />
                    <span>{proj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Career Opportunities */}
            <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#B5121B]/10 text-[#B5121B]">
                  <Briefcase className="h-4 w-4" />
                </span>
                <h3 className="text-base font-bold text-[#111111]">
                  Career Opportunities
                </h3>
              </div>
              <ul className="space-y-2">
                {course.careerOpportunities.map((role) => (
                  <li
                    key={role}
                    className="flex items-start gap-2 text-xs md:text-sm text-[#292929]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B5121B]" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. MID-PAGE DARK CTA BANNER
         ===================================================================== */}
      <section className="py-6 bg-white">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#141418] via-[#21192D] to-[#141418] px-6 py-10 text-white shadow-xl md:px-12">
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-8 space-y-3">
                <span className="inline-block rounded-full bg-[#B5121B] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  Free Live Demo Available
                </span>
                <h2 className="heading-2 text-white">{course.title}</h2>
                <p className="text-sm text-white/75 max-w-xl">
                  Experience our practical teaching style in Coimbatore or Live Online before enrolling.
                </p>
                <div className="pt-2">
                  <Link
                    href={`/book-demo?course=${encodeURIComponent(course.title)}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#F2B400] px-5 py-2.5 text-sm font-bold text-[#111111] transition-colors hover:bg-[#eab308]"
                  >
                    Book Free Demo
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="hidden md:flex md:col-span-4 justify-end">
                <div className="relative h-44 w-44 overflow-hidden rounded-2xl border border-white/15 bg-white/5">
                  <Image
                    src="/images/hero-student-cutout.png"
                    alt="Srikara Academy Learner"
                    fill
                    sizes="180px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. REAL CAREER GAINS & CERTIFICATION (Dark Section)
         ===================================================================== */}
      <section className="mt-10 bg-[#121217] py-14 text-white md:py-16">
        <div className="container-page space-y-14">
          {/* Testimonials */}
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h2 className="heading-2 text-white">
                Real Career Gains Powered by Upskilling
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {LEARNER_GAINS.map((t) => (
                <div
                  key={t.name}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-6 space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-0.5 text-[#F2B400]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#F2B400]" />
                      ))}
                    </div>
                    <p className="text-xs md:text-sm leading-relaxed text-white/80">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="border-t border-white/10 pt-3">
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-white/60">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certification */}
          <div
            id="certification"
            className="grid grid-cols-1 items-center gap-10 border-t border-white/10 pt-14 lg:grid-cols-12 scroll-mt-28"
          >
            <div className="lg:col-span-6 space-y-5">
              <h2 className="heading-2 text-white">Certification</h2>
              <p className="text-sm text-white/75">
                {course.certificationInfo}
              </p>
              <div className="space-y-4">
                {[
                  {
                    icon: FileCheck2,
                    title: "Industry-Recognized Credential",
                    desc: "Stand out to recruiters with verified completion of practical modules & capstone projects.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "LinkedIn & Resume Ready",
                    desc: "Add your Srikara Academy certification directly to your CV and professional profile.",
                  },
                  {
                    icon: Code2,
                    title: "Backed by Live Assessments",
                    desc: "Evaluated on real assignments, coding/accounting labs, and mock interview performance.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#B5121B]/25 text-[#F2B400]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-white/70">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-white p-2 shadow-2xl">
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
          9. FAQS + COURSE ENQUIRY FORM
         ===================================================================== */}
      <section id="faqs" className="py-14 md:py-16 bg-white scroll-mt-28">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: FAQs */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="heading-2 text-[#111111]">
                Frequently Asked Questions
              </h2>
              <p className="mt-1 text-sm text-[#666666]">
                Common questions about {course.title}, batch timings, and placement support.
              </p>
            </div>

            <div className="space-y-3">
              {course.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-[#111111] cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#B5121B] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#EAEAEA] bg-white px-5 py-3.5 text-xs md:text-sm leading-relaxed text-[#555555]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Course Enquiry Card */}
          <div id="course-enquiry" className="lg:col-span-5 scroll-mt-28">
            <div className="rounded-2xl border border-[#EAEAEA] bg-white p-6 shadow-lg">
              <div className="mb-4 border-b border-[#F0F0F0] pb-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B5121B]">
                  Admissions &amp; Free Demo
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#111111]">
                  Enquire About {course.title}
                </h3>
              </div>
              <EnquiryForm
                type="COURSE_ENQUIRY"
                courses={allCoursesForForm}
                defaultCourseSlug={course.slug}
                defaultCourseTitle={course.title}
                submitLabel="Request Syllabus & Demo"
                sourcePage={`/courses/${course.slug}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. EXPLORE MORE COURSES
         ===================================================================== */}
      {relatedCourses.length > 0 && (
        <section className="border-t border-[#EAEAEA] bg-[#FAFAFA] py-14">
          <div className="container-page space-y-8">
            <div className="text-center space-y-1.5">
              <h2 className="heading-2 text-[#111111]">Explore More Courses</h2>
              <p className="text-sm text-[#666666]">
                Continue your learning journey with related career tracks.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedCourses.map((rc) => (
                <Link
                  key={rc.id}
                  href={`/courses/${rc.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#EAEAEA] bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#B5121B]/40 hover:shadow-md"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-[#141418]">
                    <Image
                      src={rc.image}
                      alt={rc.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4 space-y-3">
                    <div>
                      <h3 className="line-clamp-2 text-base font-semibold text-[#111111] group-hover:text-[#B5121B]">
                        {rc.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-[#666666]">
                        {rc.shortDescription}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#F0F0F0] pt-3 text-xs font-medium text-[#555555]">
                      <span>{rc.duration}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#B5121B]">
                        View Syllabus <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
