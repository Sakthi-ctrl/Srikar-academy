"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Play, Quote, Star, X } from "lucide-react";
import { SuccessStoriesCarousel } from "@/components/cards/SuccessStoriesCarousel";
import { TestimonialCarousel } from "@/components/cards/TestimonialCarousel";
import type { SuccessStory, Testimonial } from "@/lib/types";

const HIRING_PARTNERS = [
  { name: "Zoho", logo: "/images/hiring-partners/zoho.svg" },
  { name: "Tata Consultancy Services (TCS)", logo: "/images/hiring-partners/tcs.svg" },
  { name: "Infosys", logo: "/images/hiring-partners/infosys.svg" },
  { name: "Cognizant", logo: "/images/hiring-partners/cognizant.svg" },
  { name: "HCLTech", logo: "/images/hiring-partners/hcltech.svg" },
  { name: "Wipro", logo: "/images/hiring-partners/wipro.svg" },
  { name: "Accenture", logo: "/images/hiring-partners/accenture.svg" },
  { name: "Freshworks", logo: "/images/hiring-partners/freshworks.svg" },
  { name: "Bosch", logo: "/images/hiring-partners/bosch.svg" },
  { name: "Capgemini", logo: "/images/hiring-partners/capgemini.svg" },
  { name: "Paytm", logo: "/images/hiring-partners/paytm.svg" },
  { name: "Larsen & Toubro (L&T)", logo: "/images/hiring-partners/lt.svg" },
];

const VIDEO_STORIES = [
  {
    id: "v1",
    name: "Madhumitha S.",
    role: "Accountant · ₹4.0 LPA",
    track: "Zoho Books & Tally GST",
    videoSrc: "/videos/testimonial-01.mp4",
    quote:
      "Practising real GST filings and Zoho Books ledgers every day gave me complete confidence in my first interview.",
  },
  {
    id: "v2",
    name: "Bharath K.",
    role: "Full Stack Developer · ₹5.5 LPA",
    track: "Full Stack & AI",
    videoSrc: "/videos/testimonial-02.mp4",
    quote:
      "After a career gap, daily coding reviews and mock interviews at Srikara helped me land a developer role in Coimbatore.",
  },
  {
    id: "v3",
    name: "Raksana M.",
    role: "Accounts Executive · ₹3.5 LPA",
    track: "Accounting & Taxation",
    videoSrc: "/videos/testimonial-03.mp4",
    quote:
      "From resume building to final placement drives, the mentors guided me at every step.",
  },
];

export function PlacementWallSection({
  stories,
  testimonials,
}: {
  stories: SuccessStory[];
  testimonials: Testimonial[];
}) {
  const prefersReduced = useReducedMotion();
  const [activeVideo, setActiveVideo] = React.useState<
    (typeof VIDEO_STORIES)[number] | null
  >(null);

  return (
    <section
      aria-labelledby="placement-wall-heading"
      className="relative overflow-hidden border-b border-[#E5E5E5] bg-white py-16 md:py-24"
    >
      <div className="container-page">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B5121B]/20 bg-[#F5F5F5] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B5121B]">
              <span className="signature-slash" />
              <span>Placement Wall</span>
            </div>
            <h2
              id="placement-wall-heading"
              className="heading-2 mt-3 text-[#111111]"
            >
              Student Success &{" "}
              <span className="text-[#B5121B]">Hiring Partners</span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#666666] md:text-base">
              Real career transitions across software engineering, data
              analytics, accounting, and digital marketing.
            </p>
          </div>

          <Link
            href="/student-success"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#B5121B] px-5 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#8F0010]"
          >
            <span>View All Placements</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Hiring Partner Logo Marquee */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#F5F5F5]/70 py-5 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="animate-marquee items-center gap-4">
            {[...HIRING_PARTNERS, ...HIRING_PARTNERS].map((partner, idx) => (
              <div
                key={`${partner.name}-${idx}`}
                title={partner.name}
                className="flex h-16 w-40 shrink-0 items-center justify-center rounded-xl border border-[#E5E5E5] bg-white px-5 py-3 shadow-2xs transition-all hover:border-[#B5121B]/35 hover:shadow-sm"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  className="max-h-9 w-auto max-w-[118px] object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Student Success Story Carousel */}
        {stories.length > 0 && (
          <div className="mt-12">
            <SuccessStoriesCarousel stories={stories} />
          </div>
        )}

        {/* Video Testimonial Highlights */}
        <div className="mt-12">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-[#111111]">
              Video Stories & Graduate Reviews
            </h3>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#666666]">
              <Star className="h-3.5 w-3.5 fill-[#F2B400] text-[#F2B400]" />
              4.9/5 Student Rating
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {VIDEO_STORIES.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setActiveVideo(v)}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#111111] text-left text-white transition-all hover:-translate-y-1 hover:border-[#B5121B] hover:shadow-xl cursor-pointer"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  <video
                    src={`${v.videoSrc}#t=0.5`}
                    preload="metadata"
                    muted
                    playsInline
                    className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-black/20 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#111111]/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F2B400] backdrop-blur-sm">
                    {v.track}
                  </span>
                  <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#B5121B] text-white shadow-lg transition-transform group-hover:scale-110">
                    <Play className="h-5 w-5 fill-current ml-0.5" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-sm leading-relaxed text-white/85">
                    &ldquo;{v.quote}&rdquo;
                  </p>
                  <div className="mt-4 border-t border-white/10 pt-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-white">{v.name}</p>
                      <p className="text-xs font-semibold text-[#F2B400]">
                        {v.role}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-white/75 group-hover:text-white">
                      Watch Video →
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Existing DB Testimonials */}
        {testimonials.length > 0 && (
          <div className="mt-12">
            <TestimonialCarousel testimonials={testimonials} />
          </div>
        )}
      </div>

      {/* Video Story Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-[#111111]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Student story by ${activeVideo.name}`}
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#292929] bg-[#111111] p-5 md:p-6 text-white shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close testimonial"
                onClick={() => setActiveVideo(null)}
                className="absolute right-4 top-4 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-[#B5121B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="overflow-hidden rounded-2xl bg-black">
                <video
                  key={activeVideo.videoSrc}
                  src={activeVideo.videoSrc}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[62vh] w-full object-contain"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2B400]">
                    <Quote className="h-3.5 w-3.5" />
                    {activeVideo.track}
                  </span>
                  <p className="mt-1 font-bold text-white">{activeVideo.name}</p>
                  <p className="text-xs text-white/70">{activeVideo.role}</p>
                </div>
                <Link
                  href="/book-demo"
                  onClick={() => setActiveVideo(null)}
                  className="rounded-xl bg-[#B5121B] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#8F0010]"
                >
                  Book Free Demo →
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
