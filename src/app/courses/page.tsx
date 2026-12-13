import { CourseCatalogClient } from "@/components/courses/CourseCatalogClient";
import { getCategories, getCourses } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Explore All Courses | Srikara Academy",
  description:
    "Explore all courses offered by Srikara Academy across Software Development, Data Science & AI, Finance & Accounting, Digital Marketing, and UX/UI Design.",
  path: "/courses",
});

export const dynamic = "force-dynamic";

export default async function AllCoursesPage() {
  const [categories, courses] = await Promise.all([
    getCategories(),
    getCourses({ publishedOnly: true }),
  ]);

  return <CourseCatalogClient courses={courses} categories={categories} />;
}
