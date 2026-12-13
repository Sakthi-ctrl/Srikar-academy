"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Clock, Flame, Layers, Sparkles } from "lucide-react";
import { TiltCard } from "@/components/ui/MotionPrimitives";
import type { Course } from "@/lib/types";

interface CategoryShowcaseItem {
  id: string;
  filterKey: "tech" | "accounting" | "marketing";
  title: string;
  subtitle: string;
  href: string;
  image: string;
  badge: string;
  duration: string;
  tags: string[];
  highlights: string[];
}

const SHOWCASE_CATEGORIES: CategoryShowcaseItem[] = [
  {
    id: "programming-ai",
    filterKey: "tech",
    title: "Programming • Development • AI & Data",
    subtitle: "Coding with AI",
    href: "/courses/technology-software-development",
    image: "/images/course-cat-programming.jpg",
    badge: "Most Popular",
    duration: "12–24 Weeks",
    tags: ["PYTHON", "REACT", "JAVA", "GEN-AI"],
    highlights: ["20+ Courses", "Live Cloud Projects", "100% Practical Labs"],
  },
  {
    id: "accounting-tax",
    filterKey: "accounting",
    title: "Accounting • Finance • Tax",
    subtitle: "Official Zoho Books & Tally",
    href: "/courses/accounting-finance-taxation",
    image: "/images/course-cat-accounting.jpg",
    badge: "Official Zoho Partner",
    duration: "8–14 Weeks",
    tags: ["ZOHO BOOKS", "TALLY PRIME", "GST", "INCOME TAX"],
    highlights: ["13+ Courses", "Live Ledger Filing", "Placement Support"],
  },
  {
    id: "marketing-design",
    filterKey: "marketing",
    title: "Digital Marketing & Creative Design",
    subtitle: "Creative Learning with AI",
    href: "/courses/digital-marketing-creative-design",
    image: "/images/course-cat-marketing.jpg",
    badge: "Portfolio Track",
    duration: "10–14 Weeks",
    tags: ["UI/UX FIGMA", "SEO", "META & GOOGLE ADS", "AI TOOLS"],
    highlights: ["4+ Courses", "Live Ad Campaigns", "30-Day Portfolio"],
  },
];

const FILTERS = [
  { key: "all", label: "All Domains" },
  { key: "tech", label: "Tech & AI" },
  { key: "accounting", label: "Accounting & Tax" },
  { key: "marketing", label: "Marketing & Design" },
] as const;

export function CourseCategoriesShowcase({
  featuredCourses = [],
}: {
  featuredCourses?: Course[];
}) {
  const prefersReduced = useReducedMotion();
  const [filter, setFilter] = React.useState<
    "all" | "tech" | "accounting" | "marketing"
  >("all");

  const visibleCards = React.useMemo(() => {
    if (filter === "all") return SHOWCASE_CATEGORIES;
    return SHOWCASE_CATEGORIES.filter((c) => c.filterKey === filter);
  }, [filter]);

  const filteredQuickCourses = React.useMemo(() => {
    if (filter === "all") return featuredCourses.slice(0, 4);
    const slugMap: Record<string, string> = {
      tech: "technology-software-development",
      accounting: "accounting-finance-taxation",
      marketing: "digital-marketing-creative-design",
    };
    return featuredCourses
      .filter((c) => c.categorySlug === slugMap[filter])
      .slice(0, 4);
  }, [featuredCourses, filter]);

  return (
    <section
      aria-labelledby="course-categories-heading"
      className="relative border-b border-[#E5E5E5] bg-[#F5F5F5]/70 py-16 md:py-24"
    >
      <div className="container-page">
        {/* Header + Interactive Filter Bar */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B5121B]/20 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B5121B]">
              <span className="signature-slash" />
              <span>Career-Ready Tracks</span>
            </div>
            <h2
              id="course-categories-heading"
              className="heading-2 mt-3 text-[#111111]"
            >
              Explore Our{" "}
              <span className="text-[#B5121B]">Course Categories</span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#666666] md:text-base">
              Choose an industry-aligned domain with live mentor guidance,
              structured syllabi, and dedicated placement preparation.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter course categories"
            className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#E5E5E5] bg-white p-1.5 shadow-2xs"
          >
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.key)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#B5121B] text-white shadow-sm"
                      : "text-[#292929] hover:bg-[#F5F5F5]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Tilt Category Cards */}
        <div
          className={`mt-10 grid grid-cols-1 gap-7 ${
            visibleCards.length === 1
              ? "lg:grid-cols-1 max-w-xl"
              : visibleCards.length === 2
                ? "md:grid-cols-2"
                : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {visibleCards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <TiltCard className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E5E5E5] bg-white shadow-[0_8px_28px_-10px_rgba(17,17,17,0.08)] transition-shadow duration-300 hover:border-[#B5121B]/40 hover:shadow-[0_20px_44px_-14px_rgba(17,17,17,0.16)]">
                  {/* Image Header */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111111]">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-[#111111]/20 to-transparent" />

                    <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#111111]/85 px-3 py-1 text-[11px] font-bold text-[#F2B400] backdrop-blur-xs">
                      <Flame className="h-3.5 w-3.5 text-[#B5121B]" />
                      <span>{card.badge}</span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                      <span className="text-xs font-semibold text-white/90">
                        {card.subtitle}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-xs">
                        <Clock className="h-3 w-3 text-[#F2B400]" />
                        {card.duration}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="text-lg font-extrabold tracking-tight text-[#111111] group-hover:text-[#B5121B] transition-colors">
                        {card.title}
                      </h3>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {card.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-[#E5E5E5] bg-[#F5F5F5] px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#292929]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <ul className="mt-4 space-y-1.5 text-xs text-[#666666]">
                        {card.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#B5121B]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Enrol / Syllabus Actions */}
                    <div className="mt-6 flex items-center gap-2.5 border-t border-[#F0F0F0] pt-4">
                      <Link
                        href={card.href}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#B5121B] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#8F0010]"
                      >
                        <span>View Syllabus</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/book-demo"
                        className="inline-flex items-center justify-center rounded-xl border border-[#E5E5E5] bg-white px-4 py-2.5 text-xs font-bold text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                      >
                        Enrol / Demo
                      </Link>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Popular Courses Strip */}
        {filteredQuickCourses.length > 0 && (
          <div className="mt-10 rounded-2xl border border-[#E5E5E5] bg-white p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0F0F0] pb-3.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#111111]">
                <Layers className="h-4 w-4 text-[#B5121B]" />
                <span>Popular Programmes in This Track</span>
              </div>
              <Link
                href="/courses"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#B5121B] hover:underline"
              >
                <span>Browse Full Catalog</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {filteredQuickCourses.map((course) => (
                <Link
                  key={course.id}
                  href={`/courses/${course.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-4 py-3 transition-all hover:border-[#B5121B]/45 hover:bg-white"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#111111] group-hover:text-[#B5121B]">
                      {course.title}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#666666]">
                      <Sparkles className="h-3 w-3 text-[#F2B400]" />
                      <span>{course.duration}</span>
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#999999] transition-transform group-hover:translate-x-1 group-hover:text-[#B5121B]" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
