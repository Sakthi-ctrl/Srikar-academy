import { z } from "zod";

export const enquirySchema = z.object({
  type: z.enum([
    "COURSE_ENQUIRY",
    "DEMO_BOOKING",
    "CALLBACK_REQUEST",
    "CORPORATE_TRAINING",
    "COLLEGE_PARTNERSHIP",
    "GENERAL_CONTACT",
  ]),
  enquiryCategory: z.string().trim().max(80).optional().or(z.literal("")),
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be under 100 characters."),
  mobileNumber: z
    .string()
    .trim()
    .regex(
      /^[+]?[\d\s\-()]{10,16}$/,
      "Please enter a valid 10-digit mobile number."
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(140)
    .optional()
    .or(z.literal("")),
  courseSlug: z.string().trim().optional().or(z.literal("")),
  courseTitle: z.string().trim().optional().or(z.literal("")),
  trainingMode: z
    .enum(["Classroom (Coimbatore)", "Live Online", "Hybrid", "Corporate / On-Site", "Institutional Workshop"])
    .optional()
    .or(z.literal("")),
  preferredDate: z.string().trim().max(20).optional().or(z.literal("")),
  preferredSlot: z.string().trim().max(60).optional().or(z.literal("")),
  demoMode: z.enum(["Online", "In-Person (Coimbatore)"]).optional(),
  conversationSummary: z.string().trim().max(2000).optional().or(z.literal("")),
  organization: z.string().trim().max(150).optional().or(z.literal("")),
  message: z.string().trim().max(1500).optional().or(z.literal("")),
  consent: z.boolean().refine((v) => v === true, {
    message: "Please provide consent so our academic team can contact you.",
  }),
  sourcePage: z.string().trim().max(200).optional(),
  // Honeypot anti-spam field — must remain empty
  website: z.string().max(0, "Spam detected.").optional().or(z.literal("")),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

export const courseInputSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(3).max(160),
  slug: z.string().trim().min(2).max(160),
  subtitle: z.string().trim().min(3).max(240),
  shortDescription: z.string().trim().min(10).max(500),
  overview: z.string().trim().min(10),
  categorySlug: z.string().trim().min(2),
  level: z.enum([
    "Beginner",
    "Beginner to Intermediate",
    "Intermediate",
    "All Levels",
  ]),
  duration: z.string().trim().min(2).max(80),
  durationGroup: z.enum([
    "Short-Term (Under 40 Hrs)",
    "Standard (40–80 Hrs)",
    "Mastery (100+ Hrs)",
  ]),
  trainingModes: z
    .array(z.enum(["CLASSROOM", "ONLINE", "HYBRID"]))
    .min(1),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  image: z.string().trim().min(1),
  eligibility: z.string().trim().min(2),
  certificationInfo: z.string().trim().min(2),
  learningObjectives: z.array(z.string().trim().min(2)).min(1),
  tools: z.array(z.string().trim().min(1)).min(1),
  practicalAssignments: z.array(z.string().trim().min(2)).default([]),
  projects: z.array(z.string().trim().min(2)).default([]),
  careerOpportunities: z.array(z.string().trim().min(2)).default([]),
  faqs: z
    .array(
      z.object({
        question: z.string().trim().min(3),
        answer: z.string().trim().min(3),
      })
    )
    .default([]),
  modules: z
    .array(
      z.object({
        id: z.string().optional(),
        title: z.string().trim().min(2),
        topics: z.array(z.string().trim().min(1)).min(1),
        sortOrder: z.number().int().default(0),
      })
    )
    .min(1),
});

export const categoryInputSchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().min(2).max(120),
  name: z.string().trim().min(2).max(120),
  shortName: z.string().trim().min(2).max(80),
  description: z.string().trim().min(10).max(400),
  heroSummary: z.string().trim().min(10).max(600),
  image: z.string().trim().min(1),
  sortOrder: z.number().int().default(0),
});

export const blogInputSchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().min(2).max(160),
  title: z.string().trim().min(4).max(180),
  excerpt: z.string().trim().min(10).max(500),
  content: z.string().trim().min(20),
  category: z.string().trim().min(2).max(80),
  image: z.string().trim().min(1),
  authorName: z.string().trim().min(2).max(80),
  authorRole: z.string().trim().min(2).max(80),
  readTime: z.string().trim().min(2).max(30),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  seoTitle: z.string().trim().optional(),
  seoDesc: z.string().trim().optional(),
});

export const testimonialInputSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(2).max(100),
  courseName: z.string().trim().min(2).max(120),
  quote: z.string().trim().min(10).max(800),
  roleOrNote: z.string().trim().max(120).optional(),
  published: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export const successStoryInputSchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().min(2).max(120),
  studentName: z.string().trim().min(2).max(100),
  courseCompleted: z.string().trim().min(2).max(120),
  previousStage: z.string().trim().min(2).max(160),
  currentOutcome: z.string().trim().min(2).max(160),
  experienceQuote: z.string().trim().min(10).max(600),
  image: z.string().trim().optional(),
  verified: z.boolean().default(true),
  published: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(6),
});
