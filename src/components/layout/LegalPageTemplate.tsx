import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ACADEMY_INFO } from "@/lib/brand";

export interface LegalSection {
  heading: string;
  body: string[];
}

export function LegalPageTemplate({
  title,
  path,
  lastUpdated,
  intro,
  sections,
}: {
  title: string;
  path: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <section className="bg-[#F5F5F5] border-b border-[#E5E5E5] py-10 md:py-14">
        <div className="container-page max-w-4xl">
          <Breadcrumb
            items={[
              { name: "Home", path: "/" },
              { name: title, path },
            ]}
          />
          <h1 className="heading-2 text-[#111111]">{title}</h1>
          <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#B90012]">
            Last Updated: {lastUpdated}
          </p>
          <p className="mt-4 text-sm md:text-base text-[#292929] leading-relaxed">
            {intro}
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="container-page max-w-4xl space-y-8">
          {sections.map((sec) => (
            <div key={sec.heading} className="space-y-2.5">
              <h2 className="text-lg md:text-xl font-bold text-[#111111]">
                {sec.heading}
              </h2>
              {sec.body.map((para, idx) => (
                <p
                  key={idx}
                  className="text-sm md:text-base text-[#292929] leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>
          ))}

          <div className="rounded-2xl border border-[#E5E5E5] bg-[#F5F5F5] p-6 text-sm text-[#292929]">
            <p className="font-bold text-[#111111]">Contact Information</p>
            <p className="mt-1">
              {ACADEMY_INFO.legalName}, {ACADEMY_INFO.fullAddress}
            </p>
            <p className="mt-1">
              Email: {ACADEMY_INFO.email} (Support: {ACADEMY_INFO.supportEmail}) | Phone:{" "}
              {ACADEMY_INFO.phoneDisplay}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
