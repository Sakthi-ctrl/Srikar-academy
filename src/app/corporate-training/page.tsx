import Image from "next/image";
import {
  BarChart3,
  BrainCircuit,
  Building2,
  Calculator,
  CheckCircle2,
  Code2,
  Megaphone,
} from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Badge } from "@/components/ui/Primitives";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { getCourses } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Corporate Training & Workforce Upskilling | Srikara Academy",
  description:
    "Customised B2B employee training in Software Engineering, Data Analytics, AI Automation, Accounting & GST/Zoho Books, and Digital Skills by Srikara Academy.",
  path: "/corporate-training",
  image: "/images/corporate-training.jpg",
});

export const dynamic = "force-dynamic";

export default async function CorporateTrainingPage() {
  const courses = await getCourses({ publishedOnly: true });

  const tracks = [
    {
      icon: Code2,
      title: "Technology & Engineering Training",
      desc: "Java Spring Boot, Python full stack engineering, REST API standards, Git workflows, and clean code practices for engineering teams.",
    },
    {
      icon: BarChart3,
      title: "Data & Analytics Enablement",
      desc: "Advanced Excel automation, SQL querying, Power BI executive dashboards, and operational KPI reporting.",
    },
    {
      icon: BrainCircuit,
      title: "Applied AI & Automation",
      desc: "Practical LLM productivity, RAG internal knowledge workflows, and responsible AI adoption tailored to team roles.",
    },
    {
      icon: Calculator,
      title: "Accounting, Finance & GST Compliance",
      desc: "Tally Prime, Zoho Books cloud accounting, GST ITC reconciliation, payroll PF/ESI, and MIS reporting for finance departments.",
    },
    {
      icon: Megaphone,
      title: "Digital Marketing & Design Skills",
      desc: "Performance marketing analytics, SEO, brand messaging, and UI/UX design system workflows for growth teams.",
    },
  ];

  const deliverySteps = [
    "1. Training Needs & Skill-Gap Assessment",
    "2. Custom Syllabus & Company-Relevant Case Datasets",
    "3. Hands-On Instructor-Led Workshops (On-Site or Live Online)",
    "4. Post-Training Assessment & Adoption Support",
  ];

  return (
    <>
      <section className="bg-[#111111] text-white py-12 md:py-16">
        <div className="container-page">
          <Breadcrumb
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Corporate Training", path: "/corporate-training" },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <Badge variant="gold">
                <Building2 className="h-3.5 w-3.5" />
                Enterprise &amp; Workforce Development
              </Badge>
              <h1 className="heading-1 text-white">
                Customised Corporate Training for Modern Teams
              </h1>
              <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
                Upskill your engineering, analytics, finance, and marketing
                workforce with practical, domain-tailored training programmes
                delivered on-site or live online by Srikara Academy.
              </p>
              <a
                href="#corporate-enquiry"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-[#B90012] px-7 text-base font-semibold text-white hover:bg-[#8F0010] transition-colors"
              >
                Request Corporate Training Proposal
              </a>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 shadow-xl">
                <Image
                  src="/images/corporate-training.jpg"
                  alt="Corporate training workshop led by Srikara Academy"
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

      {/* Workforce Development Tracks */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="gold-accent-line mb-3" />
            <h2 className="heading-2 text-[#111111]">
              Workforce Upskilling Domains
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#666666]">
              Structured around measurable tool adoption rather than generic
              slide decks.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tracks.map((track) => {
              const Icon = track.icon;
              return (
                <div
                  key={track.title}
                  className="rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-xs"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B90012]/10 text-[#B90012]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#111111]">
                    {track.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#666666] leading-relaxed">
                    {track.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Methodology + Corporate Enquiry Form */}
      <section
        id="corporate-enquiry"
        className="py-16 md:py-20 bg-[#F5F5F5] border-t border-[#E5E5E5]"
      >
        <div className="container-page">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="gold-accent-line" />
              <h2 className="heading-2 text-[#111111]">
                Our Corporate Delivery Methodology
              </h2>
              <p className="text-sm md:text-base text-[#666666] leading-relaxed">
                We tailor schedules, datasets, and exercises to match your
                organisation&apos;s tools and team proficiency levels.
              </p>
              <ul className="space-y-3">
                {deliverySteps.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-2.5 rounded-xl border border-[#E5E5E5] bg-white p-4 text-sm font-semibold text-[#111111]"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#B90012]" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E5E5E5] bg-white p-6 md:p-8 shadow-sm">
                <h3 className="text-xl font-bold text-[#111111]">
                  Request a Corporate Training Proposal
                </h3>
                <p className="mt-1.5 text-sm text-[#666666]">
                  Share your team size, domain focus, and preferred delivery
                  format.
                </p>
                <div className="mt-6">
                  <EnquiryForm
                    type="CORPORATE_TRAINING"
                    courses={courses.map((c) => ({ slug: c.slug, title: c.title }))}
                    showOrganizationField
                    organizationLabel="Company / Organisation Name"
                    submitLabel="Request Corporate Proposal"
                    sourcePage="/corporate-training"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
