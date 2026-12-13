"use client";

import * as React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { SrikaraLogo } from "@/components/brand/SrikaraLogo";
import { ACADEMY_INFO } from "@/lib/brand";
import type { CourseCategory } from "@/lib/types";

export function Footer({ categories }: { categories: CourseCategory[] }) {
  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = React.useState("");
  const [newsletterDone, setNewsletterDone] = React.useState(false);

  // Quick Enquiry state
  const [name, setName] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  const [err, setErr] = React.useState("");

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterDone(true);
    setNewsletterEmail("");
  };

  const handleQuickEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    setSending(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "GENERAL_CONTACT",
          fullName: name,
          mobileNumber: mobile,
          email: "footer-enquiry@srikaraacademy.com",
          message: "Submitted via Footer Quick Enquiry Form",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErr(data.error || "Please enter valid name & 10-digit mobile.");
      } else {
        setSent(true);
        setName("");
        setMobile("");
      }
    } catch {
      setErr("Network error. Please call us directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <footer className="border-t border-[#292929] bg-[#111111] text-white">
      <div className="container-page py-14 md:py-16">
        {/* Top Row: Brand, Categories, Academy Links, Contact */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Introduction + Newsletter */}
          <div className="space-y-4 lg:col-span-4">
            <SrikaraLogo variant="footer" />
            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              Srikara Academy is a Coimbatore-based Training and Placement
              Academy dedicated to practical learning, industry-relevant skills,
              and career readiness across tech, AI, finance, and design.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F2B400]/30 bg-[#292929] px-3 py-1 text-xs font-medium text-[#F2B400]">
              Official Zoho Partner for Zoho Books Training
            </div>

            {/* Newsletter */}
            <div className="pt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-white/90">
                Career & Batch Updates
              </p>
              {newsletterDone ? (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2B400]">
                  <CheckCircle2 className="h-4 w-4" />
                  Subscribed! We&apos;ll share upcoming batch dates.
                </p>
              ) : (
                <form
                  onSubmit={handleNewsletter}
                  className="mt-2 flex max-w-sm gap-2"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter email for batch alerts"
                    aria-label="Email for newsletter"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-white placeholder:text-white/45 focus:border-[#F2B400] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#B5121B] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#8F0010] cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={ACADEMY_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Srikara Academy on Facebook"
                className="inline-flex h-9 items-center justify-center rounded-lg border border-white/15 bg-[#292929] px-3 text-xs font-semibold text-white/90 transition-colors hover:border-[#B5121B] hover:bg-[#B5121B]"
              >
                Facebook
              </a>
              <a
                href={ACADEMY_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Srikara Academy on Instagram"
                className="inline-flex h-9 items-center justify-center rounded-lg border border-white/15 bg-[#292929] px-3 text-xs font-semibold text-white/90 transition-colors hover:border-[#B5121B] hover:bg-[#B5121B]"
              >
                Instagram
              </a>
            </div>
          </div>

          {/* Course Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Course Categories
            </h3>
            <div className="mt-2 h-0.5 w-8 bg-[#F2B400]" />
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link
                  href="/courses"
                  className="font-medium text-white transition-colors hover:text-[#F2B400]"
                >
                  All Training Programmes
                </Link>
              </li>
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/courses/${cat.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Academy
            </h3>
            <div className="mt-2 h-0.5 w-8 bg-[#B5121B]" />
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/career-support"
                  className="transition-colors hover:text-white"
                >
                  Career Support
                </Link>
              </li>
              <li>
                <Link
                  href="/student-success"
                  className="transition-colors hover:text-white"
                >
                  Student Success
                </Link>
              </li>
              <li>
                <Link
                  href="/corporate-training"
                  className="transition-colors hover:text-white"
                >
                  Corporate Training
                </Link>
              </li>
              <li>
                <Link
                  href="/college-partnerships"
                  className="transition-colors hover:text-white"
                >
                  College Partnerships
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="transition-colors hover:text-white"
                >
                  Resources & Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/book-demo"
                  className="font-medium text-[#F2B400] transition-colors hover:underline"
                >
                  Book a Free Demo
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Coimbatore Campus
            </h3>
            <div className="mt-2 h-0.5 w-8 bg-[#F2B400]" />
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B400]" />
                <a
                  href={ACADEMY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed transition-colors hover:text-white"
                >
                  {ACADEMY_INFO.fullAddress}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F2B400]" />
                <a
                  href={ACADEMY_INFO.phoneHref}
                  className="font-medium transition-colors hover:text-white"
                >
                  {ACADEMY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F2B400]" />
                <a
                  href={`mailto:${ACADEMY_INFO.email}`}
                  className="transition-colors hover:text-white"
                >
                  {ACADEMY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B400]" />
                <span className="text-xs leading-relaxed text-white/70">
                  {ACADEMY_INFO.hours}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Map + Quick Enquiry Row */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/10 pt-10 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1B1B1B] lg:col-span-7">
            <iframe
              title="Srikara Academy Gandhipuram Coimbatore Map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=MM%20Towers%20Cross%20Cut%20Road%20Gandhipuram%20Coimbatore&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="h-52 w-full border-0 grayscale-[35%] contrast-110"
            />
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#1B1B1B] p-5 lg:col-span-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#F2B400]">
              Quick Campus Enquiry
            </h3>
            <p className="mt-1 text-xs text-white/70">
              Leave your number for syllabus, fee & batch timing details.
            </p>
            {sent ? (
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/5 p-3 text-xs font-semibold text-[#F2B400]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Thank you! Our Coimbatore team will reach out shortly.</span>
              </div>
            ) : (
              <form onSubmit={handleQuickEnquiry} className="mt-3 space-y-2.5">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name *"
                    aria-label="Your Name"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-white placeholder:text-white/45 focus:border-[#F2B400] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="Mobile Number *"
                    aria-label="Mobile Number"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-white placeholder:text-white/45 focus:border-[#F2B400] focus:outline-none"
                  />
                </div>
                {err && <p className="text-[11px] text-[#F2B400]">{err}</p>}
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full rounded-xl bg-[#B5121B] py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#8F0010] disabled:opacity-60 cursor-pointer"
                >
                  {sending ? "Sending..." : "Request Call Back →"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {ACADEMY_INFO.legalName}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-white"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/refund-cancellation-policy"
              className="transition-colors hover:text-white"
            >
              Refund & Cancellation Policy
            </Link>
            <Link
              href="/admin"
              className="text-white/45 transition-colors hover:text-white"
            >
              Staff CMS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
