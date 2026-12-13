"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  BookOpen,
  Briefcase,
  FileText,
  FolderOpen,
  Globe,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import { SrikaraLogo } from "@/components/brand/SrikaraLogo";
import { JobAggregatorTab } from "@/components/admin/JobAggregatorTab";
import { Button } from "@/components/ui/Button";
import { Badge, Input, Select, Textarea } from "@/components/ui/Primitives";
import { slugify } from "@/lib/utils";
import type {
  AdminSessionUser,
  BlogPost,
  Course,
  CourseCategory,
  EnquiryItem,
  EnquiryStatus,
  MediaAssetItem,
  SeoMetaItem,
  SiteContentItem,
  SuccessStory,
  Testimonial,
} from "@/lib/types";

interface Permissions {
  label: string;
  canManageCourses: boolean;
  canManageBlogs: boolean;
  canManageStoriesAndTestimonials: boolean;
  canManageSiteContent: boolean;
  canManageMedia: boolean;
  canManageSeo: boolean;
  canManageEnquiries: boolean;
}

interface AdminDashboardClientProps {
  user: AdminSessionUser;
  permissions: Permissions;
  initialData: {
    categories: CourseCategory[];
    courses: Course[];
    blogs: BlogPost[];
    testimonials: Testimonial[];
    successStories: SuccessStory[];
    siteContent: SiteContentItem[];
    mediaAssets: MediaAssetItem[];
    seoMeta: SeoMetaItem[];
    enquiries: EnquiryItem[];
  };
}

type TabKey =
  | "overview"
  | "courses"
  | "categories"
  | "blogs"
  | "stories"
  | "testimonials"
  | "content"
  | "seo"
  | "enquiries"
  | "jobs";

