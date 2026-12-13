export type AdminRole =
  | "SUPER_ADMIN"
  | "CONTENT_MANAGER"
  | "ADMISSIONS_MANAGER"
  | "MARKETING_MANAGER";

export type TrainingMode = "CLASSROOM" | "ONLINE" | "HYBRID";

export type EnquiryType =
  | "COURSE_ENQUIRY"
  | "DEMO_BOOKING"
  | "CALLBACK_REQUEST"
  | "CORPORATE_TRAINING"
  | "COLLEGE_PARTNERSHIP"
  | "GENERAL_CONTACT";

export type EnquiryStatus =
  | "New"
  | "Contacted"
  | "Demo Requested"
  | "Demo Confirmed"
  | "Interested"
  | "Follow-up Required"
  | "Enrolled"
  | "Not Interested"
  | "NEW"
  | "CONTACTED"
  | "COUNSELLED"
  | "ENROLLED"
  | "ARCHIVED";

export interface CourseCategory {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  heroSummary: string;
  image: string;
  sortOrder: number;
}

export interface CourseModule {
  id: string;
  title: string;
  topics: string[];
  sortOrder: number;
}

export interface CourseFaq {
  question: string;
  answer: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  overview: string;
  categoryId: string;
  categorySlug: string;
  level: "Beginner" | "Beginner to Intermediate" | "Intermediate" | "All Levels";
  duration: string;
  durationGroup: "Short-Term (Under 40 Hrs)" | "Standard (40–80 Hrs)" | "Mastery (100+ Hrs)";
  stats?: {
    chapters: string;
    hours: string;
    assessment: string;
    videos?: string;
  };
  trainingModes: TrainingMode[];
  featured: boolean;
  published: boolean;
  image: string;
  eligibility: string;
  certificationInfo: string;
  learningObjectives: string[];
  tools: string[];
  practicalAssignments: string[];
  projects: string[];
  careerOpportunities: string[];
  faqs: CourseFaq[];
  modules: CourseModule[];
  sortOrder: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  authorName: string;
  authorRole: string;
  readTime: string;
  featured: boolean;
  published: boolean;
  publishedAt: string;
  seoTitle?: string;
  seoDesc?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  courseName: string;
  quote: string;
  roleOrNote?: string;
  published: boolean;
  sortOrder: number;
}

export interface SuccessStory {
  id: string;
  slug: string;
  studentName: string;
  courseCompleted: string;
  trackTitle?: string;
  trackSubtitle?: string;
  skills?: string[];
  ctcLabel?: string;
  previousStage: string;
  currentOutcome: string;
  experienceQuote: string;
  image?: string;
  verified: boolean;
  published: boolean;
  sortOrder: number;
}

export interface SiteContentItem {
  id: string;
  key: string;
  section: string;
  label: string;
  value: string;
  updatedAt: string;
}

export interface MediaAssetItem {
  id: string;
  title: string;
  url: string;
  altText: string;
  category: string;
}

export interface SeoMetaItem {
  id: string;
  route: string;
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
}

export interface EnquiryItem {
  id: string;
  referenceId?: string;
  type: EnquiryType;
  enquiryCategory?: string;
  fullName: string;
  mobileNumber: string;
  email: string;
  courseSlug?: string;
  courseTitle?: string;
  trainingMode?: string;
  preferredDate?: string;
  preferredSlot?: string;
  demoMode?: "Online" | "In-Person (Coimbatore)";
  bookingStatus?: "REQUESTED" | "CONFIRMED" | "RESCHEDULED" | "CANCELLED";
  calendarProvider?: "google_calendar" | "calendly" | "manual_request";
  calendarEventId?: string;
  organization?: string;
  message?: string;
  conversationSummary?: string;
  assignedTo?: string;
  consent: boolean;
  status: EnquiryStatus;
  notes?: string;
  crmSynced: boolean;
  sourcePage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminUserRecord {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  passwordHash: string;
  active: boolean;
}

export interface AdminSessionUser {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
}

export interface AcademyDatabase {
  categories: CourseCategory[];
  courses: Course[];
  blogs: BlogPost[];
  testimonials: Testimonial[];
  successStories: SuccessStory[];
  siteContent: SiteContentItem[];
  mediaAssets: MediaAssetItem[];
  seoMeta: SeoMetaItem[];
  enquiries: EnquiryItem[];
  adminUsers: AdminUserRecord[];
}
