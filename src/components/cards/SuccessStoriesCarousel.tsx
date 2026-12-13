"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { StudentSuccessCard } from "@/components/cards/StudentSuccessCard";
import { cn } from "@/lib/utils";
import type { SuccessStory } from "@/lib/types";

export function SuccessStoriesCarousel({
  stories,
}: {
  stories: SuccessStory[];
}) {
  const [page, setPage] = React.useState(0);
  if (!stories.length) return null;

  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(stories.length / pageSize));
  const currentStories = stories.slice(
    page * pageSize,
    page * pageSize + pageSize
  );

  const prev = () => setPage((p) => (p - 1 + totalPages) % totalPages);
  const next = () => setPage((p) => (p + 1) % totalPages);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="gold-accent-line mb-3" />
          <h2 className="heading-2 text-[#111111]">Student Success Stories</h2>
          <p className="mt-2 max-w-2xl text-sm md:text-base text-[#666666]">
            Real learning experiences, verified career growth.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {totalPages > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous student success stories"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#111111] transition-colors hover:border-[#B90012] hover:text-[#B90012] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next student success stories"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#111111] transition-colors hover:border-[#B90012] hover:text-[#B90012] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}

          <Link
            href="/student-success"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B90012] hover:underline ml-2"
          >
            <span>View All Stories</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* 3-Column Card Grid matching Reference */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {currentStories.map((story) => (
          <StudentSuccessCard key={story.id} story={story} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`View stories page ${idx + 1}`}
              onClick={() => setPage(idx)}
              className={cn(
                "h-2 rounded-full transition-all cursor-pointer",
                idx === page
                  ? "w-7 bg-[#B90012]"
                  : "w-2 bg-[#E5E5E5] hover:bg-[#666666]"
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
