"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  MessageCircle,
  Phone,
  PhoneCall,
  Sparkles,
  X,
} from "lucide-react";
import { ACADEMY_INFO } from "@/lib/brand";

const OFFICIAL_WHATSAPP_NUM = process.env.NEXT_PUBLIC_OFFICIAL_WHATSAPP_NUMBER?.trim();
const WHATSAPP_URL = OFFICIAL_WHATSAPP_NUM
  ? `https://wa.me/${OFFICIAL_WHATSAPP_NUM.replace(/[^\d]/g, "")}?text=Hi%20Srikara%20Academy%2C%20I%20would%20like%20to%20enquire%20about%20courses%20and%20upcoming%20batches.`
  : null;

export function ConversionOverlays() {
  const prefersReduced = useReducedMotion();
  const [callbackOpen, setCallbackOpen] = React.useState(false);
  const [leadPopupOpen, setLeadPopupOpen] = React.useState(false);

  // Shared quick-enquiry form state
  const [fullName, setFullName] = React.useState("");
  const [mobileNumber, setMobileNumber] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [courseInterest, setCourseInterest] = React.useState(
    "Software & AI Development"
  );
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState("");

  // Trigger lead-capture popup after 30s OR exit intent (once per session)
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.sessionStorage.getItem("srikara_lead_popup_seen")) return;

    const showOnce = () => {
      if (window.sessionStorage.getItem("srikara_lead_popup_seen")) return;
      window.sessionStorage.setItem("srikara_lead_popup_seen", "1");
      setLeadPopupOpen(true);
    };

    const timer = window.setTimeout(showOnce, 30000);

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 8) {
        showOnce();
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const handleEnquirySubmit = async (
    e: React.FormEvent,
    sourceLabel: string
  ) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "DEMO_BOOKING",
          fullName,
          mobileNumber,
          email: email || "enquiry@srikaraacademy.com",
          courseTitle: courseInterest,
          trainingMode: "Classroom (Coimbatore)",
          message: `Submitted via ${sourceLabel}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Please check your details and try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error. Please call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setErrorMsg("");
    setFullName("");
    setMobileNumber("");
    setEmail("");
  };

  return (
    <>
      {/* Desktop Floating Request Callback + Verified WhatsApp (Bottom-Left, zero overlap with Chatbot) */}
      <div className="fixed bottom-20 left-4 z-40 hidden flex-col items-start gap-2.5 lg:bottom-6 lg:left-6 lg:flex">
        <button
          type="button"
          onClick={() => {
            resetForm();
            setCallbackOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-[#111111] px-4 py-2.5 text-xs font-bold text-white shadow-lg transition-all hover:bg-[#B5121B] cursor-pointer"
        >
          <PhoneCall className="h-4 w-4 text-[#F2B400]" />
          <span>Request Call Back</span>
        </button>

        {WHATSAPP_URL && (
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-2.5 text-xs font-bold text-white shadow-lg transition-transform hover:scale-105"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Us</span>
          </a>
        )}
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E5E5E5] bg-white/95 px-3 py-2 backdrop-blur-md shadow-[0_-8px_24px_-8px_rgba(17,17,17,0.14)] lg:hidden">
        <div className={`grid gap-2 ${WHATSAPP_URL ? "grid-cols-3" : "grid-cols-2"}`}>
          <a
            href={ACADEMY_INFO.phoneHref}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] py-2.5 text-xs font-bold text-[#111111]"
          >
            <Phone className="h-3.5 w-3.5 text-[#B5121B]" />
            <span>Call</span>
          </a>
          <button
            type="button"
            onClick={() => {
              resetForm();
              setCallbackOpen(true);
            }}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-[#B5121B] py-2.5 text-xs font-bold text-white shadow-sm cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#F2B400]" />
            <span>Enquire Now</span>
          </button>
          {WHATSAPP_URL && (
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] py-2.5 text-xs font-bold text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          )}
        </div>
      </div>

      {/* Callback & Exit-Intent Lead Capture Modal */}
      <AnimatePresence>
        {(callbackOpen || leadPopupOpen) && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-[#111111]/65 p-4 backdrop-blur-xs"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="lead-modal-title"
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#E5E5E5] bg-white p-6 shadow-2xl md:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#B5121B] to-[#F2B400]"
              />
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => {
                  setCallbackOpen(false);
                  setLeadPopupOpen(false);
                }}
                className="absolute right-4 top-4 rounded-full p-1.5 text-[#666666] hover:bg-[#F5F5F5] hover:text-[#111111] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              {submitted ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#16A34A]/10 text-[#16A34A]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold text-[#111111]">
                    Request Received!
                  </h3>
                  <p className="mt-2 text-sm text-[#666666]">
                    Our Coimbatore academic advisor will call you within 15
                    minutes during working hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCallbackOpen(false);
                      setLeadPopupOpen(false);
                    }}
                    className="mt-6 w-full rounded-xl bg-[#111111] py-3 text-sm font-bold text-white hover:bg-[#B5121B] cursor-pointer"
                  >
                    Back to Page
                  </button>
                </div>
              ) : (
                <>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#B5121B]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#B5121B]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>
                      {leadPopupOpen
                        ? "Free Career Counselling + Demo"
                        : "Instant Call Back"}
                    </span>
                  </div>
                  <h3
                    id="lead-modal-title"
                    className="mt-3 text-xl font-extrabold tracking-tight text-[#111111]"
                  >
                    Get Your Personalised Career Roadmap
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#666666]">
                    Book a free 1-on-1 counselling session & syllabus walkthrough
                    at our Coimbatore campus or online.
                  </p>

                  <form
                    onSubmit={(e) =>
                      handleEnquirySubmit(
                        e,
                        leadPopupOpen ? "Exit/30s Popup" : "Floating Callback"
                      )
                    }
                    className="mt-4 space-y-3"
                  >
                    <div>
                      <label className="block text-xs font-semibold text-[#111111]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your name"
                        className="mt-1 w-full rounded-xl border border-[#E5E5E5] px-3.5 py-2.5 text-sm focus:border-[#B5121B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#111111]">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        placeholder="+91 98430 93936"
                        className="mt-1 w-full rounded-xl border border-[#E5E5E5] px-3.5 py-2.5 text-sm focus:border-[#B5121B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#111111]">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1 w-full rounded-xl border border-[#E5E5E5] px-3.5 py-2.5 text-sm focus:border-[#B5121B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#111111]">
                        Interested Domain
                      </label>
                      <select
                        value={courseInterest}
                        onChange={(e) => setCourseInterest(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm focus:border-[#B5121B] focus:outline-none"
                      >
                        <option>Software & AI Development</option>
                        <option>Data Analytics & ML</option>
                        <option>Zoho Books, Tally & GST</option>
                        <option>Digital Marketing & UI/UX</option>
                      </select>
                    </div>

                    {errorMsg && (
                      <p className="text-xs font-medium text-[#B5121B]">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full rounded-xl bg-[#B5121B] py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#8F0010] disabled:opacity-60 cursor-pointer"
                    >
                      {submitting ? "Submitting..." : "Book Free Counselling →"}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
