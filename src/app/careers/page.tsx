import { CareersClient } from "@/components/careers/CareersClient";
import { getCourses } from "@/lib/db";
import { ensureDailySyncIfDue } from "@/lib/job-aggregator";
import { listPublicJobs } from "@/lib/jobs-db";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Careers & Live Job Opportunities | Srikara Academy",
  description:
    "Browse verified job openings from LinkedIn, Naukri, Indeed, Foundit, Internshala, and official employer career pages matched to Srikara Academy courses.",
  path: "/careers",
});

export const dynamic = "force-dynamic";

export default async function CareersPage() {
  await ensureDailySyncIfDue();
  const [initialData, courses] = await Promise.all([
    listPublicJobs({ page: 1, limit: 9, sort: "newest" }),
    getCourses({ publishedOnly: true }),
  ]);

  return (
    <CareersClient
      initialData={initialData}
      courses={courses.map((c) => ({ slug: c.slug, title: c.title }))}
    />
  );
}
