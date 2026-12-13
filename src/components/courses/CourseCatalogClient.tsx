"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
  Search,
  SlidersHorizontal,
  Star,
  Users,
  X,
} from "lucide-react";
import { EmptyState } from "@/components/ui/States";
import { Input } from "@/components/ui/Primitives";
import type { Course, CourseCategory, TrainingMode } from "@/lib/types";

interface CourseCatalogClientProps {
  courses: Course[];
  categories: CourseCategory[];
}

interface BannerSlide {
  id: string;
  image: string;
  alt: string;
  href: string;
}

const BANNER_SLIDES: BannerSlide[] = [
  {
    id: "career-bundle-8in1",
    image: "/images/course-banner-1.jpg",
    alt: "Srikara Academy - Get Job Ready with Our 8-in-1 Full Stack & AI Bundle",
    href: "/book-demo",
  },
  {
    id: "accounting-finance-courses",
    image: "/images/course-banner-2.jpg",
    alt: "Srikara Academy - Accounting & Finance Courses",
    href: "/courses/accounting-finance-taxation",
  },
];

interface CareerPathCard {
  id: string;
  title: string;
  image: string;
  badges: string[];
  pills: string[];
  href: string;
}

const CAREER_PATHS: CareerPathCard[] = [
  {
    id: "path-data-ai",
    title: "Data Science & AI Mastery Program: Python, ML & Power BI",
    image: "/images/cat-data-analytics.jpg",
    badges: ["Python", "Power BI", "GenAI"],
    pills: ["Live Mentor Classes", "Real Industry Projects", "Placement Assistance"],
    href: "/courses/data-analytics",
  },
  {
    id: "path-ux-ui",
    title: "UX/UI & Product Design Bundle: Figma, Design Systems & AI",
    image: "/images/cat-digital-marketing.jpg",
    badges: ["Figma", "UX Research", "Prototyping"],
    pills: ["Portfolio Case Studies", "Design Critiques", "Interview Readiness"],
    href: "/courses/digital-marketing-creative-design",
  },
  {
    id: "path-fullstack",
    title: "Full Stack Web Development Track: Java, Python, React & SQL",
    image: "/images/cat-technology.jpg",
    badges: ["React", "Java / Python", "Cloud"],
    pills: ["Daily Coding Labs", "3+ Live Deployments", "Mock Tech Interviews"],
    href: "/courses/software-development",
  },
];

type SortOption = "popular" | "duration-asc" | "title-asc" | "level";

const LEVEL_OPTIONS: Course["level"][] = [
  "Beginner",
  "Beginner to Intermediate",
  "Intermediate",
  "All Levels",
];

const DURATION_OPTIONS: Course["durationGroup"][] = [
  "Short-Term (Under 40 Hrs)",
  "Standard (40–80 Hrs)",
  "Mastery (100+ Hrs)",
];

const MODE_OPTIONS: { value: TrainingMode; label: string }[] = [
  { value: "CLASSROOM", label: "Classroom (Coimbatore)" },
  { value: "ONLINE", label: "Live Online" },
  { value: "HYBRID", label: "Hybrid" },
];

function getCourseRating(course: Course): string {
  const ratings = ["4.9", "4.8", "4.9", "4.7", "4.8", "4.9"];
  return ratings[course.sortOrder % ratings.length] ?? "4.8";
}

function parseHours(duration: string): number {
  const match = duration.match(/(\d+)/);
  return match ? Number(match[1]) : 60;
}

