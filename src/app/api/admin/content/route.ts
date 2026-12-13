import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, ROLE_PERMISSIONS } from "@/lib/auth";
import {
  addMediaAsset,
  updateSiteContentItem,
  upsertSeoMeta,
} from "@/lib/db";

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const perms = ROLE_PERMISSIONS[session.role];
  const body = await req.json();

  if (body.kind === "siteContent") {
    if (!perms.canManageSiteContent) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    const updated = await updateSiteContentItem(
      String(body.key || ""),
      String(body.value || "")
    );
    if (!updated) {
      return NextResponse.json({ error: "Key not found." }, { status: 404 });
    }
    return NextResponse.json({ item: updated });
  }

  if (body.kind === "seo") {
    if (!perms.canManageSeo) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    const updated = await upsertSeoMeta({
      route: String(body.route || "/"),
      title: String(body.title || ""),
      description: String(body.description || ""),
      canonicalPath: String(body.canonicalPath || body.route || "/"),
      ogImage: body.ogImage ? String(body.ogImage) : undefined,
    });
    return NextResponse.json({ seo: updated });
  }

  if (body.kind === "media") {
    if (!perms.canManageMedia) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    const created = await addMediaAsset({
      title: String(body.title || "Media Asset"),
      url: String(body.url || ""),
      altText: String(body.altText || ""),
      category: String(body.category || "General"),
    });
    return NextResponse.json({ media: created });
  }

  return NextResponse.json({ error: "Unsupported update kind." }, { status: 400 });
}
