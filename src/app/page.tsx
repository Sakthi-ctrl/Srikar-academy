import { BatchScheduleSection } from "@/components/sections/BatchScheduleSection";
import { BlogFaqSection } from "@/components/sections/BlogFaqSection";
import { CareerQuizSection } from "@/components/sections/CareerQuizSection";
import { CourseCategoriesShowcase } from "@/components/sections/CourseCategoriesShowcase";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { HeroSection } from "@/components/sections/HeroSection";
import { InstructorsSection } from "@/components/sections/InstructorsSection";
import { LearningMethodologySection } from "@/components/sections/LearningMethodologySection";
import { PlacementWallSection } from "@/components/sections/PlacementWallSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ZohoSpotlightSection } from "@/components/sections/ZohoSpotlightSection";
import {
  getCourses,
  getSiteContentMap,
  getSuccessStories,
  getTestimonials,
} from "@/lib/db";
import { buildCourseJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Srikara Academy | Training And Placement Academy in Coimbatore",
  description:
    "Build practical skills across Technology, Data Science, AI & ML, Accounting, Zoho Books, Tally GST, Digital Marketing, and Creative Design at Srikara Academy, Coimbatore.",
  path: "/",
});

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [courses, stories, testimonials, siteContent] =
    await Promise.all([
      getCourses({ publishedOnly: true }),
      getSuccessStories(true),
      getTestimonials(true),
      getSiteContentMap(),
    ]);

  const featuredCourses = courses.filter((c) => c.featured);
  const courseCatalogJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: featuredCourses.slice(0, 6).map((course, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: buildCourseJsonLd(course),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(courseCatalogJsonLd),
        }}
      />

      {/* 1. Hero Section */}
      <HeroSection
        subheadline={siteContent.hero_subheadline}
        stories={stories}
      />

      {/* 2. Course Categories (Interactive 3D Tilt + Filter Bar + Enrol/Syllabus) */}
      <CourseCategoriesShowcase featuredCourses={featuredCourses} />

      {/* 3. Why Srikara (Bento Grid + Micro-Animations) */}
      <WhyChooseSection />

      {/* 4. Learning Journey (Scroll-Driven Timeline) */}
      <LearningMethodologySection />

      {/* 5. Official Zoho Books Partnership Spotlight */}
      <ZohoSpotlightSection />

      {/* 6. Placement Wall (Logo Marquee + Success Carousel + Video Testimonials) */}
      <PlacementWallSection stories={stories} testimonials={testimonials} />

      {/* 7. Instructors (Flip/Expand Mentor Cards) */}
      <InstructorsSection />

      {/* 8. Career-Path 3-Question Quiz */}
      <CareerQuizSection />

      {/* 9. Batch Schedule & 0% EMI Estimator */}
      <BatchScheduleSection />

      {/* 10. FAQ Accordion */}
      <BlogFaqSection />

      {/* 11. Final Conversion CTA Banner */}
      <CtaBanner />
    </>
  );
}
