import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Badge } from "@/components/ui/Primitives";
import { buttonVariants } from "@/components/ui/Button";
import { StudentSuccessCard } from "@/components/cards/StudentSuccessCard";
import { TestimonialCarousel } from "@/components/cards/TestimonialCarousel";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { getSuccessStories, getTestimonials } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Student Success Stories & Testimonials | Srikara Academy",
  description:
    "Read verified learning journeys, career progressions, and student feedback from learners trained at Srikara Academy in Coimbatore.",
  path: "/student-success",
});

export const dynamic = "force-dynamic";

export default async function StudentSuccessPage() {
  const [stories, testimonials] = await Promise.all([
    getSuccessStories(true),
    getTestimonials(true),
  ]);

  return (
    <>
      <section className="bg-[#111111] text-white py-12 md:py-16">
        <div className="container-page">
          <Breadcrumb
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Student Success", path: "/student-success" },
            ]}
          />
          <div className="max-w-3xl space-y-4">
            <Badge variant="gold">Verified Learner Outcomes</Badge>
            <h1 className="heading-1 text-white">
              Student Success Stories
            </h1>
            <p className="text-base md:text-lg text-white/80 leading-relaxed">
              Real learning experiences and career progressions from Srikara
              Academy students across Software Development, Accounting &amp;
              Taxation, Data Analytics, and Digital Marketing.
            </p>
            <div className="pt-2">
              <Link
                href="/courses"
                className={buttonVariants({ variant: "primary", size: "md" })}
              >
                <span>Explore Programmes</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="gold-accent-line mb-3" />
            <h2 className="heading-2 text-[#111111]">
              Verified Career Transitions
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#666666]">
              From freshers and career switchers to individuals restarting after
              a break, explore how structured practical training helped learners
              move forward.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => (
              <StudentSuccessCard key={story.id} story={story} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#F5F5F5] border-t border-[#E5E5E5]">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="gold-accent-line mb-3" />
            <h2 className="heading-2 text-[#111111]">Student Testimonials</h2>
            <p className="mt-2 text-sm md:text-base text-[#666666]">
              Authentic feedback shared by Srikara Academy learners about our
              curriculum, trainers, and practical lab environment.
            </p>
          </div>

          <div className="mt-8">
            <TestimonialCarousel testimonials={testimonials} />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
