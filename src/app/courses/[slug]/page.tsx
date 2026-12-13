import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCategories,
  getCategoryBySlug,
  getCourseBySlug,
  getCourses,
} from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";
import { CategoryLandingTemplate } from "@/components/courses/CategoryLandingTemplate";
import { CourseDetailTemplate } from "@/components/courses/CourseDetailTemplate";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const category = await getCategoryBySlug(slug);
  if (category) {
    return buildPageMetadata({
      title: `${category.name} Courses`,
      description: category.heroSummary,
      path: `/courses/${category.slug}`,
      image: category.image,
    });
  }

  const course = await getCourseBySlug(slug);
  if (course) {
    return buildPageMetadata({
      title: course.title,
      description: course.shortDescription,
      path: `/courses/${course.slug}`,
      image: course.image,
    });
  }

  return buildPageMetadata({
    title: "Programme Not Found",
    description: "Explore training courses at Srikara Academy.",
    path: "/courses",
  });
}

export default async function CourseOrCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [category, allCategories, allCourses] = await Promise.all([
    getCategoryBySlug(slug),
    getCategories(),
    getCourses({ publishedOnly: true }),
  ]);

  if (category) {
    const categoryCourses = allCourses.filter(
      (c) => c.categorySlug === category.slug
    );
    const otherCategories = allCategories.filter(
      (c) => c.slug !== category.slug
    );
    return (
      <CategoryLandingTemplate
        category={category}
        courses={categoryCourses}
        otherCategories={otherCategories}
      />
    );
  }

  const course = await getCourseBySlug(slug);
  if (!course || !course.published) {
    notFound();
  }

  const parentCategory =
    allCategories.find((c) => c.slug === course.categorySlug) ?? null;
  const relatedCourses = allCourses
    .filter((c) => c.categorySlug === course.categorySlug && c.slug !== course.slug)
    .slice(0, 3);

  return (
    <CourseDetailTemplate
      course={course}
      category={parentCategory}
      relatedCourses={relatedCourses}
      allCoursesForForm={allCourses.map((c) => ({
        slug: c.slug,
        title: c.title,
      }))}
    />
  );
}
