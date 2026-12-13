import { BookDemoLandingClient } from "@/components/book-demo/BookDemoLandingClient";
import { getCourses } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Book a Free Demo Session | Srikara Academy",
  description:
    "Experience Srikara Academy's practical training firsthand. Schedule a free, no-obligation demo class in Coimbatore or live online.",
  path: "/book-demo",
});

export const dynamic = "force-dynamic";

export default async function BookDemoPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const [courses, params] = await Promise.all([
    getCourses({ publishedOnly: true }),
    searchParams,
  ]);

  return (
    <BookDemoLandingClient
      courses={courses}
      defaultCourseTitle={params.course ?? ""}
    />
  );
}
