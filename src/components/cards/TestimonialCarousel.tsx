"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/lib/types";

export function TestimonialCarousel({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const [index, setIndex] = React.useState(0);

  if (!testimonials.length) return null;

  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  // Show up to 3 cards on desktop starting at `index`
  const visibleCount = Math.min(3, testimonials.length);
  const visibleItems = Array.from({ length: visibleCount }, (_, offset) => {
    return testimonials[(index + offset) % testimonials.length];
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous testimonial"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#111111] transition-colors hover:border-[#B90012] hover:text-[#B90012] cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next testimonial"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#111111] transition-colors hover:border-[#B90012] hover:text-[#B90012] cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-[0_2px_12px_-2px_rgba(17,17,17,0.05)]"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5 text-[#F2B400]">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-[#F2B400]" />
                  ))}
                </div>
                <Quote className="h-5 w-5 text-[#B90012]/30" />
              </div>
              <p className="mt-4 text-sm text-[#292929] leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>

            <div className="mt-6 border-t border-[#E5E5E5] pt-4">
              <p className="text-sm font-bold text-[#111111]">{item.name}</p>
              <p className="text-xs font-medium text-[#B90012]">
                {item.courseName}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="flex items-center justify-center gap-2 pt-2">
        {testimonials.map((t, idx) => (
          <button
            key={t.id}
            type="button"
            aria-label={`View review ${idx + 1}`}
            onClick={() => setIndex(idx)}
            className={cn(
              "h-2 rounded-full transition-all cursor-pointer",
              idx === index ? "w-7 bg-[#B90012]" : "w-2 bg-[#E5E5E5] hover:bg-[#666666]"
            )}
          />
        ))}
      </div>
    </div>
  );
}
