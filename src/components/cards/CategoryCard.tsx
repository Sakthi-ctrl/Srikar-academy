import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code2, BarChart3, BrainCircuit, Calculator, Palette } from "lucide-react";
import type { CourseCategory } from "@/lib/types";

function renderCategoryIcon(slug: string) {
  if (slug.includes("technology")) return <Code2 className="h-5 w-5" />;
  if (slug.includes("data")) return <BarChart3 className="h-5 w-5" />;
  if (slug.includes("artificial")) return <BrainCircuit className="h-5 w-5" />;
  if (slug.includes("accounting")) return <Calculator className="h-5 w-5" />;
  return <Palette className="h-5 w-5" />;
}

export function CategoryCard({
  category,
  courseCount,
}: {
  category: CourseCategory;
  courseCount?: number;
}) {
  return (
    <Link
      href={`/courses/${category.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-[0_2px_12px_-2px_rgba(17,17,17,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-[#B90012]/40 hover:shadow-[0_14px_28px_-8px_rgba(17,17,17,0.12)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F5F5]">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 20vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/45 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#B90012] text-white shadow-md">
          {renderCategoryIcon(category.slug)}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="text-base font-bold text-[#111111] leading-snug group-hover:text-[#B90012] transition-colors">
            {category.name}
          </h3>
          <p className="mt-2 text-xs md:text-sm text-[#666666] leading-relaxed line-clamp-3">
            {category.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#E5E5E5]/70">
          <span className="text-xs font-semibold text-[#292929]">
            {typeof courseCount === "number"
              ? `${courseCount} ${courseCount === 1 ? "Programme" : "Programmes"}`
              : "Explore Track"}
          </span>
          <ArrowRight className="h-4 w-4 text-[#B90012] transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
