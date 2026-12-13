import { NextRequest, NextResponse } from "next/server";
import { ensureDailySyncIfDue } from "@/lib/job-aggregator";
import { listPublicJobs } from "@/lib/jobs-db";

export async function GET(req: NextRequest) {
  await ensureDailySyncIfDue();
  const sp = req.nextUrl.searchParams;
  const sortParam = sp.get("sort");
  const sort =
    sortParam === "verified" || sortParam === "company" ? sortParam : "newest";

  const result = await listPublicJobs({
    search: sp.get("search") ?? undefined,
    platform: sp.get("platform") ?? undefined,
    courseSlug: sp.get("course") ?? undefined,
    employmentType: sp.get("type") ?? undefined,
    workMode: sp.get("mode") ?? undefined,
    experience: sp.get("experience") ?? undefined,
    sort,
    page: Number(sp.get("page") || "1"),
    limit: Number(sp.get("limit") || "9"),
  });

  return NextResponse.json(result);
}
