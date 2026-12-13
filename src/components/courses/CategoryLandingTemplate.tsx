import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CheckCircle2 } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Badge } from "@/components/ui/Primitives";
import { buttonVariants } from "@/components/ui/Button";
import { CourseCard } from "@/components/cards/CourseCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import type { Course, CourseCategory } from "@/lib/types";

export function CategoryLandingTemplate({
  category,
  courses,
  otherCategories,
}: {
  category: CourseCategory;
  courses: Course[];
  otherCategories: CourseCategory[];
}) {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#111111] text-white py-12 md:py-16">
        <div className="container-page">
          <Breadcrumb
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Courses", path: "/courses" },
              { name: category.name, path: `/courses/${category.slug}` },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <Badge variant="gold">Course Category</Badge>
              <h1 className="heading-1 text-white">{category.name}</h1>
              <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
                {category.heroSummary}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/book-demo"
                  className={buttonVariants({ variant: "primary", size: "lg" })}
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>Book a Free Demo</span>
                </Link>
                <Link
                  href="/courses"
                  className={buttonVariants({
                    variant: "outlineLight",
                    size: "lg",
                  })}
                >
                  <span>All Course Categories</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 shadow-xl">
                <Image
                  src={category.image}
                  alt={category.name}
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

      {/* Highlights strip */}
      <section className="border-b border-[#E5E5E5] bg-[#F5F5F5] py-5">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 text-xs md:text-sm font-medium text-[#292929]">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#B90012]" />
            Practical Hands-On Training
          </span>
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#B90012]" />
            Real-World Projects &amp; Case Studies
          </span>
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#B90012]" />
            Classroom (Coimbatore), Online &amp; Hybrid
          </span>
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#B90012]" />
            Resume &amp; Interview Readiness Support
          </span>
        </div>
      </section>

      {/* Courses in this Category */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="gold-accent-line mb-3" />
            <h2 className="heading-2 text-[#111111]">
              Programmes in {category.shortName}
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#666666]">
              Explore detailed curriculum modules, project work, and eligibility
              for each programme below.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                categoryName={category.name}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Explore Other Categories */}
      <section className="py-14 bg-[#F5F5F5] border-t border-[#E5E5E5]">
        <div className="container-page">
          <h2 className="text-lg font-bold text-[#111111]">
            Explore Other Learning Tracks
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/courses/${cat.slug}`}
                className="flex items-center justify-between rounded-xl border border-[#E5E5E5] bg-white px-4 py-3.5 text-sm font-semibold text-[#111111] hover:border-[#B90012] hover:text-[#B90012] transition-colors"
              >
                <span>{cat.name}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
