"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarCheck, CheckCircle2, Sparkles } from "lucide-react";

const TRUST_HIGHLIGHTS = [
  "100% Free Demo Session",
  "1-on-1 Career Roadmap",
  "Placement Guidance",
];

export function CtaBanner({
  headline = "Your Next Professional Step Starts Here.",
  subtext = "Book a free, no-obligation demo session and explore the right learning path for your career goals.",
  ctaLabel = "Book Your Free Demo",
  ctaHref = "/book-demo",
  secondaryLabel = "Explore Courses",
  secondaryHref = "/courses",
}: {
  headline?: string;
  subtext?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-white py-14 md:py-20">
      <div className="container-page">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#141118] via-[#1B1420] to-[#111111] px-6 py-10 text-white shadow-[0_24px_60px_-18px_rgba(17,17,17,0.45)] md:px-12 md:py-14"
        >
          {/* Subtle Campus Background Texture + Ambient Glow */}
          <Image
            src="/images/academy-campus.jpg"
            alt=""
            fill
            sizes="100vw"
            className="pointer-events-none object-cover object-center opacity-[0.14] mix-blend-luminosity"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111111]/95 via-[#141118]/85 to-[#111111]/70"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#B5121B]/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-[#F2B400]/15 blur-3xl"
          />

          {/* Top Crimson-to-Gold Accent Strip */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#B5121B] via-[#B5121B] to-[#F2B400]"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Content Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2B400]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Career Consultation</span>
              </div>

              <h2 className="heading-2 mt-4 text-white">
                {headline}
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
                {subtext}
              </p>

              {/* Micro-Trust Strip */}
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5">
                {TRUST_HIGHLIGHTS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs font-medium text-white/90"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F2B400]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Structured Action Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur-md shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)]">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F2B400]">
                    Start With a Free Session
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Slots Open
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-white/80">
                  Speak with an academic advisor and preview our live training
                  environment.
                </p>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <Link
                    href={ctaHref}
                    className="group inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-[#B5121B] px-6 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#8F0010] hover:shadow-lg"
                  >
                    <CalendarCheck className="h-4 w-4 text-[#F2B400]" />
                    <span>{ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>

                  {secondaryLabel && secondaryHref && (
                    <Link
                      href={secondaryHref}
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/[0.06] px-6 text-sm font-semibold text-white transition-all duration-200 hover:border-white/50 hover:bg-white/[0.12]"
                    >
                      <span>{secondaryLabel}</span>
                    </Link>
                  )}
                </div>

                <p className="mt-4 text-center text-[11px] text-white/60">
                  Coimbatore Campus &amp; Live Online · Instant advisor callback
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
