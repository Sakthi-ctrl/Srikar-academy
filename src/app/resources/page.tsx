import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { BlogCatalogClient } from "@/components/resources/BlogCatalogClient";
import { getBlogs } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Resources, Guides & Blog | Srikara Academy",
  description:
    "Explore practical educational articles, AI study tool guides, software career tips, analytics roadmaps, and accounting insights from Srikara Academy.",
  path: "/resources",
});

export const dynamic = "force-dynamic";

export default async function ResourcesPage() {
  const posts = await getBlogs(true);

  return (
    <div className="bg-white">
      {/* Light Soft-Blush Hero */}
      <section className="border-b border-[#EAEAEA] bg-gradient-to-br from-[#FFF8F8] via-white to-[#FDF1F1] py-10 md:py-14">
        <div className="container-page space-y-4">
          <Breadcrumb
            items={[
              { name: "Home", path: "/" },
              { name: "Resources & Blog", path: "/resources" },
            ]}
          />
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B5121B]">
              <span className="signature-slash" />
              <span>Knowledge Hub</span>
            </div>
            <h1 className="heading-1 text-[#111111]">Resources &amp; Blog</h1>
            <p className="text-sm md:text-base text-[#555555] leading-relaxed">
              Educational guides, career preparation checklists, and practical
              perspectives across technology, data, AI, finance, and marketing.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="container-page">
          <BlogCatalogClient posts={posts} />
        </div>
      </section>
    </div>
  );
}