export function AdminDashboardClient({
  user,
  permissions,
  initialData,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [tab, setTab] = React.useState<TabKey>("overview");
  const [toast, setToast] = React.useState<string | null>(null);

  const [categories, setCategories] = React.useState(initialData.categories);
  const [courses, setCourses] = React.useState(initialData.courses);
  const [blogs, setBlogs] = React.useState(initialData.blogs);
  const [stories, setStories] = React.useState(initialData.successStories);
  const [testimonials, setTestimonials] = React.useState(
    initialData.testimonials
  );
  const [siteContent, setSiteContent] = React.useState(initialData.siteContent);
  const [mediaAssets, setMediaAssets] = React.useState(initialData.mediaAssets);
  const [seoMeta, setSeoMeta] = React.useState(initialData.seoMeta);
  const [enquiries, setEnquiries] = React.useState(initialData.enquiries);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  // --- COURSE FORM STATE ---
  const [editingCourseId, setEditingCourseId] = React.useState<string | null>(null);
  const [courseTitle, setCourseTitle] = React.useState("");
  const [courseSlug, setCourseSlug] = React.useState("");
  const [courseCategorySlug, setCourseCategorySlug] = React.useState(
    categories[0]?.slug || "technology-software-development"
  );
  const [courseSubtitle, setCourseSubtitle] = React.useState("");
  const [courseShortDesc, setCourseShortDesc] = React.useState("");
  const [courseOverview, setCourseOverview] = React.useState("");
  const [courseLevel, setCourseLevel] =
    React.useState<Course["level"]>("Beginner to Intermediate");
  const [courseDuration, setCourseDuration] = React.useState("50 Hours (7 Chapters)");
  const [courseTools, setCourseTools] = React.useState("Java, Spring Boot, SQL");
  const [courseModuleTitle, setCourseModuleTitle] = React.useState("Core Foundation Module");
  const [courseModuleTopics, setCourseModuleTopics] = React.useState(
    "Core concepts\nHands-on practical labs\nCapstone review"
  );
  const [courseFeatured, setCourseFeatured] = React.useState(false);

  const loadCourseForEdit = (c: Course) => {
    setEditingCourseId(c.id);
    setCourseTitle(c.title);
    setCourseSlug(c.slug);
    setCourseCategorySlug(c.categorySlug);
    setCourseSubtitle(c.subtitle);
    setCourseShortDesc(c.shortDescription);
    setCourseOverview(c.overview);
    setCourseLevel(c.level);
    setCourseDuration(c.duration);
    setCourseTools(c.tools.join(", "));
    setCourseModuleTitle(c.modules[0]?.title || "Core Module");
    setCourseModuleTopics((c.modules[0]?.topics || []).join("\n"));
    setCourseFeatured(c.featured);
  };

  const resetCourseForm = () => {
    setEditingCourseId(null);
    setCourseTitle("");
    setCourseSlug("");
    setCourseSubtitle("");
    setCourseShortDesc("");
    setCourseOverview("");
    setCourseTools("Python, SQL, Git");
    setCourseModuleTitle("Core Foundation Module");
    setCourseModuleTopics("Core concepts\nPractical labs\nGuided project");
    setCourseFeatured(false);
  };

  const saveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    const cat = categories.find((c) => c.slug === courseCategorySlug);
    const payload = {
      id: editingCourseId || undefined,
      title: courseTitle,
      slug: courseSlug || slugify(courseTitle),
      subtitle: courseSubtitle || courseShortDesc,
      shortDescription: courseShortDesc,
      overview: courseOverview || courseShortDesc,
      categorySlug: courseCategorySlug,
      level: courseLevel,
      duration: courseDuration,
      durationGroup: "Standard (40–80 Hrs)" as const,
      trainingModes: ["CLASSROOM", "ONLINE", "HYBRID"] as const,
      featured: courseFeatured,
      published: true,
      image: cat?.image || "/images/cat-technology.jpg",
      eligibility: "Graduates, students, and career seekers.",
      certificationInfo: "Srikara Academy Course Completion Certificate.",
      learningObjectives: [
        "Master foundational concepts through daily practical labs",
        "Complete guided real-world assignments and portfolio projects",
      ],
      tools: courseTools
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      practicalAssignments: ["Weekly practical lab tasks and reviews"],
      projects: ["Guided Industry Capstone Project"],
      careerOpportunities: ["Industry Specialist Trainee"],
      faqs: [
        {
          question: "Is a free demo session available?",
          answer: "Yes, book a free demo session before enrolling.",
        },
      ],
      modules: [
        {
          title: courseModuleTitle,
          topics: courseModuleTopics
            .split("\n")
            .map((t) => t.trim())
            .filter(Boolean),
          sortOrder: 1,
        },
      ],
    };

    const res = await fetch("/api/admin/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) {
      notify(json.error || "Failed to save course.");
      return;
    }
    setCourses((prev) => {
      const idx = prev.findIndex((c) => c.id === json.course.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = json.course;
        return copy;
      }
      return [json.course, ...prev];
    });
    resetCourseForm();
    notify("Course saved to database.");
  };

  const removeCourse = async (id: string) => {
    const res = await fetch(`/api/admin/courses?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setCourses((prev) => prev.filter((c) => c.id !== id));
      notify("Course deleted.");
    }
  };

  // --- BLOG FORM STATE ---
  const [blogTitle, setBlogTitle] = React.useState("");
  const [blogCategory, setBlogCategory] = React.useState("Technology & Software");
  const [blogExcerpt, setBlogExcerpt] = React.useState("");
  const [blogContent, setBlogContent] = React.useState("");

  const saveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/blogs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: slugify(blogTitle),
        title: blogTitle,
        excerpt: blogExcerpt,
        content: blogContent,
        category: blogCategory,
        image: "/images/cat-technology.jpg",
        authorName: user.name,
        authorRole: permissions.label,
        readTime: "4 min read",
        featured: false,
        published: true,
      }),
    });
    const json = await res.json();
    if (res.ok) {
      setBlogs((prev) => [json.blog, ...prev]);
      setBlogTitle("");
      setBlogExcerpt("");
      setBlogContent("");
      notify("Blog article published.");
    } else {
      notify(json.error || "Unable to save article.");
    }
  };

  const removeBlog = async (id: string) => {
    const res = await fetch(`/api/admin/blogs?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setBlogs((prev) => prev.filter((b) => b.id !== id));
      notify("Article deleted.");
    }
  };

  // --- STORY FORM STATE ---
  const [storyName, setStoryName] = React.useState("");
  const [storyCourse, setStoryCourse] = React.useState("");
  const [storyBefore, setStoryBefore] = React.useState("");
  const [storyOutcome, setStoryOutcome] = React.useState("");
  const [storyQuote, setStoryQuote] = React.useState("");

  const saveStory = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/stories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: slugify(storyName),
        studentName: storyName,
        courseCompleted: storyCourse,
        previousStage: storyBefore,
        currentOutcome: storyOutcome,
        experienceQuote: storyQuote,
        verified: true,
        published: true,
        sortOrder: stories.length + 1,
      }),
    });
    const json = await res.json();
    if (res.ok) {
      setStories((prev) => [...prev, json.story]);
      setStoryName("");
      setStoryCourse("");
      setStoryBefore("");
      setStoryOutcome("");
      setStoryQuote("");
      notify("Success story added.");
    } else {
      notify(json.error || "Unable to add story.");
    }
  };

  // --- TESTIMONIAL FORM STATE ---
  const [testName, setTestName] = React.useState("");
  const [testCourse, setTestCourse] = React.useState("");
  const [testQuote, setTestQuote] = React.useState("");

  const saveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: testName,
        courseName: testCourse,
        quote: testQuote,
        published: true,
        sortOrder: testimonials.length + 1,
      }),
    });
    const json = await res.json();
    if (res.ok) {
      setTestimonials((prev) => [...prev, json.testimonial]);
      setTestName("");
      setTestCourse("");
      setTestQuote("");
      notify("Testimonial published.");
    } else {
      notify(json.error || "Unable to save testimonial.");
    }
  };

  // --- ENQUIRY STATUS, NOTES, ASSIGNMENT & FILTERS ---
  const [leadSearch, setLeadSearch] = React.useState("");
  const [leadTypeFilter, setLeadTypeFilter] = React.useState("ALL");
  const [leadStatusFilter, setLeadStatusFilter] = React.useState("ALL");
  const [draftNotes, setDraftNotes] = React.useState<Record<string, string>>({});
  const [draftAssigned, setDraftAssigned] = React.useState<Record<string, string>>({});

  const updateEnquiry = async (
    id: string,
    status: EnquiryStatus,
    notes?: string,
    assignedTo?: string
  ) => {
    const res = await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status, notes, assignedTo }),
    });
    const json = await res.json();
    if (res.ok) {
      setEnquiries((prev) =>
        prev.map((enq) => (enq.id === id ? json.enquiry : enq))
      );
      notify("Lead record updated.");
    } else {
      notify(json.error || "Unable to update lead.");
    }
  };

  const filteredEnquiries = React.useMemo(() => {
    const q = leadSearch.trim().toLowerCase();
    return enquiries.filter((enq) => {
      if (leadTypeFilter !== "ALL" && enq.type !== leadTypeFilter) return false;
      if (leadStatusFilter !== "ALL" && enq.status !== leadStatusFilter) return false;
      if (!q) return true;
      const hay = `${enq.referenceId || ""} ${enq.fullName} ${enq.mobileNumber} ${enq.email} ${enq.courseTitle || ""} ${enq.enquiryCategory || ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [enquiries, leadSearch, leadTypeFilter, leadStatusFilter]);

  const exportLeadsCsv = () => {
    const headers = [
      "Reference ID",
      "Type",
      "Category",
      "Full Name",
      "Mobile",
      "Email",
      "Course",
      "Preferred Date",
      "Preferred Slot",
      "Demo Mode",
      "Booking Status",
      "Lead Status",
      "Assigned To",
      "Notes",
      "Created At",
    ];
    const esc = (v?: string) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = filteredEnquiries.map((e) =>
      [
        esc(e.referenceId || e.id),
        esc(e.type),
        esc(e.enquiryCategory),
        esc(e.fullName),
        esc(e.mobileNumber),
        esc(e.email),
        esc(e.courseTitle),
        esc(e.preferredDate),
        esc(e.preferredSlot),
        esc(e.demoMode),
        esc(e.bookingStatus),
        esc(e.status),
        esc(e.assignedTo),
        esc(e.notes),
        esc(e.createdAt),
      ].join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `srikara-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Real computed lead analytics from stored records
  const totalLeadsCount = enquiries.length;
  const newLeadsCount = enquiries.filter(
    (e) => e.status === "New" || e.status === "NEW"
  ).length;
  const callbackCount = enquiries.filter(
    (e) => e.type === "CALLBACK_REQUEST"
  ).length;
  const demoBookingsCount = enquiries.filter(
    (e) => e.type === "DEMO_BOOKING"
  ).length;
  const confirmedDemosCount = enquiries.filter(
    (e) =>
      e.type === "DEMO_BOOKING" &&
      (e.status === "Demo Confirmed" || e.bookingStatus === "CONFIRMED")
  ).length;
  const enrolledLeadsCount = enquiries.filter(
    (e) => e.status === "Enrolled" || e.status === "ENROLLED"
  ).length;
  const conversionRate =
    totalLeadsCount > 0
      ? ((enrolledLeadsCount / totalLeadsCount) * 100).toFixed(1)
      : "0.0";

  // --- SITE CONTENT ---
  const saveContentKey = async (key: string, value: string) => {
    const res = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "siteContent", key, value }),
    });
    if (res.ok) {
      notify("Website content updated.");
    }
  };

  // --- SEO META ---
  const [seoRoute, setSeoRoute] = React.useState("/");
  const [seoTitle, setSeoTitle] = React.useState("");
  const [seoDesc, setSeoDesc] = React.useState("");

  const saveSeo = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "seo",
        route: seoRoute,
        title: seoTitle,
        description: seoDesc,
        canonicalPath: seoRoute,
      }),
    });
    const json = await res.json();
    if (res.ok) {
      setSeoMeta((prev) => {
        const idx = prev.findIndex((s) => s.route === json.seo.route);
        if (idx >= 0) {
          const copy = [...prev];
          copy[idx] = json.seo;
          return copy;
        }
        return [...prev, json.seo];
      });
      notify("SEO metadata updated.");
    }
  };

  // --- MEDIA ASSET ---
  const [mediaTitle, setMediaTitle] = React.useState("");
  const [mediaUrl, setMediaUrl] = React.useState("");
  const [mediaAlt, setMediaAlt] = React.useState("");

  const addMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "media",
        title: mediaTitle,
        url: mediaUrl,
        altText: mediaAlt,
        category: "Custom",
      }),
    });
    const json = await res.json();
    if (res.ok) {
      setMediaAssets((prev) => [json.media, ...prev]);
      setMediaTitle("");
      setMediaUrl("");
      setMediaAlt("");
      notify("Media asset registered.");
    }
  };

  const navItems: {
    key: TabKey;
    label: string;
    icon: React.ElementType;
    allowed: boolean;
  }[] = [
      { key: "overview", label: "Overview", icon: LayoutDashboard, allowed: true },
      {
        key: "enquiries",
        label: `Enquiries (${enquiries.length})`,
        icon: Inbox,
        allowed: permissions.canManageEnquiries,
      },
      {
        key: "jobs",
        label: "Job Aggregator",
        icon: Briefcase,
        allowed: true,
      },
      {
        key: "courses",
        label: `Courses & Syllabus (${courses.length})`,
        icon: BookOpen,
        allowed: permissions.canManageCourses,
      },
      {
        key: "categories",
        label: `Categories (${categories.length})`,
        icon: FolderOpen,
        allowed: permissions.canManageCourses,
      },
      {
        key: "blogs",
        label: `Blogs (${blogs.length})`,
        icon: FileText,
        allowed: permissions.canManageBlogs,
      },
      {
        key: "stories",
        label: `Success Stories (${stories.length})`,
        icon: Award,
        allowed: permissions.canManageStoriesAndTestimonials,
      },
      {
        key: "testimonials",
        label: `Testimonials (${testimonials.length})`,
        icon: MessageSquareQuote,
        allowed: permissions.canManageStoriesAndTestimonials,
      },
      {
        key: "content",
        label: "Site Content & Media",
        icon: ImageIcon,
        allowed: permissions.canManageSiteContent || permissions.canManageMedia,
      },
      {
        key: "seo",
        label: "SEO Metadata",
        icon: Globe,
        allowed: permissions.canManageSeo,
      },
    ];

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-72 shrink-0 bg-[#111111] text-white flex flex-col justify-between p-5">
        <div className="space-y-6">
          <div className="flex items-center justify-between lg:block space-y-3">
            <SrikaraLogo variant="footer" />
            <div className="rounded-xl border border-white/10 bg-[#292929] p-3 text-xs">
              <p className="font-bold text-white">{user.name}</p>
              <p className="text-[#F2B400] font-semibold mt-0.5">
                {permissions.label}
              </p>
              <p className="text-white/60 truncate mt-0.5">{user.email}</p>
            </div>
          </div>

          <nav aria-label="CMS Navigation" className="space-y-1">
            {navItems
              .filter((item) => item.allowed)
              .map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setTab(item.key)}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${tab === item.key
                        ? "bg-[#B90012] text-white font-semibold"
                        : "text-white/75 hover:bg-white/10 hover:text-white"
                      }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
          </nav>
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 space-y-2">
          <Link
            href="/"
            className="flex w-full items-center justify-center rounded-lg border border-white/20 py-2 text-xs font-semibold text-white hover:bg-white/10"
          >
            View Live Website →
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#292929] py-2 text-xs font-semibold text-white/85 hover:text-white cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-5 md:p-8 overflow-x-hidden">
        {toast && (
          <div
            role="status"
            className="mb-5 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900"
          >
            {toast}
          </div>
        )}

        {tab === "overview" && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-[#111111]">
                Academy CMS Overview
              </h1>
              <p className="text-sm text-[#666666]">
                Signed in as{" "}
                <strong className="text-[#111111]">{permissions.label}</strong>.
                Modules available in your navigation reflect your role
                permissions.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-[#E5E5E5] bg-white p-5">
                <p className="text-xs font-semibold uppercase text-[#666666]">
                  Total Enquiries
                </p>
                <p className="mt-2 text-3xl font-extrabold text-[#111111]">
                  {permissions.canManageEnquiries ? totalLeadsCount : "Restricted"}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E5E5] bg-white p-5">
                <p className="text-xs font-semibold uppercase text-[#666666]">
                  New Leads
                </p>
                <p className="mt-2 text-3xl font-extrabold text-[#B90012]">
                  {permissions.canManageEnquiries ? newLeadsCount : "Restricted"}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E5E5] bg-white p-5">
                <p className="text-xs font-semibold uppercase text-[#666666]">
                  Callback Requests
                </p>
                <p className="mt-2 text-3xl font-extrabold text-[#111111]">
                  {permissions.canManageEnquiries ? callbackCount : "Restricted"}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E5E5] bg-white p-5">
                <p className="text-xs font-semibold uppercase text-[#666666]">
                  Demo Bookings
                </p>
                <p className="mt-2 text-3xl font-extrabold text-[#111111]">
                  {permissions.canManageEnquiries ? demoBookingsCount : "Restricted"}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E5E5] bg-white p-5">
                <p className="text-xs font-semibold uppercase text-[#666666]">
                  Confirmed Demos
                </p>
                <p className="mt-2 text-3xl font-extrabold text-emerald-700">
                  {permissions.canManageEnquiries ? confirmedDemosCount : "Restricted"}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E5E5] bg-white p-5">
                <p className="text-xs font-semibold uppercase text-[#666666]">
                  Enquiry Conversion Rate
                </p>
                <p className="mt-2 text-3xl font-extrabold text-[#111111]">
                  {permissions.canManageEnquiries ? `${conversionRate}%` : "Restricted"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#E5E5E5] bg-white p-4">
                <p className="text-xs font-semibold uppercase text-[#666666]">
                  Published Courses
                </p>
                <p className="mt-1 text-2xl font-extrabold text-[#111111]">
                  {courses.length}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E5E5] bg-white p-4">
                <p className="text-xs font-semibold uppercase text-[#666666]">
                  Course Categories
                </p>
                <p className="mt-1 text-2xl font-extrabold text-[#111111]">
                  {categories.length}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E5E5] bg-white p-4">
                <p className="text-xs font-semibold uppercase text-[#666666]">
                  Blog Articles
                </p>
                <p className="mt-1 text-2xl font-extrabold text-[#111111]">
                  {blogs.length}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* COURSES & SYLLABUS */}
        {tab === "courses" && permissions.canManageCourses && (
          <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
            <form
              onSubmit={saveCourse}
              className="xl:col-span-5 rounded-2xl border border-[#E5E5E5] bg-white p-6 space-y-4 h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#111111]">
                  {editingCourseId ? "Edit Course & Syllabus" : "Add New Course"}
                </h2>
                {editingCourseId && (
                  <button
                    type="button"
                    onClick={resetCourseForm}
                    className="text-xs font-semibold text-[#B90012] hover:underline cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-[#292929]">
                  Course Title *
                </label>
                <Input
                  required
                  value={courseTitle}
                  onChange={(e) => {
                    setCourseTitle(e.target.value);
                    if (!editingCourseId) setCourseSlug(slugify(e.target.value));
                  }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#292929]">
                    URL Slug *
                  </label>
                  <Input
                    required
                    value={courseSlug}
                    onChange={(e) => setCourseSlug(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#292929]">
                    Category *
                  </label>
                  <Select
                    value={courseCategorySlug}
                    onChange={(e) => setCourseCategorySlug(e.target.value)}
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.slug}>
                        {cat.shortName}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#292929]">
                    Level
                  </label>
                  <Select
                    value={courseLevel}
                    onChange={(e) =>
                      setCourseLevel(e.target.value as Course["level"])
                    }
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Beginner to Intermediate">
                      Beginner to Intermediate
                    </option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="All Levels">All Levels</option>
                  </Select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#292929]">
                    Duration
                  </label>
                  <Input
                    required
                    value={courseDuration}
                    onChange={(e) => setCourseDuration(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#292929]">
                  Short Description *
                </label>
                <Textarea
                  required
                  value={courseShortDesc}
                  onChange={(e) => setCourseShortDesc(e.target.value)}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#292929]">
                  Tools (comma-separated)
                </label>
                <Input
                  value={courseTools}
                  onChange={(e) => setCourseTools(e.target.value)}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#292929]">
                  Primary Syllabus Module Title
                </label>
                <Input
                  value={courseModuleTitle}
                  onChange={(e) => setCourseModuleTitle(e.target.value)}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#292929]">
                  Syllabus Topics (one per line)
                </label>
                <Textarea
                  value={courseModuleTopics}
                  onChange={(e) => setCourseModuleTopics(e.target.value)}
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold text-[#111111]">
                <input
                  type="checkbox"
                  checked={courseFeatured}
                  onChange={(e) => setCourseFeatured(e.target.checked)}
                  className="accent-[#B90012]"
                />
                Feature on Homepage
              </label>

              <Button type="submit" variant="primary" className="w-full">
                <Save className="h-4 w-4" />
                <span>{editingCourseId ? "Update Course" : "Create Course"}</span>
              </Button>
            </form>

            <div className="xl:col-span-7 space-y-3">
              {courses.map((c) => (
                <div
                  key={c.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[#E5E5E5] bg-white p-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-[#111111]">
                        {c.title}
                      </h3>
                      {c.featured && <Badge variant="gold">Featured</Badge>}
                    </div>
                    <p className="text-xs text-[#666666] mt-0.5">
                      /courses/{c.slug} · {c.duration} · {c.level}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => loadCourseForEdit(c)}
                    >
                      Edit
                    </Button>
                    <button
                      type="button"
                      aria-label={`Delete ${c.title}`}
                      onClick={() => removeCourse(c.id)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E5E5] text-[#B90012] hover:bg-[#B90012]/10 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CATEGORIES */}
        {tab === "categories" && permissions.canManageCourses && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-[#111111]">
              Course Categories
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-2xl border border-[#E5E5E5] bg-white p-5 space-y-3"
                >
                  <Input
                    value={cat.name}
                    onChange={(e) =>
                      setCategories((prev) =>
                        prev.map((c) =>
                          c.id === cat.id ? { ...c, name: e.target.value } : c
                        )
                      )
                    }
                  />
                  <Textarea
                    value={cat.description}
                    onChange={(e) =>
                      setCategories((prev) =>
                        prev.map((c) =>
                          c.id === cat.id
                            ? { ...c, description: e.target.value }
                            : c
                        )
                      )
                    }
                  />
                  <Button
                    type="button"
                    size="sm"
                    onClick={async () => {
                      const res = await fetch("/api/admin/categories", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(cat),
                      });
                      if (res.ok) notify("Category updated.");
                    }}
                  >
                    Save Category
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BLOGS */}
        {tab === "blogs" && permissions.canManageBlogs && (
          <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
            <form
              onSubmit={saveBlog}
              className="xl:col-span-5 rounded-2xl border border-[#E5E5E5] bg-white p-6 space-y-4 h-fit"
            >
              <h2 className="text-lg font-bold text-[#111111]">
                Publish New Article
              </h2>
              <Input
                required
                placeholder="Article Title"
                value={blogTitle}
                onChange={(e) => setBlogTitle(e.target.value)}
              />
              <Input
                required
                placeholder="Category (e.g., Artificial Intelligence)"
                value={blogCategory}
                onChange={(e) => setBlogCategory(e.target.value)}
              />
              <Textarea
                required
                placeholder="Short Excerpt"
                value={blogExcerpt}
                onChange={(e) => setBlogExcerpt(e.target.value)}
              />
              <Textarea
                required
                placeholder="Article Content (use ### for headings)"
                className="min-h-[160px]"
                value={blogContent}
                onChange={(e) => setBlogContent(e.target.value)}
              />
              <Button type="submit" variant="primary" className="w-full">
                <Plus className="h-4 w-4" />
                <span>Publish Article</span>
              </Button>
            </form>

            <div className="xl:col-span-7 space-y-3">
              {blogs.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-[#E5E5E5] bg-white p-4"
                >
                  <div>
                    <h3 className="text-sm font-bold text-[#111111]">
                      {b.title}
                    </h3>
                    <p className="text-xs text-[#666666]">
                      {b.category} · {b.publishedAt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeBlog(b.id)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E5E5] text-[#B90012] hover:bg-[#B90012]/10 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SUCCESS STORIES */}
        {tab === "stories" && permissions.canManageStoriesAndTestimonials && (
          <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
            <form
              onSubmit={saveStory}
              className="xl:col-span-5 rounded-2xl border border-[#E5E5E5] bg-white p-6 space-y-4 h-fit"
            >
              <h2 className="text-lg font-bold text-[#111111]">
                Add Verified Success Story
              </h2>
              <Input
                required
                placeholder="Student Name"
                value={storyName}
                onChange={(e) => setStoryName(e.target.value)}
              />
              <Input
                required
                placeholder="Course Completed"
                value={storyCourse}
                onChange={(e) => setStoryCourse(e.target.value)}
              />
              <Input
                required
                placeholder="Starting Background"
                value={storyBefore}
                onChange={(e) => setStoryBefore(e.target.value)}
              />
              <Input
                required
                placeholder="Verified Role / Career Outcome"
                value={storyOutcome}
                onChange={(e) => setStoryOutcome(e.target.value)}
              />
              <Textarea
                required
                placeholder="Approved Experience Quote"
                value={storyQuote}
                onChange={(e) => setStoryQuote(e.target.value)}
              />
              <Button type="submit" variant="primary" className="w-full">
                Add Success Story
              </Button>
            </form>

            <div className="xl:col-span-7 space-y-3">
              {stories.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-[#E5E5E5] bg-white p-4"
                >
                  <div>
                    <h3 className="text-sm font-bold text-[#111111]">
                      {s.studentName} — {s.currentOutcome}
                    </h3>
                    <p className="text-xs text-[#666666]">
                      {s.courseCompleted} · From: {s.previousStage}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      const res = await fetch(
                        `/api/admin/stories?id=${encodeURIComponent(s.id)}`,
                        { method: "DELETE" }
                      );
                      if (res.ok) {
                        setStories((prev) => prev.filter((x) => x.id !== s.id));
                        notify("Story removed.");
                      }
                    }}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E5E5] text-[#B90012] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TESTIMONIALS */}
        {tab === "testimonials" && permissions.canManageStoriesAndTestimonials && (
          <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
            <form
              onSubmit={saveTestimonial}
              className="xl:col-span-5 rounded-2xl border border-[#E5E5E5] bg-white p-6 space-y-4 h-fit"
            >
              <h2 className="text-lg font-bold text-[#111111]">
                Add Student Testimonial
              </h2>
              <Input
                required
                placeholder="Learner Name"
                value={testName}
                onChange={(e) => setTestName(e.target.value)}
              />
              <Input
                required
                placeholder="Course Completed"
                value={testCourse}
                onChange={(e) => setTestCourse(e.target.value)}
              />
              <Textarea
                required
                placeholder="Verified Testimonial Quote"
                value={testQuote}
                onChange={(e) => setTestQuote(e.target.value)}
              />
              <Button type="submit" variant="primary" className="w-full">
                Save Testimonial
              </Button>
            </form>

            <div className="xl:col-span-7 space-y-3">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-[#E5E5E5] bg-white p-4"
                >
                  <div>
                    <h3 className="text-sm font-bold text-[#111111]">
                      {t.name} ({t.courseName})
                    </h3>
                    <p className="mt-1 text-xs text-[#666666]">{t.quote}</p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      const res = await fetch(
                        `/api/admin/testimonials?id=${encodeURIComponent(t.id)}`,
                        { method: "DELETE" }
                      );
                      if (res.ok) {
                        setTestimonials((prev) =>
                          prev.filter((x) => x.id !== t.id)
                        );
                        notify("Testimonial deleted.");
                      }
                    }}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5E5E5] text-[#B90012] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* WEBSITE CONTENT & MEDIA */}
        {tab === "content" &&
          (permissions.canManageSiteContent || permissions.canManageMedia) && (
            <div className="space-y-8">
              {permissions.canManageSiteContent && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-[#111111]">
                    Website Content Blocks
                  </h2>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {siteContent.map((item) => (
                      <div
                        key={item.key}
                        className="rounded-2xl border border-[#E5E5E5] bg-white p-5 space-y-3"
                      >
                        <div>
                          <p className="text-xs font-bold uppercase text-[#B90012]">
                            {item.section}
                          </p>
                          <p className="text-sm font-bold text-[#111111]">
                            {item.label}
                          </p>
                        </div>
                        <Textarea
                          value={item.value}
                          onChange={(e) =>
                            setSiteContent((prev) =>
                              prev.map((sc) =>
                                sc.key === item.key
                                  ? { ...sc, value: e.target.value }
                                  : sc
                              )
                            )
                          }
                        />
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => saveContentKey(item.key, item.value)}
                        >
                          Save Content
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {permissions.canManageMedia && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-[#111111]">
                    Media Library
                  </h2>
                  <form
                    onSubmit={addMedia}
                    className="grid grid-cols-1 gap-3 md:grid-cols-4 rounded-2xl border border-[#E5E5E5] bg-white p-4"
                  >
                    <Input
                      required
                      placeholder="Title"
                      value={mediaTitle}
                      onChange={(e) => setMediaTitle(e.target.value)}
                    />
                    <Input
                      required
                      placeholder="Image path (e.g. /images/facility-lab.jpg)"
                      value={mediaUrl}
                      onChange={(e) => setMediaUrl(e.target.value)}
                    />
                    <Input
                      required
                      placeholder="Alt text"
                      value={mediaAlt}
                      onChange={(e) => setMediaAlt(e.target.value)}
                    />
                    <Button type="submit" variant="primary">
                      Register Asset
                    </Button>
                  </form>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {mediaAssets.map((m) => (
                      <div
                        key={m.id}
                        className="rounded-xl border border-[#E5E5E5] bg-white p-3.5 text-xs space-y-1"
                      >
                        <p className="font-bold text-[#111111]">{m.title}</p>
                        <p className="text-[#B90012] font-mono">{m.url}</p>
                        <p className="text-[#666666]">{m.altText}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

        {/* SEO METADATA */}
        {tab === "seo" && permissions.canManageSeo && (
          <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
            <form
              onSubmit={saveSeo}
              className="xl:col-span-5 rounded-2xl border border-[#E5E5E5] bg-white p-6 space-y-4 h-fit"
            >
              <h2 className="text-lg font-bold text-[#111111]">
                Update Page SEO Metadata
              </h2>
              <Input
                required
                placeholder="Route (e.g. /about)"
                value={seoRoute}
                onChange={(e) => setSeoRoute(e.target.value)}
              />
              <Input
                required
                placeholder="Meta Title"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
              />
              <Textarea
                required
                placeholder="Meta Description"
                value={seoDesc}
                onChange={(e) => setSeoDesc(e.target.value)}
              />
              <Button type="submit" variant="primary" className="w-full">
                Save SEO Metadata
              </Button>
            </form>

            <div className="xl:col-span-7 space-y-3">
              {seoMeta.map((s) => (
                <div
                  key={s.id}
                  className="rounded-2xl border border-[#E5E5E5] bg-white p-4 space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#B90012]">
                      {s.route}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSeoRoute(s.route);
                        setSeoTitle(s.title);
                        setSeoDesc(s.description);
                      }}
                      className="text-xs font-semibold text-[#111111] hover:underline cursor-pointer"
                    >
                      Load into Editor
                    </button>
                  </div>
                  <p className="text-sm font-bold text-[#111111]">{s.title}</p>
                  <p className="text-xs text-[#666666]">{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ENQUIRIES & LEAD MANAGEMENT */}
        {tab === "enquiries" && permissions.canManageEnquiries && (
          <div className="space-y-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#111111]">
                  Leads, Callbacks &amp; Demo Bookings
                </h2>
                <p className="text-xs text-[#666666]">
                  Showing {filteredEnquiries.length} of {enquiries.length} stored records
                </p>
              </div>

              <Button type="button" variant="primary" onClick={exportLeadsCsv}>
                Export Leads to CSV
              </Button>
            </div>

            {/* Search & Filters */}
            <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[#E5E5E5] bg-white p-4 md:grid-cols-3">
              <Input
                placeholder="Search name, mobile, email, ref ID, course..."
                value={leadSearch}
                onChange={(e) => setLeadSearch(e.target.value)}
              />
              <Select
                aria-label="Filter by lead type"
                value={leadTypeFilter}
                onChange={(e) => setLeadTypeFilter(e.target.value)}
              >
                <option value="ALL">All Lead Types</option>
                <option value="COURSE_ENQUIRY">Course Enquiries</option>
                <option value="CALLBACK_REQUEST">Callback Requests</option>
                <option value="DEMO_BOOKING">Demo Bookings</option>
                <option value="CORPORATE_TRAINING">Corporate Training</option>
                <option value="COLLEGE_PARTNERSHIP">College Partnerships</option>
                <option value="GENERAL_CONTACT">General Contact</option>
              </Select>
              <Select
                aria-label="Filter by lead status"
                value={leadStatusFilter}
                onChange={(e) => setLeadStatusFilter(e.target.value)}
              >
                <option value="ALL">All Lead Statuses</option>
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Demo Requested">Demo Requested</option>
                <option value="Demo Confirmed">Demo Confirmed</option>
                <option value="Interested">Interested</option>
                <option value="Follow-up Required">Follow-up Required</option>
                <option value="Enrolled">Enrolled</option>
                <option value="Not Interested">Not Interested</option>
              </Select>
            </div>

            <div className="space-y-3">
              {filteredEnquiries.map((enq) => {
                const noteVal = draftNotes[enq.id] ?? enq.notes ?? "";
                const assignedVal =
                  draftAssigned[enq.id] ?? enq.assignedTo ?? "";

                return (
                  <div
                    key={enq.id}
                    className="rounded-2xl border border-[#E5E5E5] bg-white p-5 space-y-4"
                  >
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-base font-bold text-[#111111]">
                            {enq.fullName}
                          </span>
                          {enq.referenceId && (
                            <span className="rounded-md bg-[#111111] px-2 py-0.5 font-mono text-[11px] font-bold text-[#F2B400]">
                              {enq.referenceId}
                            </span>
                          )}
                          <Badge variant="crimson">{enq.type}</Badge>
                          <Badge variant="default">{enq.status}</Badge>
                          {enq.bookingStatus && (
                            <Badge variant="gold">
                              Booking: {enq.bookingStatus}
                            </Badge>
                          )}
                        </div>

                        <p className="text-xs text-[#292929]">
                          {enq.mobileNumber}
                          {enq.email ? ` · ${enq.email}` : ""}
                          {enq.enquiryCategory ? ` · Category: ${enq.enquiryCategory}` : ""}
                          {enq.trainingMode ? ` · ${enq.trainingMode}` : ""}
                        </p>

                        {enq.courseTitle && (
                          <p className="text-xs font-semibold text-[#B90012]">
                            Course: {enq.courseTitle}
                          </p>
                        )}

                        {(enq.preferredDate || enq.preferredSlot) && (
                          <p className="text-xs font-semibold text-[#111111]">
                            Scheduled Slot: {enq.preferredDate || "TBD"} ·{" "}
                            {enq.preferredSlot || "TBD"}
                            {enq.demoMode ? ` (${enq.demoMode})` : ""}
                          </p>
                        )}

                        {enq.message && (
                          <p className="text-xs text-[#666666]">
                            Message: &ldquo;{enq.message}&rdquo;
                          </p>
                        )}

                        {enq.conversationSummary && (
                          <details className="pt-1 text-xs text-[#666666]">
                            <summary className="cursor-pointer font-semibold text-[#111111]">
                              View Chatbot Conversation Summary
                            </summary>
                            <p className="mt-1 rounded-xl bg-[#F5F5F5] p-2.5 text-[11px] leading-relaxed">
                              {enq.conversationSummary}
                            </p>
                          </details>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <Select
                          aria-label={`Status for ${enq.fullName}`}
                          value={enq.status}
                          onChange={(e) =>
                            updateEnquiry(
                              enq.id,
                              e.target.value as EnquiryStatus,
                              noteVal,
                              assignedVal
                            )
                          }
                          className="w-44"
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Demo Requested">Demo Requested</option>
                          <option value="Demo Confirmed">Demo Confirmed</option>
                          <option value="Interested">Interested</option>
                          <option value="Follow-up Required">
                            Follow-up Required
                          </option>
                          <option value="Enrolled">Enrolled</option>
                          <option value="Not Interested">Not Interested</option>
                        </Select>
                      </div>
                    </div>

                    {/* Staff Assignment & Internal Notes */}
                    <div className="grid grid-cols-1 gap-3 border-t border-[#F0F0F0] pt-3 md:grid-cols-12 md:items-center">
                      <div className="md:col-span-4">
                        <Input
                          placeholder="Assign staff (e.g. Admissions Lead)"
                          value={assignedVal}
                          onChange={(e) =>
                            setDraftAssigned((prev) => ({
                              ...prev,
                              [enq.id]: e.target.value,
                            }))
                          }
                        />
                      </div>
                      <div className="md:col-span-6">
                        <Input
                          placeholder="Internal follow-up notes..."
                          value={noteVal}
                          onChange={(e) =>
                            setDraftNotes((prev) => ({
                              ...prev,
                              [enq.id]: e.target.value,
                            }))
                          }
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Button
                          type="button"
                          variant="secondary"
                          className="w-full"
                          onClick={() =>
                            updateEnquiry(
                              enq.id,
                              enq.status,
                              noteVal,
                              assignedVal
                            )
                          }
                        >
                          <Save className="h-3.5 w-3.5" />
                          <span>Save</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredEnquiries.length === 0 && (
                <div className="rounded-2xl border border-[#E5E5E5] bg-white p-8 text-center text-sm text-[#666666]">
                  No leads match the current search or filter criteria.
                </div>
              )}
            </div>
          </div>
        )}

        {tab === "jobs" && <JobAggregatorTab />}
      </div>
    </div>
  );
}
