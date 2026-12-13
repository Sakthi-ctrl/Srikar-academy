import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, ROLE_PERMISSIONS } from "@/lib/auth";
import { blogInputSchema } from "@/lib/validation";
import { deleteBlog, upsertBlog } from "@/lib/db";

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session || !ROLE_PERMISSIONS[session.role].canManageBlogs) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json();
  const parsed = blogInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid blog payload." },
      { status: 400 }
    );
  }
  const saved = await upsertBlog(parsed.data);
  return NextResponse.json({ blog: saved });
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session || !ROLE_PERMISSIONS[session.role].canManageBlogs) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Blog id required." }, { status: 400 });
  }
  const ok = await deleteBlog(id);
  return NextResponse.json({ ok });
}
