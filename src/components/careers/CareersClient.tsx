"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  GraduationCap,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { EmptyState } from "@/components/ui/States";
import { Input } from "@/components/ui/Primitives";
import type { Course } from "@/lib/types";
import type { JobListing } from "@/lib/jobs-types";

interface CareersClientProps {
  initialData: {
    items: JobListing[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    totalPublished: number;
  };
  courses: Pick<Course, "slug" | "title">[];
}

const PLATFORMS = [
  "ALL",
  "LinkedIn",
  "Naukri",
  "Indeed",
  "Foundit",
  "Internshala",
  "Company Careers",
  "Authorized API",
];

const EMPLOYMENT_TYPES = ["ALL", "Full-Time", "Internship", "Contract", "Part-Time"];
const WORK_MODES = ["ALL", "On-site", "Hybrid", "Remote"];

function formatDateShort(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

function getPlatformBadgeColor(platform: string): string {
  switch (platform) {
    case "LinkedIn":
      return "bg-[#0A66C2]/10 text-[#0A66C2] border-[#0A66C2]/25";
    case "Naukri":
      return "bg-[#275DF5]/10 text-[#275DF5] border-[#275DF5]/25";
    case "Indeed":
      return "bg-[#2164F3]/10 text-[#2164F3] border-[#2164F3]/25";
    case "Foundit":
      return "bg-[#6D28D9]/10 text-[#6D28D9] border-[#6D28D9]/25";
    case "Internshala":
      return "bg-[#00A5EC]/10 text-[#0284C7] border-[#0284C7]/25";
    default:
      return "bg-[#B5121B]/10 text-[#B5121B] border-[#B5121B]/25";
  }
}

export function CareersClient({ initialData, courses }: CareersClientProps) {
  const [data, setData] = React.useState(initialData);
  const [loading, setLoading] = React.useState(false);

  const [search, setSearch] = React.useState("");
  const [platform, setPlatform] = React.useState("ALL");
  const [courseSlug, setCourseSlug] = React.useState("ALL");
  const [employmentType, setEmploymentType] = React.useState("ALL");
  const [workMode, setWorkMode] = React.useState("ALL");
  const [sort, setSort] = React.useState<"newest" | "verified" | "company">("newest");
  const [page, setPage] = React.useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);
  const [selectedJob, setSelectedJob] = React.useState<JobListing | null>(null);

  const courseMap = React.useMemo(() => {
    const map = new Map<string, string>();
    for (const c of courses) map.set(c.slug, c.title);
    return map;
  }, [courses]);

  const fetchJobs = React.useCallback(
    async (nextPage: number) => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (search.trim()) params.set("search", search.trim());
        if (platform !== "ALL") params.set("platform", platform);
        if (courseSlug !== "ALL") params.set("course", courseSlug);
        if (employmentType !== "ALL") params.set("type", employmentType);
        if (workMode !== "ALL") params.set("mode", workMode);
        params.set("sort", sort);
        params.set("page", String(nextPage));
        params.set("limit", "9");

        const res = await fetch(`/api/jobs?${params.toString()}`);
        if (res.ok) {
          const json = await res.json();
          setData(json);
        }
      } finally {
        setLoading(false);
      }
    },
    [search, platform, courseSlug, employmentType, workMode, sort]
  );

  const firstRenderRef = React.useRef(true);
  React.useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return;
    }
    const timer = window.setTimeout(() => {
      fetchJobs(page);
    }, 200);
    return () => window.clearTimeout(timer);
  }, [fetchJobs, page]);

  const resetFilters = () => {
    setSearch("");
    setPlatform("ALL");
    setCourseSlug("ALL");
    setEmploymentType("ALL");
    setWorkMode("ALL");
    setSort("newest");
    setPage(1);
  };

  return (
    <div className="bg-white">
      {/* =====================================================================
          1. LIGHT SOFT-BLUSH CAREERS HERO
         ===================================================================== */}
      <section className="relative overflow-hidden border-b border-[#EAEAEA] bg-gradient-to-br from-[#FFF8F8] via-white to-[#FDF1F1] py-10 md:py-12">
        <div className="container-page relative z-10 space-y-6">
          <Breadcrumb
            items={[
              { name: "Home", path: "/" },
              { name: "Careers", path: "/careers" },
            ]}
          />

          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#EAEAEA] bg-white px-3.5 py-1 text-xs font-semibold text-[#292929] shadow-2xs">
                <ShieldCheck className="h-3.5 w-3.5 text-[#B5121B]" />
                <span>Authorized Job Aggregator · Verified Direct Apply Links</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B5121B] pt-1">
                <span className="signature-slash" />
                <span>Careers &amp; Live Job Opportunities</span>
              </div>
              <h1 className="heading-1 text-[#111111]">
                Careers &amp; Live Job Opportunities
              </h1>
              <p className="text-sm md:text-base leading-relaxed text-[#555555]">
                Explore verified openings from LinkedIn, Naukri, Indeed, Foundit, Internshala, and official employer portals—matched to Srikara Academy&apos;s career tracks.
              </p>
            </div>

            <div className="rounded-2xl border border-[#EAEAEA] bg-white px-7 py-5 text-center shadow-sm">
              <p className="text-3xl md:text-4xl font-extrabold text-[#B5121B]">
                {data.totalPublished}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#555555]">
                Active Verified Openings
              </p>
            </div>
          </div>

          {/* Course-Based Quick Recommendation Bar */}
          <div className="flex flex-wrap items-center gap-2 border-t border-[#EAEAEA] pt-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#292929] mr-1">
              <Sparkles className="h-3.5 w-3.5 text-[#B5121B]" />
              Match by your course:
            </span>
            <button
              type="button"
              onClick={() => {
                setCourseSlug("ALL");
                setPage(1);
              }}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                courseSlug === "ALL"
                  ? "bg-[#111111] text-white"
                  : "border border-[#E5E5E5] bg-white text-[#292929] hover:border-[#B5121B]"
              }`}
            >
              All Tracks
            </button>
            {courses.slice(0, 6).map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => {
                  setCourseSlug(c.slug);
                  setPage(1);
                }}
                className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  courseSlug === c.slug
                    ? "bg-[#B5121B] text-white"
                    : "border border-[#E5E5E5] bg-white text-[#292929] hover:border-[#B5121B]"
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. SEARCH, FILTERS & JOB LISTINGS
         ===================================================================== */}
      <section className="py-10 md:py-14 bg-[#FAFAFA] min-h-[60vh]">
        <div className="container-page space-y-6">
          {/* Top Search & Sort Bar */}
          <div className="flex flex-col gap-3 rounded-2xl border border-[#EAEAEA] bg-white p-4 shadow-xs md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#888888]" />
              <Input
                aria-label="Search jobs by title, company, skill, or location"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search role, company, skill (e.g., Java, Tally, Power BI, Coimbatore)..."
                className="pl-10"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                aria-label="Sort jobs"
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as "newest" | "verified" | "company");
                  setPage(1);
                }}
                className="h-10 rounded-lg border border-[#E5E5E5] bg-white px-3 text-xs font-semibold text-[#111111] focus:border-[#B5121B] focus:outline-none"
              >
                <option value="newest">Sort: Newest Posted</option>
                <option value="verified">Sort: Recently Verified</option>
                <option value="company">Sort: Company A–Z</option>
              </select>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-white px-3.5 text-xs font-semibold text-[#111111] lg:hidden cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Filters
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Sidebar Filters */}
            <aside
              className={`lg:col-span-3 ${
                mobileFiltersOpen ? "block" : "hidden lg:block"
              }`}
            >
              <div className="sticky top-24 space-y-5 rounded-2xl border border-[#EAEAEA] bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between border-b border-[#F0F0F0] pb-3">
                  <span className="text-sm font-bold text-[#111111]">
                    Filter Jobs
                  </span>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-xs font-semibold text-[#B5121B] hover:underline cursor-pointer"
                  >
                    Reset
                  </button>
                </div>

                {/* Source Platform */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#555555]">
                    Source Platform
                  </label>
                  <select
                    value={platform}
                    onChange={(e) => {
                      setPlatform(e.target.value);
                      setPage(1);
                    }}
                    className="h-9 w-full rounded-lg border border-[#E5E5E5] bg-white px-2.5 text-xs font-medium text-[#111111]"
                  >
                    {PLATFORMS.map((p) => (
                      <option key={p} value={p}>
                        {p === "ALL" ? "All Authorized Sources" : p}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Recommended Course */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#555555]">
                    Course Recommendation
                  </label>
                  <select
                    value={courseSlug}
                    onChange={(e) => {
                      setCourseSlug(e.target.value);
                      setPage(1);
                    }}
                    className="h-9 w-full rounded-lg border border-[#E5E5E5] bg-white px-2.5 text-xs font-medium text-[#111111]"
                  >
                    <option value="ALL">All Academy Courses</option>
                    {courses.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Employment Type */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#555555]">
                    Employment Type
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {EMPLOYMENT_TYPES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          setEmploymentType(t);
                          setPage(1);
                        }}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                          employmentType === t
                            ? "bg-[#111111] text-white"
                            : "bg-[#F5F5F5] text-[#292929] hover:bg-[#EAEAEA]"
                        }`}
                      >
                        {t === "ALL" ? "All" : t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Work Mode */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#555555]">
                    Work Mode
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {WORK_MODES.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          setWorkMode(m);
                          setPage(1);
                        }}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                          workMode === m
                            ? "bg-[#B5121B] text-white"
                            : "bg-[#F5F5F5] text-[#292929] hover:bg-[#EAEAEA]"
                        }`}
                      >
                        {m === "ALL" ? "All" : m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Compliance Notice */}
                <div className="rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-3 text-[11px] leading-relaxed text-[#666666]">
                  <strong className="text-[#111111]">Direct Apply Guarantee:</strong>{" "}
                  All &ldquo;Apply Now&rdquo; links redirect straight to the official job posting on the source platform or employer website.
                </div>
              </div>
            </aside>

            {/* Right Listings Grid */}
            <div className="lg:col-span-9 space-y-6">
              <div className="flex items-center justify-between text-xs text-[#666666]">
                <span>
                  Showing <strong>{data.items.length}</strong> of{" "}
                  <strong>{data.total}</strong> matching jobs
                </span>
                {loading && <span>Updating listings...</span>}
              </div>

              {data.items.length === 0 ? (
                <EmptyState
                  title="No matching job listings found"
                  description="Try clearing your search or selecting All Authorized Sources."
                  actionLabel="Reset Filters"
                  onReset={resetFilters}
                />
              ) : (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {data.items.map((job) => (
                    <article
                      key={job.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#EAEAEA] bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#B5121B]/40 hover:shadow-md"
                    >
                      <div className="space-y-3.5">
                        {/* Top Row: Company + Platform Badge */}
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5 min-w-0">
                            {job.companyLogo ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={job.companyLogo}
                                alt={job.companyName}
                                className="h-9 w-9 shrink-0 rounded-lg border border-[#EAEAEA] object-contain p-1 bg-white"
                              />
                            ) : (
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#111111] text-xs font-bold text-white">
                                {job.companyName.slice(0, 2).toUpperCase()}
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold text-[#555555]">
                                {job.companyName}
                              </p>
                              <p className="truncate text-[11px] text-[#888888]">
                                {job.workMode} · {job.employmentType}
                              </p>
                            </div>
                          </div>

                          <span
                            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${getPlatformBadgeColor(
                              job.sourcePlatform
                            )}`}
                          >
                            {job.sourcePlatform}
                          </span>
                        </div>

                        {/* Job Title */}
                        <div>
                          <h2 className="line-clamp-2 text-base font-bold leading-snug text-[#111111]">
                            {job.title}
                          </h2>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#666666]">
                            {job.description}
                          </p>
                        </div>

                        {/* Meta Details */}
                        <div className="space-y-1.5 text-xs text-[#444444]">
                          <div className="flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#888888]" />
                            <span className="truncate">{job.location}</span>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                            <span className="inline-flex items-center gap-1">
                              <Briefcase className="h-3.5 w-3.5 text-[#888888]" />
                              {job.experienceLevel}
                            </span>
                            {job.salaryDisplay && (
                              <span className="font-semibold text-[#111111]">
                                {job.salaryDisplay}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Skills */}
                        {job.skills.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {job.skills.slice(0, 4).map((skill) => (
                              <span
                                key={skill}
                                className="rounded bg-[#F5F5F5] px-2 py-0.5 text-[11px] font-medium text-[#292929]"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Recommended Course */}
                        {job.recommendedCourseSlugs.length > 0 && (
                          <Link
                            href={`/courses/${job.recommendedCourseSlugs[0]}`}
                            className="flex items-center gap-1.5 rounded-lg bg-[#B5121B]/[0.06] px-2.5 py-1.5 text-[11px] font-semibold text-[#B5121B] hover:bg-[#B5121B]/10"
                          >
                            <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">
                              Recommended:{" "}
                              {courseMap.get(job.recommendedCourseSlugs[0]) ??
                                job.recommendedCourseSlugs[0]}
                            </span>
                          </Link>
                        )}
                      </div>

                      {/* Footer: Attribution, Dates & Apply Now */}
                      <div className="mt-4 space-y-3 border-t border-[#F0F0F0] pt-3">
                        <div className="flex items-center justify-between text-[11px] text-[#777777]">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            Posted {formatDateShort(job.postedAt)}
                          </span>
                          <span className="inline-flex items-center gap-1 text-emerald-700">
                            <CheckCircle2 className="h-3 w-3" />
                            Verified {formatDateShort(job.lastVerifiedAt)}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <a
                            href={job.applyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#B5121B] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#8F0010]"
                          >
                            Apply Now
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                          <button
                            type="button"
                            onClick={() => setSelectedJob(job)}
                            className="rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-xs font-semibold text-[#111111] hover:border-[#111111] cursor-pointer"
                          >
                            Details
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {data.totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-4">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="rounded-lg border border-[#E5E5E5] bg-white px-3 py-1.5 text-xs font-semibold text-[#111111] disabled:opacity-40 cursor-pointer"
                  >
                    Prev
                  </button>
                  <span className="text-xs font-medium text-[#555555]">
                    Page {data.page} of {data.totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page >= data.totalPages}
                    onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
                    className="rounded-lg border border-[#E5E5E5] bg-white px-3 py-1.5 text-xs font-semibold text-[#111111] disabled:opacity-40 cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2B. CAREER PREPARATION CTA CARD
         ===================================================================== */}
      <section className="bg-white py-12">
        <div className="container-page">
          <div className="rounded-3xl bg-[#0F172A] px-6 py-10 text-white shadow-xl md:px-12">
            <div className="max-w-2xl space-y-3">
              <h2 className="heading-2 text-white">
                Need help preparing for these roles?
              </h2>
              <p className="text-sm text-white/75 leading-relaxed">
                Our Career &amp; Interview Readiness Desk offers resume critiques,
                LinkedIn profile reviews, and mock interview practice.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/book-demo"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#B5121B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8F0010]"
                >
                  <span>Book Free Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#F5F5F5]"
                >
                  Explore Courses
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. JOB DETAIL MODAL (Preserves External Apply Flow)
         ===================================================================== */}
      {selectedJob && (
        <div
          onClick={() => setSelectedJob(null)}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#EAEAEA] bg-white p-6 shadow-2xl md:p-8"
          >
            <button
              type="button"
              aria-label="Close job details"
              onClick={() => setSelectedJob(null)}
              className="absolute right-4 top-4 rounded-full bg-[#F5F5F5] p-2 text-[#111111] hover:bg-[#EAEAEA] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${getPlatformBadgeColor(
                    selectedJob.sourcePlatform
                  )}`}
                >
                  {selectedJob.sourcePlatform}
                </span>
                <span className="text-xs text-[#666666]">
                  {selectedJob.sourceAttribution}
                </span>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#111111]">
                  {selectedJob.title}
                </h2>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-[#444444]">
                  <Building2 className="h-4 w-4 text-[#B5121B]" />
                  {selectedJob.companyName} · {selectedJob.location}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-4 text-xs sm:grid-cols-4">
                <div>
                  <p className="text-[#888888]">Experience</p>
                  <p className="font-semibold text-[#111111]">
                    {selectedJob.experienceLevel}
                  </p>
                </div>
                <div>
                  <p className="text-[#888888]">Type</p>
                  <p className="font-semibold text-[#111111]">
                    {selectedJob.employmentType}
                  </p>
                </div>
                <div>
                  <p className="text-[#888888]">Work Mode</p>
                  <p className="font-semibold text-[#111111]">
                    {selectedJob.workMode}
                  </p>
                </div>
                <div>
                  <p className="text-[#888888]">Salary</p>
                  <p className="font-semibold text-[#111111]">
                    {selectedJob.salaryDisplay || "As per standards"}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#111111]">
                  Role Description
                </h3>
                <p className="text-sm leading-relaxed text-[#444444]">
                  {selectedJob.description}
                </p>
              </div>

              {selectedJob.skills.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-[#111111]">
                    Required Skills
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedJob.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-md bg-[#F5F5F5] px-2.5 py-1 text-xs font-medium text-[#292929]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F0F0F0] pt-4 text-xs text-[#666666]">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  Posted {formatDateShort(selectedJob.postedAt)} · Expires{" "}
                  {formatDateShort(selectedJob.expiresAt)}
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Last verified {formatDateShort(selectedJob.lastVerifiedAt)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={selectedJob.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#B5121B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#8F0010]"
                >
                  Apply Now on {selectedJob.sourcePlatform}
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  className="rounded-xl border border-[#E5E5E5] px-5 py-3 text-sm font-semibold text-[#111111] hover:bg-[#F5F5F5] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
