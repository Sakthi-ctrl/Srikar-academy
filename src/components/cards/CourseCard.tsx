import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/Primitives";
import type { Course } from "@/lib/types";

export function CourseCard({
  course,
  categoryName,
}: {
  course: Course;
  categoryName?: string;
}) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-[0_2px_12px_-2px_rgba(17,17,17,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-[#B90012]/35 hover:shadow-[0_14px_28px_-8px_rgba(17,17,17,0.12)]">
      <Link
        href={`/courses/${course.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F5F5]"
      >
        <Image
          src={course.image}
          alt={course.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {course.featured && (
          <span className="absolute top-3 left-3 rounded-full bg-[#111111]/90 px-3 py-1 text-[11px] font-semibold text-[#F2B400] backdrop-blur-sm">
            Featured Programme
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          {categoryName && (
            <Badge variant="crimson" className="mb-3">
              {categoryName}
            </Badge>
          )}
          <Link href={`/courses/${course.slug}`}>
            <h3 className="text-lg font-bold text-[#111111] leading-snug group-hover:text-[#B90012] transition-colors">
              {course.title}
            </h3>
          </Link>
          <p className="mt-2 text-sm text-[#666666] leading-relaxed line-clamp-2">
            {course.shortDescription}
          </p>
        </div>

        <div className="mt-5 space-y-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E5E5E5]/70 pt-3.5 text-xs text-[#292929]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <GraduationCap className="h-3.5 w-3.5 text-[#B90012]" />
              {course.level}
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Clock className="h-3.5 w-3.5 text-[#F2B400]" />
              {course.duration}
            </span>
          </div>

          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex w-full items-center justify-between rounded-lg border border-[#E5E5E5] bg-[#F5F5F5]/70 px-4 py-2.5 text-sm font-semibold text-[#111111] transition-colors group-hover:border-[#B90012] group-hover:bg-[#B90012] group-hover:text-white"
          >
            <span>Explore Course</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
