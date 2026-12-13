import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Accordion } from "@/components/ui/Accordion";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ACADEMY_INFO } from "@/lib/brand";
import { getCourses } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Us | Srikara Academy Coimbatore",
  description:
    "Reach Srikara Academy at 2nd Floor, MM Towers, 1083, 3rd Street, Cross Cut Road, Gandhipuram, Coimbatore, or call +91 98430 93936.",
  path: "/contact",
});

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const courses = await getCourses({ publishedOnly: true });

  const faqs = [
    {
      id: "faq-choose",
      title: "How do I choose the right course for my career?",
      content: (
        <p>
          Our academic counsellors review your educational background,
          interests, and target roles to help you select a programme aligned
          with practical market demand.
        </p>
      ),
    },
    {
      id: "faq-demo",
      title: "Can I attend a free demo session before enrolling?",
      content: (
        <p>
          Yes! We offer a free, no-obligation demo session so you can
          experience our teaching clarity, lab structure, and syllabus approach
          before deciding.
        </p>
      ),
    },
    {
      id: "faq-career",
      title: "Do you provide career and placement support after completion?",
      content: (
        <p>
          Yes, we provide structured career preparation including resume
          structuring, LinkedIn profile guidance, portfolio feedback, mock
          interviews, and placement assistance.
        </p>
      ),
    },
    {
      id: "faq-modes",
      title: "Are both classroom and online batches available?",
      content: (
        <p>
          Yes. Learners can attend in-person sessions at our Gandhipuram,
          Coimbatore campus or join interactive live online and hybrid cohorts.
        </p>
      ),
    },
  ];

  return (
    <div className="bg-white">
      {/* Light Soft-Blush Hero */}
      <section className="border-b border-[#EAEAEA] bg-gradient-to-br from-[#FFF8F8] via-white to-[#FDF1F1] py-10 md:py-14">
        <div className="container-page space-y-4">
          <Breadcrumb
            items={[
              { name: "Home", path: "/" },
              { name: "Contact Us", path: "/contact" },
            ]}
          />
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B5121B]">
              <span className="signature-slash" />
              <span>Admissions &amp; Support</span>
            </div>
            <h1 className="heading-1 text-[#111111]">
              Contact Srikara Academy
            </h1>
            <p className="text-sm md:text-base text-[#555555] leading-relaxed">
              Have questions about programmes, schedules, corporate upskilling,
              or campus visits? Reach our Coimbatore campus team directly.
            </p>
          </div>
        </div>
      </section>

      {/* Main Split: Campus Details + Send Us Your Enquiry */}
      <section className="py-14 md:py-16 bg-white">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Campus Details */}
            <div className="lg:col-span-5 space-y-4">
              <h2 className="heading-3 text-[#111111]">Campus Details</h2>

              <div className="rounded-2xl border border-[#EAEAEA] bg-white p-5 shadow-2xs flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#F2B400]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#B5121B]">
                    Campus Address
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#111111] leading-relaxed">
                    {ACADEMY_INFO.fullAddress}
                  </p>
                  <a
                    href={ACADEMY_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#B5121B] hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-[#EAEAEA] bg-white p-5 shadow-2xs flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#F2B400]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#B5121B]">
                    Phone &amp; Admissions Desk
                  </p>
                  <a
                    href={ACADEMY_INFO.phoneHref}
                    className="mt-1 block text-base font-bold text-[#111111] hover:text-[#B5121B]"
                  >
                    {ACADEMY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-[#EAEAEA] bg-white p-5 shadow-2xs flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#F2B400]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#B5121B]">
                    Email Address
                  </p>
                  <a
                    href={`mailto:${ACADEMY_INFO.email}`}
                    className="mt-1 block text-sm font-bold text-[#111111] hover:text-[#B5121B]"
                  >
                    {ACADEMY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-[#EAEAEA] bg-white p-5 shadow-2xs flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#F2B400]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#B5121B]">
                    Operational Hours
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#111111]">
                    {ACADEMY_INFO.hours}
                  </p>
                </div>
              </div>

              {/* Embedded Campus Map */}
              <div className="overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#FDF5F5]">
                <iframe
                  title="Srikara Academy Coimbatore Campus Map"
                  src="https://www.google.com/maps?q=MM+Towers,+Cross+Cut+Road,+Gandhipuram,+Coimbatore,+Tamil+Nadu+641012&output=embed"
                  className="h-52 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Right: Elevated Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#EAEAEA] bg-white p-6 md:p-8 shadow-lg">
                <h2 className="text-xl font-bold text-[#111111]">
                  Send Us Your Enquiry
                </h2>
                <p className="mt-1.5 text-sm text-[#666666]">
                  Fill in your details and our academic team will reach out with
                  course guidance, batch timings, and demo options.
                </p>
                <div className="mt-6">
                  <EnquiryForm
                    type="GENERAL_CONTACT"
                    courses={courses.map((c) => ({ slug: c.slug, title: c.title }))}
                    submitLabel="Submit Enquiry"
                    sourcePage="/contact"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="border-t border-[#EAEAEA] bg-[#FAFAFA] py-14 md:py-16">
        <div className="container-page max-w-4xl space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B5121B]">
              <span className="signature-slash" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="heading-2 text-[#111111]">
              Answers before you enquire
            </h2>
          </div>

          <Accordion items={faqs} />
        </div>
      </section>
    </div>
  );
}
