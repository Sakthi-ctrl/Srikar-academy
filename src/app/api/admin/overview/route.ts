import { NextResponse } from "next/server";
import { getAdminSession, ROLE_PERMISSIONS } from "@/lib/auth";
import {
  getBlogs,
  getCategories,
  getCourses,
  getEnquiries,
  getMediaAssets,
  getSeoMetaList,
  getSiteContentList,
  getSuccessStories,
  getTestimonials,
} from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const perms = ROLE_PERMISSIONS[session.role];
  const [
    categories,
    courses,
    blogs,
    testimonials,
    successStories,
    siteContent,
    mediaAssets,
    seoMeta,
    enquiries,
  ] = await Promise.all([
    getCategories(),
    getCourses({ publishedOnly: false }),
    getBlogs(false),
    getTestimonials(false),
    getSuccessStories(false),
    getSiteContentList(),
    getMediaAssets(),
    getSeoMetaList(),
    perms.canManageEnquiries ? getEnquiries() : Promise.resolve([]),
  ]);

  return NextResponse.json({
    user: session,
    permissions: perms,
    data: {
      categories,
      courses,
      blogs,
      testimonials,
      successStories,
      siteContent,
      mediaAssets,
      seoMeta,
      enquiries,
    },
  });
}
