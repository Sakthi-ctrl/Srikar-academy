import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  FileText,
  FolderGit2,
  Globe,
  MessageSquareCheck,
  UserCheck,
} from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Badge } from "@/components/ui/Primitives";
import { buttonVariants } from "@/components/ui/Button";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Career Support & Placement Assistance | Srikara Academy",
  description:
    "Explore Srikara Academy's structured career preparation: ATS resume guidance, LinkedIn optimization, portfolio development, mock interviews, and placement assistance.",
  path: "/career-support",
  image: "/images/career-mentoring.jpg",
});

export default function CareerSupportPage() {
  const services = [
    {
      icon: FileText,
      title: "Resume Guidance",
      desc: "Structure clear, ATS-friendly resumes highlighting real projects, practical tools, and domain competencies instead of generic filler.",
    },
    {
      icon: Globe,
      title: "LinkedIn Profile Guidance",
      desc: "Optimize your headline, about summary, skills matrix, and featured project links so recruiters understand your strengths quickly.",
    },
    {
      icon: FolderGit2,
      title: "Portfolio Development",
      desc: "Document GitHub code repositories, Power BI dashboards, accounting case files, or marketing/UX case studies for hiring managers.",
    },
    {
      icon: MessageSquareCheck,
      title: "Interview Preparation",
      desc: "Practice domain-specific technical, accounting, and behavioral interview questions with structured answer frameworks.",
    },
    {
      icon: UserCheck,
      title: "Mock Interviews",
      desc: "One-on-one simulated HR and technical interviews with actionable feedback on clarity, confidence, and conceptual depth.",
    },
    {
      icon: Briefcase,
      title: "Placement Assistance",
      desc: "Consistent guidance on job search strategies, employer referrals where openings match readiness, and interview scheduling support.",
    },
  ];

  const processSteps = [
    {
      step: "01",
      title: "Skill & Project Completion",
      desc: "Complete core syllabus modules, practical assignments, and your capstone project review.",
    },
    {
      step: "02",
      title: "Resume, GitHub & Portfolio Audit",
      desc: "Refine your resume, LinkedIn profile, and project documentation with career mentors.",
    },
    {
      step: "03",
      title: "Technical & HR Mock Rounds",
      desc: "Participate in realistic mock interviews to identify and strengthen communication or technical gaps.",
    },
    {
      step: "04",
      title: "Interview Readiness & Opportunities",
      desc: "Apply confidently to suitable roles with ongoing placement team guidance and interview follow-ups.",
    },
  ];

  return (
    <>
      <section className="bg-[#111111] text-white py-12 md:py-16">
        <div className="container-page">
          <Breadcrumb
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Career Support", path: "/career-support" },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <Badge variant="gold">Career Development Support</Badge>
              <h1 className="heading-1 text-white">
                Structured Preparation for Real Career Transitions
              </h1>
              <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
                Skill building is only half the journey. Srikara Academy pairs
                practical training with structured resume crafting, LinkedIn
                positioning, portfolio review, mock interviews, and dedicated
                placement assistance.
              </p>
              <div className="flex flex-wrap gap-3.5 pt-1">
                <Link
                  href="/book-demo"
                  className={buttonVariants({ variant: "primary", size: "lg" })}
                >
                  <span>Book a Free Career Counselling Session</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/student-success"
                  className={buttonVariants({
                    variant: "outlineLight",
                    size: "lg",
                  })}
                >
                  <span>View Student Outcomes</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 shadow-xl">
                <Image
                  src="/images/career-mentoring.jpg"
                  alt="One-on-one career mentoring and resume review at Srikara Academy"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Six Support Pillars */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="gold-accent-line mb-3" />
            <h2 className="heading-2 text-[#111111]">
              What Our Career Support Includes
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#666666]">
              Focused, practical support designed to help graduates and career
              switchers present their skills clearly to employers.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.title}
                  className="rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-xs"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B90012]/10 text-[#B90012]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#111111]">
                    {srv.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#666666] leading-relaxed">
                    {srv.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Career Preparation Process */}
      <section className="py-16 bg-[#F5F5F5] border-y border-[#E5E5E5]">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="gold-accent-line mb-3" />
            <h2 className="heading-2 text-[#111111]">
              Career Preparation Process
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#666666]">
              A transparent, milestone-based roadmap from training completion to
              interviews.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((p) => (
              <div
                key={p.step}
                className="rounded-2xl border border-[#E5E5E5] bg-white p-6"
              >
                <span className="text-xs font-extrabold tracking-widest text-[#B90012]">
                  STAGE {p.step}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#111111]">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-[#666666] leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-[#E5E5E5] bg-white p-6 text-xs md:text-sm text-[#666666] flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#B90012] mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-[#111111]">Commitment to Honest Guidance:</strong>{" "}
              Career outcomes depend on individual attendance, practical project
              completion, and interview performance. Srikara Academy provides
              structured placement assistance, interview preparation, and
              referral guidance without making unrealistic employment promises.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
