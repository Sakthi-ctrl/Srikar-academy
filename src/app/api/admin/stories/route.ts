import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, ROLE_PERMISSIONS } from "@/lib/auth";
import { successStoryInputSchema } from "@/lib/validation";
import { deleteSuccessStory, upsertSuccessStory } from "@/lib/db";

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (
    !session ||
    !ROLE_PERMISSIONS[session.role].canManageStoriesAndTestimonials
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json();
  const parsed = successStoryInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid story payload." },
      { status: 400 }
    );
  }
  const saved = await upsertSuccessStory(parsed.data);
  return NextResponse.json({ story: saved });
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
    return NextResponse.json({ error: "Story id required." }, { status: 400 });
  }
  const ok = await deleteSuccessStory(id);
  return NextResponse.json({ ok });
}
