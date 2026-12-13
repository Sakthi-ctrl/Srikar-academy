import Image from "next/image";
import { Check } from "lucide-react";
import { ACADEMY_INFO } from "@/lib/brand";
import type { SuccessStory } from "@/lib/types";

export function StudentSuccessCard({ story }: { story: SuccessStory }) {
  const initials = story.studentName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const trackTitle = story.trackTitle || "Career Training";
  const trackSubtitle = story.trackSubtitle || story.courseCompleted;
  const skills = story.skills || ["Practical", "Projects", "Career"];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-[0_4px_18px_-6px_rgba(17,17,17,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#B90012]/40 hover:shadow-lg">
      {/* Top Branded Card Header matching reference */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#FAFAFA] to-[#F5F5F5] px-5 pt-4 pb-5 border-b border-[#E5E5E5]/80">
        {/* Top-left corner crimson/gold accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 -left-2 h-14 w-28 bg-[#F2B400]"
          style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 -left-2 h-12 w-24 bg-[#B90012]"
          style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
        />

        {/* Bottom-right curved crimson/gold wave */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 right-0 h-14 w-36 bg-[#F2B400]"
          style={{ clipPath: "polygon(100% 10%, 100% 100%, 18% 100%)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 right-0 h-12 w-32 bg-[#B90012]"
          style={{ clipPath: "polygon(100% 18%, 100% 100%, 12% 100%)" }}
        />

        {/* Top Bar: Mini Srikara Emblem + PLACED Badge */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 shadow-2xs border border-[#E5E5E5]">
            <Image
              src={ACADEMY_INFO.assets.shieldEmblem}
              alt="Srikara"
              width={18}
              height={18}
              className="h-4 w-4 object-contain"
            />
            <span className="text-[10px] font-extrabold tracking-wider text-[#111111]">
              SRIKARA
            </span>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
            <Check className="h-3 w-3" />
            PLACED
          </span>
        </div>

        {/* Avatar + Track + Skills */}
        <div className="relative z-10 mt-4 flex items-center gap-4">
          {story.image ? (
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-4 border-white bg-[#F5F5F5] shadow-md ring-1 ring-[#E5E5E5]">
              <Image
                src={story.image}
                alt={story.studentName}
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#111111] text-xl font-extrabold text-white shadow-md ring-1 ring-[#E5E5E5]">
              {initials}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#111111] truncate">
              {trackTitle}
            </p>
            <p className="text-xs font-bold italic text-[#B90012] truncate">
              {trackSubtitle}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-[#E5E5E5] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#292929] shadow-2xs"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="text-xl font-bold text-[#111111]">
            {story.studentName}
          </h3>
          <p className="mt-0.5 text-xs font-medium text-[#666666]">
            {story.courseCompleted}
          </p>

          {/* Vertical Before -> After Timeline */}
          <div className="mt-5 relative pl-6 space-y-5">
            <div
              aria-hidden="true"
              className="absolute left-[7px] top-2 bottom-2 w-px border-l border-dashed border-[#D4D4D4]"
            />

            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-6 top-1 h-3.5 w-3.5 rounded-full border-2 border-[#D4D4D4] bg-white"
              />
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#666666]">
                Before Srikara
              </span>
              <span className="mt-0.5 block text-sm font-medium text-[#292929]">
                {story.previousStage}
              </span>
            </div>

            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-6 top-1 h-3.5 w-3.5 rounded-full bg-[#B90012] ring-4 ring-[#B90012]/15"
              />
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#666666]">
                The Next Chapter
              </span>
              <span className="mt-0.5 block text-sm font-bold text-[#111111]">
                {story.currentOutcome}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between border-t border-[#E5E5E5] pt-4">
          <span className="text-xs italic text-[#666666]">
            A future worth building.
          </span>
          {story.ctcLabel && (
            <span className="text-lg font-extrabold text-[#B90012] tracking-tight">
              {story.ctcLabel}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
