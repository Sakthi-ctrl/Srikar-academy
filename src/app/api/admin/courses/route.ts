import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, ROLE_PERMISSIONS } from "@/lib/auth";
import { courseInputSchema } from "@/lib/validation";
import { deleteCourse, upsertCourse } from "@/lib/db";

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session || !ROLE_PERMISSIONS[session.role].canManageCourses) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json();
  const parsed = courseInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid course payload." },
      { status: 400 }
    );
  }
  try {
    const saved = await upsertCourse(parsed.data);
    return NextResponse.json({ course: saved });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save course." },
      { status: 400 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session || !ROLE_PERMISSIONS[session.role].canManageCourses) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Course id required." }, { status: 400 });
  }
  const ok = await deleteCourse(id);
  return NextResponse.json({ ok });
}
