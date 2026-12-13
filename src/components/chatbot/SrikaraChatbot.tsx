"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Minus,
  Phone,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import type { KnowledgeBaseSnapshot } from "@/lib/knowledge-base";
import type { Course } from "@/lib/types";

type WorkflowMode =
  | "chat"
  | "counselling"
  | "demo"
  | "callback"
  | "enquiry";

interface MessageItem {
  id: string;
  role: "user" | "assistant";
  text: string;
  courses?: Course[];
  showQuickActions?: boolean;
  showContactCard?: boolean;
  actionHint?: "demo" | "callback" | "enquiry" | "courses" | "contact" | "placement";
}

interface DemoSlotItem {
  id: string;
  label: string;
  available: boolean;
}

const WELCOME_MESSAGE = `Hello! Welcome to Srikara Academy.
I'm your virtual admissions assistant. I can help you explore courses, understand training programmes, submit enquiries and schedule a free demo session.
How can I help you today?`;

const QUICK_ACTIONS = [
  { key: "courses", label: "Explore Courses" },
  { key: "demo", label: "Book a Free Demo" },
  { key: "callback", label: "Request a Callback" },
  { key: "enquiry", label: "Send an Enquiry" },
  { key: "placement", label: "Placement Support" },
  { key: "contact", label: "Contact Academy" },
] as const;

const ENQUIRY_CATEGORIES = [
  "Course Information",
  "Course Fees",
  "Course Duration",
  "Training Details",
  "Placement Assistance",
  "Corporate Training",
  "College Partnerships",
  "General Enquiry",
];

function getTodayIst(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());
}

