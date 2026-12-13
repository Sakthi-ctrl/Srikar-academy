import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { ingestManualJob } from "@/lib/job-aggregator";
import { verifyApplyUrl } from "@/lib/job-normalizer";
import {
  deleteJobById,
  getJobStorageMode,
  listAllJobsAdmin,
  listImportLogs,
  listJobSources,
  purgeExpiredJobs,
  updateJobStatus,
} from "@/lib/jobs-db";
import type { JobStatus } from "@/lib/jobs-types";

const manualJobSchema = z.object({
  title: z.string().min(2).max(140),
  companyName: z.string().min(2).max(120),
  companyLogo: z.string().url().optional().or(z.literal("")),
  location: z.string().min(2).max(120),
  workMode: z.enum(["On-site", "Hybrid", "Remote"]).optional(),
  salaryDisplay: z.string().max(80).optional(),
  experienceLevel: z.string().min(1).max(60),
  employmentType: z.enum(["Full-Time", "Internship", "Contract", "Part-Time"]),
  skills: z.array(z.string()).default([]),
  description: z.string().min(10).max(2000),
  applyUrl: z.string().url("Please provide a valid http/https job URL."),
  sourcePlatform: z
    .enum([
      "LinkedIn",
      "Naukri",
      "Indeed",
      "Foundit",
      "Internshala",
      "Company Careers",
      "Authorized API",
    ])
    .optional(),
  expiresAt: z.string().optional(),
  verifyLink: z.boolean().optional(),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const [jobs, sources, logs] = await Promise.all([
    listAllJobsAdmin(),
    listJobSources(),
    listImportLogs(25),
  ]);

  return NextResponse.json({
    storageMode: getJobStorageMode(),
    jobs,
    sources,
    logs,
  });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = manualJobSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid job payload." },
      { status: 400 }
    );
  }

  const result = await ingestManualJob(parsed.data);
  if (!result.ok) {
    return NextResponse.json(
      {
        error: result.error,
        status: result.status,
        duplicateOf: result.duplicateOf,
      },
      { status: result.status === "DUPLICATE" ? 409 : 400 }
    );
  }

  return NextResponse.json({ ok: true, job: result.job });
}

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = (await req.json()) as {
    action?: "verify" | "purge-expired" | "status";
    id?: string;
    status?: JobStatus;
    applyUrl?: string;
  };

  if (body.action === "purge-expired") {
    const removed = await purgeExpiredJobs();
    return NextResponse.json({ ok: true, removed });
  }

  if (body.action === "verify" && body.id && body.applyUrl) {
    const check = await verifyApplyUrl(body.applyUrl);
    const updated = await updateJobStatus(
      body.id,
      check.reachable ? "PUBLISHED" : "BROKEN_LINK",
      {
        lastVerifiedAt: new Date().toISOString(),
        httpStatusCode: check.statusCode,
      }
    );
    return NextResponse.json({ ok: true, check, job: updated });
  }

  if (body.id && body.status) {
    const updated = await updateJobStatus(body.id, body.status);
    return NextResponse.json({ ok: true, job: updated });
  }

  return NextResponse.json({ error: "Invalid PATCH action." }, { status: 400 });
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Job id required." }, { status: 400 });
  }

  const ok = await deleteJobById(id);
  return NextResponse.json({ ok });
}
