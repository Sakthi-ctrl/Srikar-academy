import Image from "next/image";
import {
  Briefcase,
  CheckCircle2,
  Code2,
  FolderGit2,
  GraduationCap,
  Handshake,
  Presentation,
} from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Badge } from "@/components/ui/Primitives";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { TrustedPartnersSection } from "@/components/sections/TrustedPartnersSection";
import { getCourses } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "College Partnerships & Campus Workshops | Srikara Academy",
  description:
    "Collaborate with Srikara Academy for technical workshops, student skill development programmes, industry-readiness sessions, and project-based learning on campus.",
  path: "/college-partnerships",
  image: "/images/college-partnership.jpg",
});

export const dynamic = "force-dynamic";

export default async function CollegePartnershipsPage() {
  const courses = await getCourses({ publishedOnly: true });

  const initiatives = [
    {
      icon: Code2,
      title: "Technical Workshops & Bootcamps",
      desc: "Intensive hands-on workshops in Java, Python, Data Analytics, AI, Tally Prime, Zoho Books, and UX/UI.",
    },
    {
      icon: GraduationCap,
      title: "Student Skill Development Programmes",
      desc: "Semester-aligned add-on modules bridging university syllabi and practical workplace tools.",
    },
    {
      icon: Presentation,
      title: "Industry-Readiness Sessions",
      desc: "Seminars led by practitioners introducing real industry workflows, career pathways, and tool ecosystems.",
    },
    {
      icon: FolderGit2,
      title: "Project-Based Learning",
      desc: "Guided mini-projects and capstone mentoring so final-year students graduate with tangible portfolios.",
    },
    {
      icon: Briefcase,
      title: "Career Development Workshops",
      desc: "Structured campus clinics on ATS resumes, LinkedIn branding, group discussions, and mock interviews.",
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
              { name: "College Partnerships", path: "/college-partnerships" },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <Badge variant="gold">
                <Handshake className="h-3.5 w-3.5" />
                Institutional Collaborations
              </Badge>
              <h1 className="heading-1 text-white">
                Partner With Srikara Academy for Campus Skill Readiness
              </h1>
              <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
                We collaborate with engineering, arts &amp; science, and
                commerce colleges to deliver practical workshops, skill
                development tracks, and career-readiness programmes for
                students.
              </p>
              <a
                href="#institutional-enquiry"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-[#B90012] px-7 text-base font-semibold text-white hover:bg-[#8F0010] transition-colors"
              >
                Partner With Us
              </a>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 shadow-xl">
                <Image
                  src="/images/college-partnership.jpg"
                  alt="College students participating in an industry workshop"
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

      <section className="py-16 md:py-20 bg-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="gold-accent-line mb-3" />
            <h2 className="heading-2 text-[#111111]">
              Academic &amp; Campus Collaboration Programmes
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#666666]">
              Flexible formats designed for Engineering, Management, Commerce,
              and Arts &amp; Science departments.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {initiatives.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-xs"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B90012]/10 text-[#B90012]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#666666] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <TrustedPartnersSection surface="grey" />

      <section
        id="institutional-enquiry"
        className="py-16 md:py-20 bg-[#F5F5F5] border-t border-[#E5E5E5]"
      >
        <div className="container-page">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <div className="gold-accent-line" />
              <h2 className="heading-2 text-[#111111]">
                Institutional Partnership Enquiry
              </h2>
              <p className="text-sm md:text-base text-[#666666] leading-relaxed">
                Placement cells, Heads of Department, and academic coordinators
                can connect with our institutional team to schedule campus
                workshops or semester skill programmes.
              </p>
              <ul className="space-y-3 text-sm text-[#292929]">
                {[
                  "One-day & multi-day practical campus bootcamps",
                  "MoU-backed skill development & add-on certifications",
                  "Dedicated Zoho Books, Tally, Python & AI lab workshops",
                  "Pre-placement resume & mock interview drives",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#B90012] mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E5E5E5] bg-white p-6 md:p-8 shadow-sm">
                <h3 className="text-xl font-bold text-[#111111]">
                  Submit Institutional Enquiry
                </h3>
                <p className="mt-1.5 text-sm text-[#666666]">
                  Tell us about your college department and proposed workshop
                  schedule.
                </p>
                <div className="mt-6">
                  <EnquiryForm
                    type="COLLEGE_PARTNERSHIP"
                    courses={courses.map((c) => ({ slug: c.slug, title: c.title }))}
                    showOrganizationField
                    organizationLabel="College / University Name"
                    submitLabel="Submit Institutional Enquiry"
                    sourcePage="/college-partnerships"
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
