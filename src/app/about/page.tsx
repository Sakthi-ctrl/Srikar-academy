import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Eye,
  GraduationCap,
  Handshake,
  Laptop,
  Layers,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buttonVariants } from "@/components/ui/Button";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { TrustedPartnersSection } from "@/components/sections/TrustedPartnersSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Srikara Academy | Practical Training & Career Development",
  description:
    "Discover Srikara Academy in Coimbatore—our story, vision, mission, core values, practical training methodology, modern computer labs, and Zoho Books training partnership.",
  path: "/about",
  image: "/images/academy-campus.jpg",
});

export default function AboutPage() {
  const heroStats = [
    { value: "5", label: "Core Career Domains" },
    { value: "28+", label: "Industry-Aligned Courses" },
    { value: "2,500+", label: "Learners Trained & Mentored" },
    { value: "100%", label: "Practical Lab Focus" },
  ];

  const coreValues = [
    {
      icon: Users,
      title: "Learner Centric",
      desc: "Every curriculum decision and mentoring session is shaped around student clarity and progress.",
    },
    {
      icon: Award,
      title: "Quality Training",
      desc: "Consistent standards across instruction, practice tasks, and project reviews.",
    },
    {
      icon: Laptop,
      title: "Practical Approach",
      desc: "Hands-on lab work, real-world workflows, and guided project development over passive theory.",
    },
    {
      icon: ShieldCheck,
      title: "Integrity",
      desc: "Transparent guidance, honest career expectations, and ethical educational practices.",
    },
    {
      icon: TrendingUp,
      title: "Continuous Growth",
      desc: "Regularly evolving syllabi aligned with modern tools in engineering, AI, finance, and design.",
    },
  ];

  const methodology = [
    { step: "01", title: "Discover", icon: Compass, desc: "Identify goals and choose the right programme." },
    { step: "02", title: "Learn", icon: BookOpen, desc: "Build strong foundations with structured instruction." },
    { step: "03", title: "Practise", icon: Laptop, desc: "Apply concepts daily through guided hands-on tasks." },
    { step: "04", title: "Build", icon: Layers, desc: "Create real-world projects and a verifiable portfolio." },
    { step: "05", title: "Prepare", icon: GraduationCap, desc: "Develop resumes, LinkedIn profiles, and interview readiness." },
    { step: "06", title: "Progress", icon: TrendingUp, desc: "Move forward into career roles with ongoing support." },
  ];

  const facultyTracks = [
    {
      domain: "Technology & Software Faculty",
      tags: ["Java", "Spring Boot", "Python", "Full Stack", "DSA"],
      summary:
        "Mentors guiding clean coding practices, API design, database architecture, and debugging.",
    },
    {
      domain: "Data & Analytics Faculty",
      tags: ["SQL", "Advanced Excel", "Power BI", "Python Pipelines"],
      summary:
        "Trainers focused on turning business datasets into clear dashboards and structured analytical reports.",
    },
    {
      domain: "Artificial Intelligence Faculty",
      tags: ["Machine Learning", "Generative AI", "Automation"],
      summary:
        "Practitioners teaching modern ML workflows, RAG concepts, and practical AI tooling.",
    },
    {
      domain: "Accounting, Finance & Tax Faculty",
      tags: ["TallyPrime", "GST Filing", "Zoho Books", "Payroll"],
      summary:
        "Domain specialists simplifying double-entry accounting, GST compliance, and cloud accounting.",
    },
    {
      domain: "Digital Marketing & Design Faculty",
      tags: ["AI Marketing", "SEO", "Performance Ads", "UX/UI"],
      summary:
        "Specialists mentoring campaign strategy, buyer psychology, Figma prototyping, and portfolio builds.",
    },
  ];

  const facilities = [
    {
      title: "Modern Computer Labs",
      image: "/images/facility-lab.jpg",
      desc: "Dedicated workstations configured for software development, data analysis, Tally Prime, Zoho Books, and UX/UI tools.",
    },
    {
      title: "Smart Classrooms",
      image: "/images/facility-classroom.jpg",
      desc: "Interactive visual display classrooms designed for live code walkthroughs, accounting simulations, and discussions.",
    },
    {
      title: "Collaborative Study & Mentoring Spaces",
      image: "/images/academy-campus.jpg",
      desc: "Bright, structured spaces for peer collaboration, project reviews, and one-on-one doubt clearing.",
    },
    {
      title: "Career & Interview Readiness Desk",
      image: "/images/career-mentoring.jpg",
      desc: "Focused space for resume critiques, LinkedIn profile reviews, and mock interview practice.",
    },
  ];

  return (
    <div className="bg-white">
      {/* =====================================================================
          1. LIGHT SOFT-BLUSH SPLIT HERO + FLOATING 4-COLUMN STAT BAR
         ===================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF8F8] via-white to-[#FDF1F1] pb-12 pt-8 md:pb-16 md:pt-10">
        <div className="container-page space-y-10">
          <Breadcrumb
            items={[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B5121B]">
                <span className="signature-slash" />
                <span>About Srikara Academy</span>
              </div>

              <h1 className="heading-1 text-[#111111]">
                Learn with Purpose.{" "}
                <span className="text-[#B5121B]">Grow with Confidence.</span>
              </h1>

              <p className="text-sm md:text-base leading-relaxed text-[#555555]">
                Srikara Training And Placement Academy in Coimbatore bridges the
                gap between academic theory and modern workplace expectations
                through practical training, guided projects, and structured
                career preparation.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/courses"
                  className={buttonVariants({ variant: "primary", size: "md" })}
                >
                  <span>Explore Our Courses</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/book-demo"
                  className={buttonVariants({ variant: "secondary", size: "md" })}
                >
                  Book Free Demo
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2 sm:max-w-md">
                {[
                  "Practical Lab Training",
                  "1-on-1 Mentorship",
                  "Coimbatore & Online",
                  "Placement Support",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-lg border border-[#EAEAEA] bg-white px-3 py-2 text-xs font-medium text-[#292929]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#B5121B]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual + Floating Badge */}
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#EAEAEA] bg-[#141418] shadow-lg">
                <Image
                  src="/images/hero-students.jpg"
                  alt="Students learning at Srikara Academy Coimbatore"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-4 sm:left-6 rounded-2xl border border-[#EAEAEA] bg-white px-4 py-3 shadow-lg">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#B5121B]">
                  Gandhipuram, Coimbatore
                </p>
                <p className="text-xs font-semibold text-[#111111]">
                  Practical Corporate Education &amp; Placement Desk
                </p>
              </div>
            </div>
          </div>

          {/* 4-Column Stat Strip */}
          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-[#EAEAEA] bg-white p-6 shadow-sm md:grid-cols-4">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="border-l-2 border-[#B5121B]/25 pl-4 first:border-l-0 first:pl-0 md:first:border-l-2 md:first:pl-4"
              >
                <p className="text-2xl md:text-3xl font-extrabold text-[#B5121B]">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#555555]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. ACADEMY STORY + VISION & MISSION CARDS
         ===================================================================== */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-page space-y-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B5121B]">
                <span className="signature-slash" />
                <span>Our Academy Story</span>
              </div>
              <h2 className="heading-2 text-[#111111]">
                Founded in Coimbatore to make practical training accessible
              </h2>
              <p className="text-sm md:text-base text-[#292929] leading-relaxed">
                Srikara Academy was founded in Coimbatore with a clear goal: to
                make practical, career-focused training accessible to students,
                graduates, and professionals seeking real skill competence.
              </p>
              <p className="text-sm md:text-base text-[#666666] leading-relaxed">
                Rather than focusing solely on theoretical lectures, every
                programme emphasizes hands-on application—whether building full
                stack applications, querying business data, preparing GST and
                Tally Prime accounts, managing cloud ledgers in Zoho Books, or
                executing digital campaigns and UX prototypes.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "Full Stack Web",
                  "Data Analytics",
                  "TallyPrime & GST",
                  "Zoho Books",
                  "AI & GenAI",
                  "UX/UI Design",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-[#FDF2F2] px-2.5 py-1 text-xs font-semibold text-[#B5121B]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/courses"
                  className={buttonVariants({ variant: "primary", size: "md" })}
                >
                  <span>Explore Our Courses</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#EAEAEA] shadow-lg">
                <Image
                  src="/images/academy-campus.jpg"
                  alt="Srikara Academy Campus Interior in Coimbatore"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Vision (Dark Card) & Mission (Soft Rose Card) */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-[#111827] p-7 text-white shadow-md">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2B400] text-[#111111]">
                <Eye className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">Our Vision</h3>
              <p className="mt-3 text-sm md:text-base text-white/80 leading-relaxed">
                To be a trusted hub for practical professional education and
                career development—empowering learners across technology,
                analytics, AI, finance, and digital design to step into modern
                workplaces with confidence.
              </p>
            </div>

            <div className="rounded-2xl border border-[#F5D0D0] bg-[#FDF2F2] p-7 text-[#111111]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B5121B] text-white">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-[#111111]">
                Our Mission
              </h3>
              <p className="mt-3 text-sm md:text-base text-[#292929] leading-relaxed">
                To deliver structured, industry-relevant training anchored in
                daily hands-on practice, real-world projects, and dedicated
                career preparation support tailored to every learner&apos;s growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. CORE VALUES (5-Column Cards on Soft Blush Surface)
         ===================================================================== */}
      <section className="border-y border-[#EAEAEA] bg-[#FDF7F7] py-16">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B5121B]">
              <span className="signature-slash" />
              <span>Our Core Values</span>
            </div>
            <h2 className="heading-2 mt-2 text-[#111111]">
              The principles behind every classroom session
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#666666]">
              The educational standards that guide our instruction, project
              reviews, and career conversations.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {coreValues.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl border border-[#EAEAEA] bg-white p-5 shadow-xs transition-shadow hover:shadow-md"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF2F2] text-[#B5121B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#111111]">
                    {val.title}
                  </h3>
                  <p className="mt-1.5 text-xs md:text-sm text-[#666666] leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. SIX-STAGE TRAINING METHODOLOGY
         ===================================================================== */}
      <section className="py-16 bg-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B5121B]">
              <span className="signature-slash" />
              <span>Training Methodology</span>
            </div>
            <h2 className="heading-2 mt-2 text-[#111111]">
              A six-stage pathway from first class to first role
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#666666]">
              Built for deep comprehension, daily hands-on execution, and
              verifiable interview readiness.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {methodology.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.step}
                  className="relative overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-5 pt-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-[#B5121B]"
                  />
                  <div className="flex items-center justify-between">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FDF2F2] text-[#B5121B]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-extrabold text-[#999999]">
                      {m.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#111111]">
                    {m.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#666666] leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. FIVE FACULTY TRACKS + CRIMSON CTA CARD (3x2 Dark Grid)
         ===================================================================== */}
      <section className="py-16 bg-[#0F172A] text-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F2B400]">
              <span className="signature-slash" />
              <span>Domain Faculty &amp; Mentorship</span>
            </div>
            <h2 className="heading-2 mt-2 text-white">
              Five faculty tracks, one-on-one doubt resolution
            </h2>
            <p className="mt-2 text-sm md:text-base text-white/75">
              Our instructional teams combine industry practice with patient,
              personalized mentoring across five core domains.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {facultyTracks.map((track) => (
              <div
                key={track.domain}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.05] p-6"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2B400] text-[#111111]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">
                    {track.domain}
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {track.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-white/10 px-2 py-0.5 text-[11px] font-medium text-[#F2B400]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-white/75 leading-relaxed">
                    {track.summary}
                  </p>
                </div>
              </div>
            ))}

            {/* 6th Highlight Crimson CTA Card */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#B5121B] p-6 text-white shadow-lg">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#F2B400]">
                  Academic Counselling
                </p>
                <h3 className="text-xl font-bold text-white">
                  Not sure which track fits your background?
                </h3>
                <p className="text-sm text-white/85 leading-relaxed">
                  Meet our faculty advisors in Coimbatore or online for a free
                  15-minute skill roadmap and live demo class.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/book-demo"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#111111] shadow transition-colors hover:bg-[#F5F5F5]"
                >
                  <span>Book Free Demo</span>
                  <ArrowRight className="h-4 w-4 text-[#B5121B]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. CAMPUS FACILITIES & OFFICIAL ZOHO PARTNER CARD
         ===================================================================== */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B5121B]">
              <span className="signature-slash" />
              <span>Campus Facilities</span>
            </div>
            <h2 className="heading-2 mt-2 text-[#111111]">
              Focused, technology-enabled spaces in Gandhipuram
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#666666]">
              Located centrally at Cross Cut Road, Gandhipuram in Coimbatore,
              our campus provides dedicated labs and mentoring spaces.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {facilities.map((fac) => (
              <article
                key={fac.title}
                className="overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white shadow-xs"
              >
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={fac.image}
                    alt={fac.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#111111]">
                    {fac.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#666666] leading-relaxed">
                    {fac.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Official Zoho Partner Banner Card */}
          <div className="mt-12 rounded-2xl border border-[#F2D5D5] bg-[#FDF5F5] p-6 md:p-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F2B400] text-[#111111]">
                <Handshake className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#B5121B]">
                  Verified Official Training Tie-Up
                </p>
                <h3 className="text-lg md:text-xl font-bold text-[#111111]">
                  Official Zoho Partner for Zoho Books Training
                </h3>
                <p className="text-sm text-[#444444] leading-relaxed">
                  Srikara Academy is officially tied up with Zoho for Zoho Books
                  Training, equipping learners with real cloud accounting
                  workflows alongside our college workshops and corporate
                  upskilling programs.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/courses/zoho-books"
                className={buttonVariants({ variant: "primary", size: "md" })}
              >
                Explore Zoho Books
              </Link>
              <Link
                href="/college-partnerships"
                className={buttonVariants({ variant: "secondary", size: "md" })}
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TrustedPartnersSection surface="grey" />

      <CtaBanner />
    </div>
  );
}
