import { ACADEMY_INFO } from "@/lib/brand";
import {
  getCategories,
  getCourses,
  getSiteContentMap,
  getSuccessStories,
} from "@/lib/db";
import type { Course, CourseCategory, SuccessStory } from "@/lib/types";

export interface KnowledgeBaseSnapshot {
  updatedAt: string;
  academy: {
    name: string;
    legalName: string;
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    address: string;
    hours: string;
    mapsUrl: string;
    officialWhatsappNumber: string | null;
    officialWhatsappUrl: string | null;
    zohoPartnerNote: string;
    intro: string;
    placementNote: string;
    demoNote: string;
    corporateNote: string;
    collegeNote: string;
  };
  categories: CourseCategory[];
  courses: Course[];
  successStories: SuccessStory[];
  policies: {
    noInventedFees: string;
    noJobGuarantee: string;
    confirmWithAdmissions: string;
  };
}

/**
 * Builds a live, refreshable knowledge base from the Srikara Academy database
 * and verified brand constants. Updating courses/content in Admin CMS
 * automatically updates this snapshot without changing chatbot code.
 */
export async function getKnowledgeBase(): Promise<KnowledgeBaseSnapshot> {
  const [categories, courses, successStories, siteContent] = await Promise.all([
    getCategories(),
    getCourses({ publishedOnly: true }),
    getSuccessStories(true),
    getSiteContentMap(),
  ]);

  const verifiedWhatsapp =
    process.env.NEXT_PUBLIC_OFFICIAL_WHATSAPP_NUMBER?.trim() || null;

  return {
    updatedAt: new Date().toISOString(),
    academy: {
      name: ACADEMY_INFO.name,
      legalName: ACADEMY_INFO.legalName,
      phoneDisplay: ACADEMY_INFO.phoneDisplay,
      phoneHref: ACADEMY_INFO.phoneHref,
      email: ACADEMY_INFO.email,
      address:
        "2nd Floor, MM Towers, Srikara Academy, 1083, 3rd Street, Cross Cut Road, Gandhipuram, Coimbatore, Tamil Nadu 641012, India.",
      hours: ACADEMY_INFO.hours,
      mapsUrl: ACADEMY_INFO.mapsUrl,
      officialWhatsappNumber: verifiedWhatsapp,
      officialWhatsappUrl: verifiedWhatsapp
        ? `https://wa.me/${verifiedWhatsapp.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
            "Hello Srikara Academy, I would like to enquire about your courses."
          )}`
        : null,
      zohoPartnerNote:
        "Srikara Academy is an Official Zoho Partner for Zoho Books Training.",
      intro:
        siteContent.hero_subheadline ||
        "Srikara Academy is a Coimbatore-based Training and Placement Academy offering practical, mentor-led training, live projects, and career readiness support.",
      placementNote:
        "Srikara Academy provides dedicated placement assistance including ATS resume building, portfolio guidance, mock interviews, and interview scheduling with hiring partners. We do not guarantee jobs—final selection depends on student performance and employer interviews.",
      demoNote:
        "Visitors can request a free demo session (online or in-person at our Gandhipuram, Coimbatore campus). Available slots are confirmed by our admissions team.",
      corporateNote:
        "Customised corporate training programmes are available for technology, analytics, finance, and digital marketing teams. Visit /corporate-training or submit an enquiry.",
      collegeNote:
        "College partnerships include campus skill-development workshops, certifications, and industry-readiness sessions. Visit /college-partnerships or submit an enquiry.",
    },
    categories,
    courses,
    successStories,
    policies: {
      noInventedFees:
        "Course fee details and instalment options are confirmed directly by our admissions team.",
      noJobGuarantee:
        "Srikara Academy offers structured placement assistance and interview preparation, without promising guaranteed jobs.",
      confirmWithAdmissions:
        "If any detail such as batch deadline, fee, or custom schedule is not published, our admissions team can confirm it for you.",
    },
  };
}
