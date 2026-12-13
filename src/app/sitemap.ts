import type { MetadataRoute } from "next";
import { ACADEMY_INFO } from "@/lib/brand";
import { getBlogs, getCategories, getCourses } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = ACADEMY_INFO.siteUrl;
  const [categories, courses, blogs] = await Promise.all([
    getCategories(),
    getCourses({ publishedOnly: true }),
    getBlogs(true),
  ]);

  const staticRoutes = [
    "/",
    "/about",
    "/courses",
    "/career-support",
    "/student-success",
    "/corporate-training",
    "/college-partnerships",
    "/resources",
    "/contact",
    "/book-demo",
    "/privacy-policy",
    "/terms-and-conditions",
    "/refund-cancellation-policy",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));

  const categoryRoutes = categories.map((c) => ({
    url: `${baseUrl}/courses/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const courseRoutes = courses.map((c) => ({
    url: `${baseUrl}/courses/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const blogRoutes = blogs.map((b) => ({
    url: `${baseUrl}/resources/${b.slug}`,
    lastModified: new Date(b.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...courseRoutes, ...blogRoutes];
}
