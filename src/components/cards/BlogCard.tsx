import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/Primitives";
import { formatDate } from "@/lib/utils";
import type { BlogPost } from "@/lib/types";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-[0_2px_12px_-2px_rgba(17,17,17,0.05)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_28px_-8px_rgba(17,17,17,0.12)]">
      <Link
        href={`/resources/${post.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F5F5]"
      >
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#666666]">
            <Badge variant="default">{post.category}</Badge>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(post.publishedAt)}
            </span>
          </div>

          <Link href={`/resources/${post.slug}`}>
            <h3 className="mt-3 text-lg font-bold text-[#111111] leading-snug group-hover:text-[#B90012] transition-colors">
              {post.title}
            </h3>
          </Link>
          <p className="mt-2 text-sm text-[#666666] leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#E5E5E5]/70 pt-3.5">
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#666666]">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
          <Link
            href={`/resources/${post.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B90012] hover:underline"
          >
            <span>Read Article</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
