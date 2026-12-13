import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, ROLE_PERMISSIONS } from "@/lib/auth";
import { categoryInputSchema } from "@/lib/validation";
import { upsertCategory } from "@/lib/db";

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session || !ROLE_PERMISSIONS[session.role].canManageCourses) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json();
  const parsed = categoryInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid category payload." },
      { status: 400 }
    );
  }
  const saved = await upsertCategory(parsed.data);
  return NextResponse.json({ category: saved });
}