function ReferenceCourseCard({
  course,
  footerActionLabel,
  footerActionHref,
}: {
  course: Course;
  footerActionLabel?: string;
  footerActionHref?: string;
}) {
  const rating = getCourseRating(course);
  const modeLabel = course.trainingModes.includes("CLASSROOM")
    ? "Classroom & Online"
    : "Live Online";

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-[0_2px_10px_-2px_rgba(17,17,17,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B5121B]/40 hover:shadow-[0_14px_28px_-10px_rgba(17,17,17,0.12)]">
      {/* Thumbnail */}
      <Link
        href={`/courses/${course.slug}`}
        className="relative block aspect-video w-full overflow-hidden bg-[#141418]"
      >
        <Image
          src={course.image}
          alt={course.title}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

        {/* Bottom-left mode/language pill */}
        <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 rounded-md bg-white/95 px-2 py-0.5 text-[11px] font-semibold text-[#111111] shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B5121B]" />
          {modeLabel}
        </span>

        {/* Bottom-right rating pill */}
        <span className="absolute bottom-2.5 right-3 inline-flex items-center gap-1 rounded-md bg-[#111111]/90 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
          <Star className="h-3 w-3 fill-[#F2B400] text-[#F2B400]" />
          {rating}
        </span>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <Link href={`/courses/${course.slug}`}>
            <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-[#111111] transition-colors group-hover:text-[#B5121B]">
              {course.title}
            </h3>
          </Link>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#666666]">
            {course.shortDescription}
          </p>
        </div>

        {/* Meta row */}
        <div className="mt-4 flex items-center justify-between border-t border-[#F0F0F0] pt-3 text-xs text-[#555555]">
          <span className="inline-flex items-center gap-1 font-medium">
            <Clock className="h-3.5 w-3.5 text-[#888888]" />
            {course.duration}
          </span>
          <span className="inline-flex items-center gap-1 font-medium">
            <BookOpen className="h-3.5 w-3.5 text-[#888888]" />
            {course.level === "Beginner to Intermediate" ? "Beginner+" : course.level}
          </span>
        </div>

        {footerActionLabel ? (
          <Link
            href={footerActionHref ?? `/courses/${course.slug}`}
            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#F5F5F5] px-3 py-2 text-xs font-semibold text-[#111111] transition-colors hover:bg-[#B5121B] hover:text-white"
          >
            {footerActionLabel}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        ) : (
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#111111]">
              {course.projects.length > 0
                ? `${course.projects.length}+ Live Projects`
                : "Certificate Included"}
            </span>
            <Link
              href={`/courses/${course.slug}`}
              className="inline-flex items-center gap-1 font-semibold text-[#B5121B] hover:underline"
            >
              Syllabus <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}

function FilterAccordion({
  title,
  defaultOpen = true,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div className="border-b border-[#EAEAEA] py-3.5 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between text-left text-xs font-semibold uppercase tracking-wider text-[#292929] cursor-pointer"
        aria-expanded={open}
      >
        <span>{title}</span>
        <ChevronDown
          className={`h-4 w-4 text-[#666666] transition-transform duration-200 ${open ? "rotate-180" : ""
            }`}
        />
      </button>
      {open && <div className="mt-3 space-y-2">{children}</div>}
    </div>
  );
}

export function CourseCatalogClient({
  courses,
  categories,
}: CourseCatalogClientProps) {
  // 1. Top Hero Banner Carousel
  const [slideIdx, setSlideIdx] = React.useState(0);
  const [bannerPaused, setBannerPaused] = React.useState(false);

  React.useEffect(() => {
    if (bannerPaused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [bannerPaused]);

  // 2. Trending Skills Tabs
  const trendingTabs = React.useMemo(() => {
    return categories.map((cat) => ({
      slug: cat.slug,
      label: cat.shortName || cat.name,
    }));
  }, [categories]);

  const [activeTrendingSlug, setActiveTrendingSlug] = React.useState<string>(
    trendingTabs[0]?.slug ?? ""
  );

  const trendingCourses = React.useMemo(() => {
    const byCat = courses.filter((c) => c.categorySlug === activeTrendingSlug);
    return (byCat.length > 0 ? byCat : courses).slice(0, 4);
  }, [courses, activeTrendingSlug]);

  // 3. New Courses & Foundation Tracks
  const newCourses = React.useMemo(() => {
    const aiOrFeatured = courses.filter(
      (c) =>
        c.featured ||
        c.title.toLowerCase().includes("ai") ||
        c.title.toLowerCase().includes("gen") ||
        c.title.toLowerCase().includes("ux")
    );
    return (aiOrFeatured.length >= 4 ? aiOrFeatured : courses).slice(0, 4);
  }, [courses]);

  const foundationCourses = React.useMemo(() => {
    const starters = courses.filter(
      (c) =>
        c.level === "Beginner" ||
        c.durationGroup === "Short-Term (Under 40 Hrs)" ||
        c.level === "All Levels"
    );
    return (starters.length >= 4 ? starters : courses).slice(0, 4);
  }, [courses]);

  // 4. Explore All Courses Filters
  const [search, setSearch] = React.useState("");
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([]);
  const [selectedModes, setSelectedModes] = React.useState<TrainingMode[]>([]);
  const [selectedLevels, setSelectedLevels] = React.useState<Course["level"][]>([]);
  const [selectedDurations, setSelectedDurations] = React.useState<
    Course["durationGroup"][]
  >([]);
  const [sortBy, setSortBy] = React.useState<SortOption>("popular");
  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);

  const exploreRef = React.useRef<HTMLElement | null>(null);

  const jumpToExplore = (categorySlug?: string) => {
    if (categorySlug) {
      setSelectedCategories([categorySlug]);
    } else {
      setSelectedCategories([]);
    }
    exploreRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleItem = <T extends string>(
    list: T[],
    setList: React.Dispatch<React.SetStateAction<T[]>>,
    value: T
  ) => {
    setList((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const clearAllFilters = () => {
    setSearch("");
    setSelectedCategories([]);
    setSelectedModes([]);
    setSelectedLevels([]);
    setSelectedDurations([]);
    setSortBy("popular");
  };

  const activeFilterCount =
    selectedCategories.length +
    selectedModes.length +
    selectedLevels.length +
    selectedDurations.length +
    (search.trim() ? 1 : 0);

  const filteredCourses = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = courses.filter((course) => {
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(course.categorySlug)
      ) {
        return false;
      }
      if (
        selectedModes.length > 0 &&
        !selectedModes.some((m) => course.trainingModes.includes(m))
      ) {
        return false;
      }
      if (selectedLevels.length > 0 && !selectedLevels.includes(course.level)) {
        return false;
      }
      if (
        selectedDurations.length > 0 &&
        !selectedDurations.includes(course.durationGroup)
      ) {
        return false;
      }
      if (q) {
        const hay =
          `${course.title} ${course.shortDescription} ${course.tools.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "duration-asc") {
      return [...list].sort((a, b) => parseHours(a.duration) - parseHours(b.duration));
    }
    if (sortBy === "title-asc") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortBy === "level") {
      return [...list].sort((a, b) => a.level.localeCompare(b.level));
    }
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured) || a.sortOrder - b.sortOrder);
  }, [
    courses,
    search,
    selectedCategories,
    selectedModes,
    selectedLevels,
    selectedDurations,
    sortBy,
  ]);

  // 5. Bottom Callback Form
  const [cbName, setCbName] = React.useState("");
  const [cbPhone, setCbPhone] = React.useState("");
  const [cbSending, setCbSending] = React.useState(false);
  const [cbDone, setCbDone] = React.useState(false);
  const [cbError, setCbError] = React.useState<string | null>(null);

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCbError(null);
    setCbSending(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "DEMO_BOOKING",
          fullName: cbName,
          mobileNumber: cbPhone,
          email: "callback@srikaraacademy.com",
          courseTitle: "All Courses Callback Request",
          trainingMode: "Classroom (Coimbatore)",
          consent: true,
          sourcePage: "/courses",
          website: "",
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setCbError(json.error || "Please enter a valid name and 10-digit phone number.");
      } else {
        setCbDone(true);
        setCbName("");
        setCbPhone("");
      }
    } catch {
      setCbError("Unable to submit right now. Please call +91 98430 93936.");
    } finally {
      setCbSending(false);
    }
  };

  return (
    <div className="bg-white">
      {/* =====================================================================
          1. AUTO-SCROLLING IMAGE BANNER CAROUSEL
         ===================================================================== */}
      <section
        aria-label="Featured course banners"
        className="border-b border-[#EAEAEA] bg-[#FAFAFA] py-4 md:py-6"
        onMouseEnter={() => setBannerPaused(true)}
        onMouseLeave={() => setBannerPaused(false)}
      >
        <div className="container-page">
          <div className="relative mx-auto max-w-[1024px] overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white shadow-sm">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${slideIdx * 100}%)` }}
            >
              {BANNER_SLIDES.map((slide, idx) => (
                <Link
                  key={slide.id}
                  href={slide.href}
                  className="relative flex aspect-[1024/341] w-full shrink-0 items-center justify-center bg-white"
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    width={1024}
                    height={341}
                    unoptimized
                    priority={idx === 0}
                    className="block h-auto w-full object-contain"
                  />
                </Link>
              ))}
            </div>

            {/* Prev / Next Overlay Arrows */}
            <button
              type="button"
              aria-label="Previous banner slide"
              onClick={() =>
                setSlideIdx((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length)
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full border border-[#E0E0E0] bg-white/95 text-[#111111] shadow-md transition-colors hover:bg-white hover:border-[#B5121B] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4 md:h-5 md:w-5" />
            </button>

            <button
              type="button"
              aria-label="Next banner slide"
              onClick={() => setSlideIdx((prev) => (prev + 1) % BANNER_SLIDES.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full border border-[#E0E0E0] bg-white/95 text-[#111111] shadow-md transition-colors hover:bg-white hover:border-[#B5121B] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4 md:h-5 md:w-5" />
            </button>
          </div>

          {/* Bottom Dot Indicators */}
          <div className="mt-3 flex items-center justify-center gap-2">
            {BANNER_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === slideIdx ? "w-7 bg-[#B5121B]" : "w-2 bg-[#D4D4D4] hover:bg-[#999999]"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. TRENDING SKILLS (Tabbed 4-Column Row)
         ===================================================================== */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container-page space-y-8">
          <div className="text-center space-y-2">
            <h2 className="heading-2 text-[#111111]">Trending Skills</h2>
            <p className="text-sm text-[#666666]">
              Most-enrolled job-oriented tracks curated with Coimbatore &amp; global hiring partners.
            </p>
          </div>

          {/* Horizontal Category Tabs */}
          <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto border-b border-[#EAEAEA] pb-px">
            {trendingTabs.map((tab) => {
              const active = tab.slug === activeTrendingSlug;
              return (
                <button
                  key={tab.slug}
                  type="button"
                  onClick={() => setActiveTrendingSlug(tab.slug)}
                  className={`shrink-0 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${active
                    ? "border-[#B5121B] text-[#B5121B]"
                    : "border-transparent text-[#555555] hover:text-[#111111]"
                    }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 4-Card Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trendingCourses.map((course) => (
              <ReferenceCourseCard key={course.id} course={course} />
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => jumpToExplore(activeTrendingSlug)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#B5121B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#8F0010] cursor-pointer"
            >
              View all{" "}
              {trendingTabs.find((t) => t.slug === activeTrendingSlug)?.label ?? ""}{" "}
              courses
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. PICK A CAREER PATH (Dark Signature Showcase)
         ===================================================================== */}
      <section className="py-6 md:py-10">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#141418] via-[#1C1826] to-[#111111] px-6 py-12 text-white shadow-xl md:px-10 md:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[#B5121B]/20 blur-3xl"
            />

            <div className="relative z-10 text-center space-y-2 mb-10">
              <h2 className="heading-2 text-white">Pick a Career Path</h2>
              <p className="text-sm text-white/70 max-w-xl mx-auto">
                Structured multi-month bootcamps combining live classroom practice, real projects, and placement readiness.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {CAREER_PATHS.map((path) => (
                <div
                  key={path.id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-white/[0.05] backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-white/25"
                >
                  <div>
                    <div className="relative h-44 w-full overflow-hidden">
                      <Image
                        src={path.image}
                        alt={path.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141418] via-[#141418]/30 to-transparent" />
                      <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                        {path.badges.map((b) => (
                          <span
                            key={b}
                            className="rounded bg-black/75 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-5 space-y-4">
                      <h3 className="text-base font-semibold leading-snug text-white">
                        {path.title}
                      </h3>

                      <div className="space-y-2">
                        {path.pills.map((pill) => (
                          <div
                            key={pill}
                            className="flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/85"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#F2B400]" />
                            <span>{pill}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <Link
                      href={path.href}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#B5121B] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#8F0010]"
                    >
                      Know More
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. NEW COURSES FOR YOU (4-Column Row)
         ===================================================================== */}
      <section className="py-12 md:py-14 bg-white">
        <div className="container-page space-y-8">
          <div className="text-center space-y-1.5">
            <h2 className="heading-2 text-[#111111]">New Courses for you</h2>
            <p className="text-sm text-[#666666]">
              Updated 2026 curricula with GenAI workflows, modern frameworks, and practical labs.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {newCourses.map((course) => (
              <ReferenceCourseCard key={`new-${course.id}`} course={course} />
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => jumpToExplore()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#111111] bg-white px-4 py-2 text-xs font-semibold text-[#111111] transition-colors hover:bg-[#111111] hover:text-white cursor-pointer"
            >
              View all New courses
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. FOUNDATION & FREE DEMO TRACKS (4-Column Row)
         ===================================================================== */}
      <section className="py-12 md:py-14 bg-[#FAFAFA] border-y border-[#EAEAEA]">
        <div className="container-page space-y-8">
          <div className="text-center space-y-1.5">
            <h2 className="heading-2 text-[#111111]">
              Starter &amp; Free Demo Tracks
            </h2>
            <p className="text-sm text-[#666666]">
              Begin with a free live demo class before enrolling in a full certification track.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {foundationCourses.map((course) => (
              <ReferenceCourseCard
                key={`starter-${course.id}`}
                course={course}
                footerActionLabel="Book Free Demo"
                footerActionHref={`/book-demo?course=${encodeURIComponent(course.title)}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. EXPLORE ALL COURSES (Left Filter Sidebar + Right 3-Column Grid)
         ===================================================================== */}
      <section
        id="explore-all"
        ref={exploreRef}
        className="py-14 md:py-16 bg-white scroll-mt-20"
      >
        <div className="container-page space-y-6">
          {/* Header Row: Title + Search + Sort Dropdown */}
          <div className="flex flex-col gap-4 border-b border-[#EAEAEA] pb-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="heading-2 text-[#111111]">Explore all courses</h2>
              <p className="mt-1 text-xs md:text-sm text-[#666666]">
                Showing {filteredCourses.length} of {courses.length} published courses
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#888888]" />
                <Input
                  aria-label="Search courses"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search course or skill..."
                  className="h-9 pl-9 text-sm"
                />
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="sort-courses" className="text-xs font-medium text-[#666666] shrink-0">
                  Sort by:
                </label>
                <select
                  id="sort-courses"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-9 rounded-lg border border-[#E5E5E5] bg-white px-3 text-xs font-semibold text-[#111111] focus:border-[#B5121B] focus:outline-none"
                >
                  <option value="popular">Popular</option>
                  <option value="duration-asc">Duration: Short to Long</option>
                  <option value="title-asc">Title: A–Z</option>
                  <option value="level">Level</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-xs font-semibold text-[#111111] lg:hidden cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
              </button>
            </div>
          </div>

          {/* Sidebar + Grid */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Filter Sidebar */}
            <aside
              className={`lg:col-span-3 ${mobileFiltersOpen ? "block" : "hidden lg:block"
                }`}
            >
              <div className="sticky top-24 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-4">
                <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111]">
                    <SlidersHorizontal className="h-4 w-4 text-[#B5121B]" />
                    Filter by
                  </span>
                  {activeFilterCount > 0 && (
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="text-xs font-semibold text-[#B5121B] hover:underline cursor-pointer"
                    >
                      Reset all
                    </button>
                  )}
                </div>

                <FilterAccordion title="Category">
                  {categories.map((cat) => (
                    <label
                      key={cat.id}
                      className="flex items-center gap-2.5 text-xs text-[#292929] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat.slug)}
                        onChange={() =>
                          toggleItem(selectedCategories, setSelectedCategories, cat.slug)
                        }
                        className="h-3.5 w-3.5 rounded border-[#CCCCCC] accent-[#B5121B]"
                      />
                      <span className="truncate">{cat.shortName || cat.name}</span>
                    </label>
                  ))}
                </FilterAccordion>

                <FilterAccordion title="Training Mode">
                  {MODE_OPTIONS.map((mode) => (
                    <label
                      key={mode.value}
                      className="flex items-center gap-2.5 text-xs text-[#292929] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedModes.includes(mode.value)}
                        onChange={() =>
                          toggleItem(selectedModes, setSelectedModes, mode.value)
                        }
                        className="h-3.5 w-3.5 rounded border-[#CCCCCC] accent-[#B5121B]"
                      />
                      <span>{mode.label}</span>
                    </label>
                  ))}
                </FilterAccordion>

                <FilterAccordion title="Level">
                  {LEVEL_OPTIONS.map((lvl) => (
                    <label
                      key={lvl}
                      className="flex items-center gap-2.5 text-xs text-[#292929] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedLevels.includes(lvl)}
                        onChange={() =>
                          toggleItem(selectedLevels, setSelectedLevels, lvl)
                        }
                        className="h-3.5 w-3.5 rounded border-[#CCCCCC] accent-[#B5121B]"
                      />
                      <span>{lvl}</span>
                    </label>
                  ))}
                </FilterAccordion>

                <FilterAccordion title="Duration" defaultOpen={false}>
                  {DURATION_OPTIONS.map((dur) => (
                    <label
                      key={dur}
                      className="flex items-center gap-2.5 text-xs text-[#292929] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedDurations.includes(dur)}
                        onChange={() =>
                          toggleItem(selectedDurations, setSelectedDurations, dur)
                        }
                        className="h-3.5 w-3.5 rounded border-[#CCCCCC] accent-[#B5121B]"
                      />
                      <span>{dur}</span>
                    </label>
                  ))}
                </FilterAccordion>
              </div>
            </aside>

            {/* Right 3-Column Course Grid */}
            <div className="lg:col-span-9 space-y-5">
              {/* Active Filter Chips */}
              {activeFilterCount > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {selectedCategories.map((slug) => {
                    const label =
                      categories.find((c) => c.slug === slug)?.shortName ?? slug;
                    return (
                      <button
                        key={slug}
                        type="button"
                        onClick={() =>
                          toggleItem(selectedCategories, setSelectedCategories, slug)
                        }
                        className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F5] px-3 py-1 text-xs font-medium text-[#111111] hover:bg-[#EAEAEA] cursor-pointer"
                      >
                        {label}
                        <X className="h-3 w-3" />
                      </button>
                    );
                  })}
                  {selectedModes.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => toggleItem(selectedModes, setSelectedModes, m)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F5] px-3 py-1 text-xs font-medium text-[#111111] hover:bg-[#EAEAEA] cursor-pointer"
                    >
                      {m}
                      <X className="h-3 w-3" />
                    </button>
                  ))}
                  {selectedLevels.map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => toggleItem(selectedLevels, setSelectedLevels, l)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F5] px-3 py-1 text-xs font-medium text-[#111111] hover:bg-[#EAEAEA] cursor-pointer"
                    >
                      {l}
                      <X className="h-3 w-3" />
                    </button>
                  ))}
                </div>
              )}

              {filteredCourses.length === 0 ? (
                <EmptyState
                  title="No matching courses found"
                  description="Try clearing a filter or searching with another keyword."
                  actionLabel="Reset All Filters"
                  onReset={clearAllFilters}
                />
              ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredCourses.map((course) => (
                    <ReferenceCourseCard key={`all-${course.id}`} course={course} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. BOTTOM COUNSELLING & CALLBACK STRIP
         ===================================================================== */}
      <section className="py-12 bg-[#141418] text-white">
        <div className="container-page">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F2B400]">
                <Users className="h-4 w-4" />
                Career Counselling Desk
              </div>
              <h2 className="heading-3 text-white">
                Not sure which course fits your career goal?
              </h2>
              <p className="text-sm text-white/75">
                Talk to our academic counsellor in Coimbatore for a free 15-minute skill roadmap &amp; demo session.
              </p>
            </div>

            <div className="lg:col-span-6">
              {cbDone ? (
                <div className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                  <span>
                    Thank you! Our counsellor will call you shortly.
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={handleCallbackSubmit}
                  className="flex flex-col gap-3 sm:flex-row sm:items-center"
                >
                  <input
                    type="text"
                    required
                    value={cbName}
                    onChange={(e) => setCbName(e.target.value)}
                    placeholder="Your Name"
                    className="h-11 flex-1 rounded-lg border border-white/15 bg-white/10 px-3.5 text-sm text-white placeholder:text-white/50 focus:border-[#F2B400] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={cbPhone}
                    onChange={(e) => setCbPhone(e.target.value)}
                    placeholder="10-Digit Mobile"
                    className="h-11 flex-1 rounded-lg border border-white/15 bg-white/10 px-3.5 text-sm text-white placeholder:text-white/50 focus:border-[#F2B400] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={cbSending}
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#B5121B] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#8F0010] disabled:opacity-60 cursor-pointer"
                  >
                    {cbSending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Award className="h-4 w-4" />
                        Request Callback
                      </>
                    )}
                  </button>
                </form>
              )}
              {cbError && (
                <p className="mt-2 text-xs text-red-400">{cbError}</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
