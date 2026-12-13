"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, CheckCircle2, Clock, Search } from "lucide-react";
import { BlogCard } from "@/components/cards/BlogCard";
import { Badge, Input } from "@/components/ui/Primitives";
import { EmptyState } from "@/components/ui/States";
import { formatDate } from "@/lib/utils";
import type { BlogPost } from "@/lib/types";

export function BlogCatalogClient({ posts }: { posts: BlogPost[] }) {
  const [search, setSearch] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState("All");
  const [subEmail, setSubEmail] = React.useState("");
  const [subDone, setSubDone] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subEmail.trim()) return;
    setSubDone(true);
    setSubEmail("");
  };

  const categories = React.useMemo(() => {
    const set = new Set(posts.map((p) => p.category));
    return ["All", ...Array.from(set)];
  }, [posts]);

  const featured = posts.find((p) => p.featured) ?? posts[0];

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((p) => {
      if (selectedCategory !== "All" && p.category !== selectedCategory) {
        return false;
      }
      if (q) {
        const text = `${p.title} ${p.excerpt} ${p.category}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [posts, search, selectedCategory]);

  return (
    <div className="space-y-12">
      {/* Featured Article */}
      {featured && selectedCategory === "All" && !search && (
        <article className="overflow-hidden rounded-3xl border border-[#E5E5E5] bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative aspect-[16/10] lg:aspect-auto lg:col-span-6 min-h-[260px]">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-7 md:p-10 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge variant="crimson">Featured Article</Badge>
                  <Badge variant="default">{featured.category}</Badge>
                </div>
                <h2 className="heading-3 text-[#111111]">
                  <Link
                    href={`/resources/${featured.slug}`}
                    className="hover:text-[#B90012] transition-colors"
                  >
                    {featured.title}
                  </Link>
                </h2>
                <p className="text-sm md:text-base text-[#666666] leading-relaxed">
                  {featured.excerpt}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E5E5] pt-4">
                <div className="flex items-center gap-4 text-xs text-[#666666]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(featured.publishedAt)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {featured.readTime}
                  </span>
                </div>
                <Link
                  href={`/resources/${featured.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B90012] hover:underline"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </article>
      )}

      {/* Search & Category Pills */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#111111] text-white"
                  : "border border-[#E5E5E5] bg-white text-[#292929] hover:border-[#B90012]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#666666]" />
          <Input
            aria-label="Search articles"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search guides & articles..."
            className="pl-10"
          />
        </div>
      </div>

      {/* Article Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          title="No matching articles"
          description="Try another keyword or switch back to all article categories."
          actionLabel="Show All Articles"
          onReset={() => {
            setSearch("");
            setSelectedCategory("All");
          }}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      )}

      {/* Career & Batch Updates Subscribe Strip */}
      <div className="rounded-2xl border border-[#F5D0D0] bg-[#FDF5F5] p-6 md:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B5121B]">
              <span className="signature-slash" />
              <span>Career &amp; Batch Updates</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-[#111111]">
              Get new guides and batch updates in your inbox
            </h2>
          </div>

          {subDone ? (
            <div className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-emerald-700 shadow-xs">
              <CheckCircle2 className="h-4 w-4" />
              <span>Subscribed! We&apos;ll share upcoming guides &amp; batches.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
            >
              <Input
                type="email"
                required
                value={subEmail}
                onChange={(e) => setSubEmail(e.target.value)}
                placeholder="Enter your email"
                className="bg-white"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-[#B5121B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8F0010] cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
