import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Badge } from "@/components/ui/Primitives";
import { BlogCard } from "@/components/cards/BlogCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { getBlogBySlug, getBlogs } from "@/lib/db";
import { buildArticleJsonLd, buildPageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "Read articles and career guides at Srikara Academy.",
      path: "/resources",
    });
  }
  return buildPageMetadata({
    title: post.seoTitle || post.title,
    description: post.seoDesc || post.excerpt,
    path: `/resources/${post.slug}`,
    image: post.image,
  });
}

function renderFormattedBlocks(content: string) {
  const blocks = content.split("\n\n").filter(Boolean);
  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (trimmed.startsWith("### ")) {
      return (
        <h2
          key={idx}
          className="mt-8 mb-3 text-xl md:text-2xl font-bold text-[#111111]"
        >
          {trimmed.replace(/^###\s+/, "")}
        </h2>
      );
    }
    if (trimmed.startsWith("- ") || /^\d+\.\s/.test(trimmed)) {
      const lines = trimmed.split("\n");
      return (
        <ul key={idx} className="my-4 space-y-2 pl-5 list-disc text-[#292929]">
          {lines.map((line, lIdx) => (
            <li key={lIdx} className="leading-relaxed">
              {line.replace(/^[-*]\s+/, "").replace(/^\d+\.\s+/, "").replace(/\*\*/g, "")}
            </li>
          ))}
        </ul>
      );
    }
    return (
      <p key={idx} className="my-4 text-base text-[#292929] leading-relaxed">
        {trimmed.replace(/\*\*/g, "")}
      </p>
    );
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    getBlogBySlug(slug),
    getBlogs(true),
  ]);

  if (!post || !post.published) {
    notFound();
  }

  const related = allPosts.filter((b) => b.slug !== post.slug).slice(0, 3);
  const articleJsonLd = buildArticleJsonLd(post);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="bg-white">
        <header className="bg-[#F5F5F5] border-b border-[#E5E5E5] py-10 md:py-14">
          <div className="container-page max-w-4xl">
            <Breadcrumb
              items={[
                { name: "Home", path: "/" },
                { name: "Resources & Blog", path: "/resources" },
                { name: post.title, path: `/resources/${post.slug}` },
              ]}
            />

            <Badge variant="crimson">{post.category}</Badge>
            <h1 className="mt-4 heading-2 text-[#111111]">{post.title}</h1>
            <p className="mt-3 text-base md:text-lg text-[#666666] leading-relaxed">
              {post.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs md:text-sm text-[#292929]">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <User className="h-4 w-4 text-[#B90012]" />
                {post.authorName} · {post.authorRole}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#B90012]" />
                {formatDate(post.publishedAt)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#F2B400]" />
                {post.readTime}
              </span>
            </div>
          </div>
        </header>

        <div className="container-page max-w-4xl py-10 md:py-12">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#E5E5E5] mb-8">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="prose-like max-w-none">
            {renderFormattedBlocks(post.content)}
          </div>

          <div className="mt-10 pt-6 border-t border-[#E5E5E5]">
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#B90012] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to All Articles</span>
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="py-14 bg-[#F5F5F5] border-t border-[#E5E5E5]">
          <div className="container-page">
            <h2 className="heading-3 text-[#111111]">Related Articles</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((b) => (
                <BlogCard key={b.id} post={b} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </>
  );
}