export function SrikaraChatbot() {
  const prefersReduced = useReducedMotion();
  const [isOpen, setIsOpen] = React.useState(false);
  const [isMinimised, setIsMinimised] = React.useState(false);
  const [lang, setLang] = React.useState<"en" | "ta">("en");
  const [mode, setMode] = React.useState<WorkflowMode>("chat");
  const [kb, setKb] = React.useState<KnowledgeBaseSnapshot | null>(null);

  const [messages, setMessages] = React.useState<MessageItem[]>([
    {
      id: "welcome",
      role: "assistant",
      text: WELCOME_MESSAGE,
      showQuickActions: true,
    },
  ]);
  const [input, setInput] = React.useState("");
  const [isTyping, setIsTyping] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement | null>(null);

  // Counselling 4-step state
  const [cStep, setCStep] = React.useState(0);
  const [cArea, setCArea] = React.useState("");
  const [cBg, setCBg] = React.useState("");
  const [cProfile, setCProfile] = React.useState("");

  // Demo booking state
  const [demoName, setDemoName] = React.useState("");
  const [demoMobile, setDemoMobile] = React.useState("");
  const [demoEmail, setDemoEmail] = React.useState("");
  const [demoCourse, setDemoCourse] = React.useState("");
  const [demoMode, setDemoMode] = React.useState<
    "Online" | "In-Person (Coimbatore)"
  >("Online");
  const [demoDate, setDemoDate] = React.useState(getTodayIst());
  const [demoSlots, setDemoSlots] = React.useState<DemoSlotItem[]>([]);
  const [demoSlotNotice, setDemoSlotNotice] = React.useState("");
  const [demoSelectedSlot, setDemoSelectedSlot] = React.useState("");
  const [demoLoadedDate, setDemoLoadedDate] = React.useState("");
  const demoLoadingSlots = mode === "demo" && demoLoadedDate !== demoDate;
  const [demoSubmitting, setDemoSubmitting] = React.useState(false);
  const [demoError, setDemoError] = React.useState("");
  const [demoConfirmedRef, setDemoConfirmedRef] = React.useState<string | null>(
    null
  );

  // Callback state
  const [cbName, setCbName] = React.useState("");
  const [cbMobile, setCbMobile] = React.useState("");
  const [cbCourse, setCbCourse] = React.useState("");
  const [cbDate, setCbDate] = React.useState(getTodayIst());
  const [cbTime, setCbTime] = React.useState("10:00 AM – 12:00 PM");
  const [cbMessage, setCbMessage] = React.useState("");
  const [cbConsent, setCbConsent] = React.useState(false);
  const [cbSubmitting, setCbSubmitting] = React.useState(false);
  const [cbError, setCbError] = React.useState("");

  // Enquiry state
  const [enqName, setEnqName] = React.useState("");
  const [enqMobile, setEnqMobile] = React.useState("");
  const [enqEmail, setEnqEmail] = React.useState("");
  const [enqCourse, setEnqCourse] = React.useState("");
  const [enqCategory, setEnqCategory] = React.useState(ENQUIRY_CATEGORIES[0]);
  const [enqMessage, setEnqMessage] = React.useState("");
  const [enqSubmitting, setEnqSubmitting] = React.useState(false);
  const [enqError, setEnqError] = React.useState("");

  // Load live knowledge base when widget opens
  React.useEffect(() => {
    if (!isOpen || kb) return;
    fetch("/api/chatbot/knowledge")
      .then((r) => r.json())
      .then((data: KnowledgeBaseSnapshot) => {
        setKb(data);
        if (data.courses[0]?.title) {
          setDemoCourse((prev) => prev || data.courses[0].title);
          setCbCourse((prev) => prev || data.courses[0].title);
          setEnqCourse((prev) => prev || data.courses[0].title);
        }
      })
      .catch(() => {});
  }, [isOpen, kb]);

  // Fetch demo slots whenever date changes in demo mode
  React.useEffect(() => {
    if (mode !== "demo" || !demoDate) return;
    let cancelled = false;
    fetch(`/api/chatbot/demo-booking?date=${encodeURIComponent(demoDate)}`)
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        setDemoSlots(data.slots ?? []);
        setDemoSlotNotice(data.notice ?? "");
        setDemoSelectedSlot("");
        setDemoLoadedDate(demoDate);
      })
      .catch(() => {
        if (cancelled) return;
        setDemoSlots([]);
        setDemoSlotNotice("Unable to load slots right now.");
        setDemoLoadedDate(demoDate);
      });
    return () => {
      cancelled = true;
    };
  }, [mode, demoDate]);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, mode, cStep, isTyping]);

  const buildSummary = () =>
    messages
      .slice(-6)
      .map((m) => `${m.role === "user" ? "Visitor" : "Assistant"}: ${m.text}`)
      .join(" | ")
      .slice(0, 1500);

  const appendMessage = (msg: Omit<MessageItem, "id">) => {
    setMessages((prev) => [
      ...prev,
      { ...msg, id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` },
    ]);
  };

  const resetChat = () => {
    setMode("chat");
    setCStep(0);
    setDemoConfirmedRef(null);
    setDemoError("");
    setCbError("");
    setEnqError("");
    setMessages([
      {
        id: "welcome-reset",
        role: "assistant",
        text: WELCOME_MESSAGE,
        showQuickActions: true,
      },
    ]);
  };

  const handleQuickAction = (
    key: (typeof QUICK_ACTIONS)[number]["key"]
  ) => {
    if (key === "courses") {
      appendMessage({ role: "user", text: "Explore Courses" });
      setCStep(0);
      setMode("counselling");
      return;
    }
    if (key === "demo") {
      appendMessage({ role: "user", text: "Book a Free Demo" });
      setDemoConfirmedRef(null);
      setDemoError("");
      setMode("demo");
      return;
    }
    if (key === "callback") {
      appendMessage({ role: "user", text: "Request a Callback" });
      setCbError("");
      setMode("callback");
      return;
    }
    if (key === "enquiry") {
      appendMessage({ role: "user", text: "Send an Enquiry" });
      setEnqError("");
      setMode("enquiry");
      return;
    }
    if (key === "placement") {
      appendMessage({ role: "user", text: "Placement Support" });
      setMode("chat");
      appendMessage({
        role: "assistant",
        text:
          kb?.academy.placementNote ||
          "Srikara Academy provides dedicated placement assistance including ATS resume building, portfolio guidance, mock interviews, and interview scheduling with hiring partners. We do not guarantee jobs—final selection depends on student performance and employer interviews.",
        showQuickActions: true,
      });
      return;
    }
    if (key === "contact") {
      appendMessage({ role: "user", text: "Contact Academy" });
      setMode("chat");
      appendMessage({
        role: "assistant",
        text: "Here are our verified Coimbatore campus contact details:",
        showContactCard: true,
      });
    }
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;
    setInput("");
    setMode("chat");
    appendMessage({ role: "user", text: trimmed });
    setIsTyping(true);

    try {
      const res = await fetch("/api/chatbot/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          lang,
          history: messages.slice(-6).map((m) => ({
            role: m.role,
            content: m.text,
          })),
        }),
      });
      const data = await res.json();
      appendMessage({
        role: "assistant",
        text:
          data.reply ||
          "Our admissions team can confirm that for you. Would you like to request a callback?",
        courses: data.recommendedCourses,
        actionHint: data.suggestedAction,
      });
    } catch {
      appendMessage({
        role: "assistant",
        text: "I'm having trouble connecting right now. You can call us at +91 98430 93936 or request a callback.",
        showContactCard: true,
      });
    } finally {
      setIsTyping(false);
    }
  };

  const completeCounselling = (learningMode: string) => {
    const allCourses = kb?.courses ?? [];
    const areaLower = cArea.toLowerCase();
    let matched = allCourses.filter((c) => {
      if (areaLower.includes("accounting")) {
        return c.categorySlug === "accounting-finance-taxation";
      }
      if (areaLower.includes("programming")) {
        return (
          c.categorySlug === "technology-software-development" &&
          !c.title.toLowerCase().includes("data analytics")
        );
      }
      if (areaLower.includes("ai & data")) {
        return (
          c.title.toLowerCase().includes("ai") ||
          c.title.toLowerCase().includes("data")
        );
      }
      if (areaLower.includes("marketing")) {
        return c.categorySlug === "digital-marketing-creative-design";
      }
      return c.featured;
    });

    if (matched.length === 0) matched = allCourses.slice(0, 3);
    const topCourses = matched.slice(0, 3);

    setMode("chat");
    appendMessage({
      role: "assistant",
      text: `Based on your preferences (${cArea} · ${cBg} · ${cProfile} · ${learningMode}), here are the recommended courses from our verified catalogue:`,
      courses: topCourses,
    });
  };

  const submitDemoBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setDemoError("");
    if (!demoSelectedSlot) {
      setDemoError("Please select an available time slot.");
      return;
    }
    setDemoSubmitting(true);
    try {
      const endpoint = "/api/chatbot/demo-booking";
      const method = demoConfirmedRef ? "PATCH" : "POST";
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId: demoConfirmedRef || undefined,
          fullName: demoName,
          mobileNumber: demoMobile,
          email: demoEmail,
          courseTitle: demoCourse,
          demoMode,
          preferredDate: demoDate,
          preferredSlot: demoSelectedSlot,
          conversationSummary: buildSummary(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setDemoError(data.error || "Unable to submit demo booking.");
      } else {
        const refId =
          data.referenceId || data.booking?.referenceId || demoConfirmedRef;
        setDemoConfirmedRef(refId);
        setMode("chat");
        appendMessage({
          role: "assistant",
          text: `${data.message}\nReference ID: ${refId}`,
          showQuickActions: true,
        });
      }
    } catch {
      setDemoError("Network error. Please try again.");
    } finally {
      setDemoSubmitting(false);
    }
  };

  const submitCallback = async (e: React.FormEvent) => {
    e.preventDefault();
    setCbError("");
    if (!cbConsent) {
      setCbError("Please agree to be contacted by Srikara Academy.");
      return;
    }
    setCbSubmitting(true);
    try {
      const res = await fetch("/api/chatbot/callback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: cbName,
          mobileNumber: cbMobile,
          courseTitle: cbCourse,
          preferredDate: cbDate,
          preferredSlot: cbTime,
          message: cbMessage,
          consent: cbConsent,
          conversationSummary: buildSummary(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCbError(data.error || "Unable to submit callback request.");
      } else {
        setMode("chat");
        setCbName("");
        setCbMobile("");
        setCbMessage("");
        setCbConsent(false);
        appendMessage({
          role: "assistant",
          text: `${data.message}\nReference ID: ${data.referenceId}`,
          showQuickActions: true,
        });
      }
    } catch {
      setCbError("Network error. Please try again.");
    } finally {
      setCbSubmitting(false);
    }
  };

  const submitEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnqError("");
    setEnqSubmitting(true);
    try {
      const res = await fetch("/api/chatbot/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: enqName,
          mobileNumber: enqMobile,
          email: enqEmail,
          courseTitle: enqCourse,
          enquiryCategory: enqCategory,
          message: enqMessage,
          conversationSummary: buildSummary(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setEnqError(data.error || "Unable to submit enquiry.");
      } else {
        setMode("chat");
        setEnqName("");
        setEnqMobile("");
        setEnqEmail("");
        setEnqMessage("");
        appendMessage({
          role: "assistant",
          text: data.message,
          showQuickActions: true,
        });
      }
    } catch {
      setEnqError("Network error. Please try again.");
    } finally {
      setEnqSubmitting(false);
    }
  };

  const coursesList = kb?.courses ?? [];

  return (
    <>
      {/* Floating Crimson Launcher (Bottom-Right) */}
      <AnimatePresence>
        {(!isOpen || isMinimised) && (
          <motion.button
            type="button"
            aria-label="Open Srikara AI Assistant"
            initial={prefersReduced ? false : { scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={prefersReduced ? undefined : { scale: 0.8, opacity: 0 }}
            whileHover={prefersReduced ? undefined : { scale: 1.06 }}
            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
            onClick={() => {
              setIsOpen(true);
              setIsMinimised(false);
            }}
            className="fixed bottom-16 right-4 z-[65] flex h-14 w-14 items-center justify-center rounded-full bg-[#B90012] text-white shadow-[0_14px_30px_-6px_rgba(185,0,18,0.55)] ring-4 ring-white transition-colors hover:bg-[#8F0010] lg:bottom-6 lg:right-6 cursor-pointer"
          >
            <MessageSquare className="h-6 w-6" />
            <span
              aria-hidden="true"
              className="absolute right-0.5 top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#16A34A]"
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Branded Chat Window */}
      <AnimatePresence>
        {isOpen && !isMinimised && (
          <motion.section
            role="dialog"
            aria-label="Srikara AI Assistant"
            initial={
              prefersReduced ? false : { opacity: 0, y: 20, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced ? undefined : { opacity: 0, y: 20, scale: 0.96 }
            }
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-2 z-[70] flex flex-col overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white font-sans shadow-[0_24px_64px_-14px_rgba(17,17,17,0.32)] sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[600px] sm:w-[390px]"
          >
            {/* Crimson Header */}
            <header className="flex shrink-0 items-center justify-between gap-2 bg-[#B90012] px-4 py-3 text-white">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-xs">
                  <Image
                    src="/brand/srikara-shield.png"
                    alt="Srikara Academy"
                    width={32}
                    height={32}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-extrabold leading-tight">
                    Srikara AI Assistant
                  </h2>
                  <p className="flex items-center gap-1.5 text-[11px] text-white/90">
                    <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
                    <span>Online · Admissions Counsellor</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setLang(lang === "en" ? "ta" : "en")}
                  title="Switch Language (English / Tamil)"
                  className="rounded-lg bg-white/15 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-white/25 cursor-pointer"
                >
                  {lang === "en" ? "தமிழ்" : "EN"}
                </button>
                <button
                  type="button"
                  aria-label="Reset conversation"
                  onClick={resetChat}
                  className="rounded-lg p-1.5 text-white/85 hover:bg-white/15 hover:text-white cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Minimise chat"
                  onClick={() => setIsMinimised(true)}
                  className="rounded-lg p-1.5 text-white/85 hover:bg-white/15 hover:text-white cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Close chat"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg p-1.5 text-white/85 hover:bg-[#8F0010] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            {/* Scrollable Body */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3.5 overflow-y-auto bg-[#F5F5F5]/75 p-3.5"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-2xs ${
                      msg.role === "user"
                        ? "rounded-br-sm bg-[#B90012] text-white"
                        : "rounded-bl-sm border border-[#E5E5E5] bg-white text-[#111111]"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Quick-Action Buttons */}
                  {msg.showQuickActions && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {QUICK_ACTIONS.map((qa) => (
                        <button
                          key={qa.key}
                          type="button"
                          onClick={() => handleQuickAction(qa.key)}
                          className="rounded-full border border-[#B90012]/30 bg-white px-3 py-1.5 text-[11px] font-bold text-[#B90012] shadow-2xs transition-colors hover:bg-[#B90012] hover:text-white cursor-pointer"
                        >
                          {qa.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Course Recommendation Cards */}
                  {msg.courses && msg.courses.length > 0 && (
                    <div className="mt-2.5 w-full space-y-2.5">
                      {msg.courses.map((course) => (
                        <div
                          key={course.id}
                          className="rounded-2xl border border-[#E5E5E5] bg-white p-3.5 shadow-xs"
                        >
                          <h3 className="text-xs font-extrabold text-[#111111]">
                            {course.title}
                          </h3>
                          <p className="mt-1 text-[11px] leading-relaxed text-[#666666]">
                            {course.shortDescription}
                          </p>
                          <p className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-[#111111]">
                            <Clock className="h-3 w-3 text-[#B90012]" />
                            <span>
                              Duration:{" "}
                              {course.duration || "Admissions team can confirm"}
                            </span>
                          </p>
                          {course.learningObjectives.length > 0 && (
                            <ul className="mt-1.5 space-y-0.5 text-[10px] text-[#666666]">
                              {course.learningObjectives
                                .slice(0, 2)
                                .map((obj) => (
                                  <li key={obj} className="flex gap-1.5">
                                    <span className="text-[#B90012]">•</span>
                                    <span>{obj}</span>
                                  </li>
                                ))}
                            </ul>
                          )}
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            <Link
                              href={`/courses/${course.slug}`}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#E5E5E5] px-2.5 py-1.5 text-[10px] font-bold text-[#111111] hover:border-[#111111]"
                            >
                              <span>View Course</span>
                              <ExternalLink className="h-3 w-3" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => {
                                setEnqCourse(course.title);
                                setMode("enquiry");
                              }}
                              className="rounded-lg border border-[#B90012]/30 px-2.5 py-1.5 text-[10px] font-bold text-[#B90012] hover:bg-[#B90012]/10 cursor-pointer"
                            >
                              Enquire Now
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setDemoCourse(course.title);
                                setMode("demo");
                              }}
                              className="rounded-lg bg-[#B90012] px-2.5 py-1.5 text-[10px] font-bold text-white hover:bg-[#8F0010] cursor-pointer"
                            >
                              Book a Free Demo
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Contact Card (Verified Details + Verified-Only WhatsApp) */}
                  {msg.showContactCard && (
                    <div className="mt-2.5 w-full space-y-2 rounded-2xl border border-[#E5E5E5] bg-white p-3.5 text-xs shadow-xs">
                      <a
                        href={kb?.academy.phoneHref || "tel:+919843093936"}
                        className="flex items-center gap-2 font-bold text-[#111111] hover:text-[#B90012]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#B90012]" />
                        <span>
                          {kb?.academy.phoneDisplay || "+91 98430 93936"}
                        </span>
                      </a>
                      <a
                        href={`mailto:${kb?.academy.email || "info@srikaraacademy.com"}`}
                        className="flex items-center gap-2 text-[#292929] hover:text-[#B90012]"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#B90012]" />
                        <span>
                          {kb?.academy.email || "info@srikaraacademy.com"}
                        </span>
                      </a>
                      <p className="flex items-start gap-2 text-[11px] text-[#666666]">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B90012]" />
                        <span>
                          {kb?.academy.address ||
                            "2nd Floor, MM Towers, Srikara Academy, 1083, 3rd Street, Cross Cut Road, Gandhipuram, Coimbatore, Tamil Nadu 641012, India."}
                        </span>
                      </p>
                      <p className="flex items-start gap-2 text-[11px] text-[#666666]">
                        <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F2B400]" />
                        <span>
                          {kb?.academy.hours ||
                            "Mon – Sat: 09:00 AM – 08:30 PM | Sun: 09:00 AM – 12:30 PM"}
                        </span>
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        <a
                          href={
                            kb?.academy.mapsUrl ||
                            "https://www.google.com/maps/search/?api=1&query=MM+Towers+1083+3rd+Street+Cross+Cut+Road+Gandhipuram+Coimbatore+641012"
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-[#111111] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#B90012]"
                        >
                          <span>Google Maps</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        {kb?.academy.officialWhatsappUrl && (
                          <a
                            href={kb.academy.officialWhatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-[#16A34A] px-3 py-1.5 text-[11px] font-bold text-white"
                          >
                            <MessageCircle className="h-3 w-3" />
                            <span>WhatsApp</span>
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Contextual Action Shortcut */}
                  {msg.actionHint &&
                    msg.actionHint !== "courses" &&
                    msg.actionHint !== "placement" && (
                      <button
                        type="button"
                        onClick={() => handleQuickAction(msg.actionHint!)}
                        className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#111111] px-3 py-1 text-[11px] font-bold text-[#F2B400] hover:bg-[#B90012] hover:text-white cursor-pointer"
                      >
                        <span>
                          {msg.actionHint === "demo"
                            ? "Open Demo Scheduler"
                            : msg.actionHint === "callback"
                              ? "Open Callback Form"
                              : msg.actionHint === "enquiry"
                                ? "Open Enquiry Form"
                                : "View Contact Details"}
                        </span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    )}
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="inline-flex items-center gap-1 rounded-2xl border border-[#E5E5E5] bg-white px-3.5 py-2 text-xs text-[#666666]">
                  <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#B90012]" />
                  <span>Thinking...</span>
                </div>
              )}

              {/* WORKFLOW 1: 4-Step AI Course Counselling */}
              {mode === "counselling" && (
                <div className="rounded-2xl border border-[#B90012]/25 bg-white p-4 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#B90012]">
                      Course Counselling · Step {cStep + 1}/4
                    </span>
                    <button
                      type="button"
                      onClick={() => setMode("chat")}
                      className="text-[11px] font-semibold text-[#666666] hover:text-[#111111] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  {cStep === 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-[#111111]">
                        1. Which subject or career area interests you?
                      </p>
                      {[
                        "Accounting, Finance & Taxation",
                        "Programming & Technology",
                        "AI & Data Analytics",
                        "Digital Marketing & Creative UX/UI",
                        "Office Skills & Career Readiness",
                      ].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setCArea(opt);
                            setCStep(1);
                          }}
                          className="block w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 text-left text-xs font-semibold text-[#111111] hover:border-[#B90012] hover:bg-white cursor-pointer"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {cStep === 1 && (
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-[#111111]">
                        2. What is your current education or professional
                        background?
                      </p>
                      {[
                        "Commerce / Finance (B.Com, M.Com, BBA)",
                        "Engineering / CS / IT",
                        "Any Arts & Science Degree",
                        "Non-Tech / Business Background",
                      ].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setCBg(opt);
                            setCStep(2);
                          }}
                          className="block w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 text-left text-xs font-semibold text-[#111111] hover:border-[#B90012] hover:bg-white cursor-pointer"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {cStep === 2 && (
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-[#111111]">
                        3. Are you a student, fresher, working professional or
                        career changer?
                      </p>
                      {[
                        "College Student",
                        "Fresher / Recent Graduate",
                        "Working Professional",
                        "Career Changer",
                      ].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setCProfile(opt);
                            setCStep(3);
                          }}
                          className="block w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 text-left text-xs font-semibold text-[#111111] hover:border-[#B90012] hover:bg-white cursor-pointer"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {cStep === 3 && (
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-[#111111]">
                        4. What is your preferred learning mode?
                      </p>
                      {[
                        "Classroom (Gandhipuram, Coimbatore)",
                        "Live Online",
                        "Hybrid (Classroom + Online)",
                      ].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => completeCounselling(opt)}
                          className="block w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 text-left text-xs font-semibold text-[#111111] hover:border-[#B90012] hover:bg-white cursor-pointer"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* WORKFLOW 2: Free Demo Booking + Real Calendar Slots */}
              {mode === "demo" && (
                <form
                  onSubmit={submitDemoBooking}
                  className="rounded-2xl border border-[#B90012]/25 bg-white p-4 shadow-sm space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B90012]">
                      <Calendar className="h-3.5 w-3.5" />
                      {demoConfirmedRef
                        ? "Change Demo Booking"
                        : "Book a Free Demo"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setMode("chat")}
                      className="text-[11px] font-semibold text-[#666666] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <input
                    type="text"
                    required
                    minLength={2}
                    placeholder="Full Name *"
                    value={demoName}
                    onChange={(e) => setDemoName(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Mobile Number *"
                    value={demoMobile}
                    onChange={(e) => setDemoMobile(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Email Address (Optional)"
                    value={demoEmail}
                    onChange={(e) => setDemoEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
                  />
                  <select
                    value={demoCourse}
                    onChange={(e) => setDemoCourse(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E5E5] bg-white px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
                  >
                    {coursesList.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>

                  <div className="grid grid-cols-2 gap-2">
                    {(["Online", "In-Person (Coimbatore)"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setDemoMode(m)}
                        className={`rounded-xl border py-1.5 text-[11px] font-bold cursor-pointer ${
                          demoMode === m
                            ? "border-[#B90012] bg-[#B90012] text-white"
                            : "border-[#E5E5E5] bg-[#F5F5F5] text-[#111111]"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#666666]">
                      Preferred Date (Asia/Kolkata) *
                    </label>
                    <input
                      type="date"
                      required
                      min={getTodayIst()}
                      value={demoDate}
                      onChange={(e) => setDemoDate(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
                    />
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold text-[#666666]">
                      Time Slots (IST) *
                    </p>
                    {demoSlotNotice && (
                      <p className="mt-0.5 text-[10px] leading-snug text-[#666666]">
                        {demoSlotNotice}
                      </p>
                    )}
                    {demoLoadingSlots ? (
                      <p className="mt-1.5 text-[11px] text-[#666666]">
                        Loading slots...
                      </p>
                    ) : (
                      <div className="mt-1.5 grid grid-cols-1 gap-1.5">
                        {demoSlots.map((slot) => (
                          <button
                            key={slot.id}
                            type="button"
                            disabled={!slot.available}
                            onClick={() => setDemoSelectedSlot(slot.label)}
                            className={`rounded-xl border px-3 py-1.5 text-left text-[11px] font-semibold transition-colors ${
                              !slot.available
                                ? "cursor-not-allowed border-[#E5E5E5] bg-[#F5F5F5] text-[#999999] line-through"
                                : demoSelectedSlot === slot.label
                                  ? "border-[#B90012] bg-[#B90012] text-white cursor-pointer"
                                  : "border-[#E5E5E5] bg-white text-[#111111] hover:border-[#B90012] cursor-pointer"
                            }`}
                          >
                            {slot.label}{" "}
                            {!slot.available ? "(Unavailable)" : ""}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {demoError && (
                    <p className="text-[11px] font-semibold text-[#B90012]">
                      {demoError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={demoSubmitting}
                    className="w-full rounded-xl bg-[#B90012] py-2.5 text-xs font-bold text-white hover:bg-[#8F0010] disabled:opacity-60 cursor-pointer"
                  >
                    {demoSubmitting
                      ? "Submitting..."
                      : demoConfirmedRef
                        ? "Update Demo Booking →"
                        : "Submit Demo Request →"}
                  </button>
                </form>
              )}

              {/* WORKFLOW 3: Request a Callback */}
              {mode === "callback" && (
                <form
                  onSubmit={submitCallback}
                  className="rounded-2xl border border-[#B90012]/25 bg-white p-4 shadow-sm space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#B90012]">
                      Request a Callback
                    </span>
                    <button
                      type="button"
                      onClick={() => setMode("chat")}
                      className="text-[11px] font-semibold text-[#666666] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <input
                    type="text"
                    required
                    minLength={2}
                    placeholder="Full Name *"
                    value={cbName}
                    onChange={(e) => setCbName(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Mobile Number *"
                    value={cbMobile}
                    onChange={(e) => setCbMobile(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
                  />
                  <select
                    value={cbCourse}
                    onChange={(e) => setCbCourse(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E5E5] bg-white px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
                  >
                    {coursesList.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      required
                      min={getTodayIst()}
                      value={cbDate}
                      onChange={(e) => setCbDate(e.target.value)}
                      className="w-full rounded-xl border border-[#E5E5E5] px-2.5 py-2 text-xs focus:border-[#B90012] focus:outline-none"
                    />
                    <select
                      value={cbTime}
                      onChange={(e) => setCbTime(e.target.value)}
                      className="w-full rounded-xl border border-[#E5E5E5] bg-white px-2.5 py-2 text-xs focus:border-[#B90012] focus:outline-none"
                    >
                      <option>09:30 AM – 11:30 AM</option>
                      <option>11:30 AM – 02:00 PM</option>
                      <option>02:00 PM – 05:00 PM</option>
                      <option>05:00 PM – 08:00 PM</option>
                    </select>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Additional message (optional)"
                    value={cbMessage}
                    onChange={(e) => setCbMessage(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
                  />
                  <label className="flex items-start gap-2 text-[11px] text-[#666666] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={cbConsent}
                      onChange={(e) => setCbConsent(e.target.checked)}
                      className="mt-0.5 accent-[#B90012]"
                    />
                    <span>
                      I consent to Srikara Academy contacting me via phone or
                      email regarding my enquiry.
                    </span>
                  </label>
                  {cbError && (
                    <p className="text-[11px] font-semibold text-[#B90012]">
                      {cbError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={cbSubmitting}
                    className="w-full rounded-xl bg-[#B90012] py-2.5 text-xs font-bold text-white hover:bg-[#8F0010] disabled:opacity-60 cursor-pointer"
                  >
                    {cbSubmitting ? "Submitting..." : "Submit Callback Request →"}
                  </button>
                </form>
              )}

              {/* WORKFLOW 4: Send an Enquiry */}
              {mode === "enquiry" && (
                <form
                  onSubmit={submitEnquiry}
                  className="rounded-2xl border border-[#B90012]/25 bg-white p-4 shadow-sm space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#B90012]">
                      Send an Enquiry
                    </span>
                    <button
                      type="button"
                      onClick={() => setMode("chat")}
                      className="text-[11px] font-semibold text-[#666666] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <input
                    type="text"
                    required
                    minLength={2}
                    placeholder="Your Name *"
                    value={enqName}
                    onChange={(e) => setEnqName(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Mobile Number *"
                    value={enqMobile}
                    onChange={(e) => setEnqMobile(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={enqEmail}
                    onChange={(e) => setEnqEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
                  />
                  <select
                    value={enqCategory}
                    onChange={(e) => setEnqCategory(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E5E5] bg-white px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
                  >
                    {ENQUIRY_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <select
                    value={enqCourse}
                    onChange={(e) => setEnqCourse(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E5E5] bg-white px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
                  >
                    {coursesList.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                  <textarea
                    rows={2}
                    required
                    placeholder="Your message or question *"
                    value={enqMessage}
                    onChange={(e) => setEnqMessage(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
                  />
                  {enqError && (
                    <p className="text-[11px] font-semibold text-[#B90012]">
                      {enqError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={enqSubmitting}
                    className="w-full rounded-xl bg-[#B90012] py-2.5 text-xs font-bold text-white hover:bg-[#8F0010] disabled:opacity-60 cursor-pointer"
                  >
                    {enqSubmitting ? "Saving..." : "Submit Enquiry →"}
                  </button>
                </form>
              )}

              {/* Reschedule link when user has a booking */}
              {demoConfirmedRef && mode === "chat" && (
                <div className="flex justify-start">
                  <button
                    type="button"
                    onClick={() => setMode("demo")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-white px-3 py-1.5 text-[11px] font-bold text-[#111111] hover:border-[#B90012] cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                    <span>Change Demo Booking ({demoConfirmedRef})</span>
                  </button>
                </div>
              )}
            </div>

            {/* Footer Input */}
            <form
              onSubmit={handleSendChat}
              className="flex shrink-0 items-center gap-2 border-t border-[#E5E5E5] bg-white p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  lang === "ta"
                    ? "உங்கள் கேள்வியை தமிழில் அல்லது ஆங்கிலத்தில் கேளுங்கள்..."
                    : "Ask about courses, demos, or admissions..."
                }
                aria-label="Message Srikara AI Assistant"
                className="flex-1 rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] px-3.5 py-2.5 text-xs text-[#111111] placeholder:text-[#666666] focus:border-[#B90012] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={isTyping || !input.trim()}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B90012] text-white transition-colors hover:bg-[#8F0010] disabled:opacity-50 cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
