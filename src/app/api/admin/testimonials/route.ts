import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, ROLE_PERMISSIONS } from "@/lib/auth";
import { testimonialInputSchema } from "@/lib/validation";
import { deleteTestimonial, upsertTestimonial } from "@/lib/db";

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (
    !session ||
    !ROLE_PERMISSIONS[session.role].canManageStoriesAndTestimonials
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json();
  const parsed = testimonialInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message || "Invalid testimonial payload.",
      },
      { status: 400 }
    );
  }
  const saved = await upsertTestimonial(parsed.data);
  return NextResponse.json({ testimonial: saved });
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (
    !session ||
    !ROLE_PERMISSIONS[session.role].canManageStoriesAndTestimonials
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json(
      { error: "Testimonial id required." },
      { status: 400 }
    );
  }
  const ok = await deleteTestimonial(id);
  return NextResponse.json({ ok });
}
