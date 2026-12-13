import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { syncJobSource } from "@/lib/job-aggregator";
import {
  deleteJobSource,
  listJobSources,
  upsertJobSource,
} from "@/lib/jobs-db";
import type { JobSource } from "@/lib/jobs-types";

const sourceSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2).max(120),
  platform: z.enum([
    "LinkedIn",
    "Naukri",
    "Indeed",
    "Foundit",
    "Internshala",
    "Company Careers",
    "Authorized API",
  ]),
  providerType: z.enum([
    "MANUAL_URLS",
    "REMOTIVE_API",
    "ARBEITNOW_API",
    "ADZUNA_API",
    "AUTHORIZED_JSON_FEED",
  ]),
  apiEndpoint: z.string().url().optional().or(z.literal("")),
  licensedAttribution: z.string().min(3).max(200),
  enabled: z.boolean().default(true),
  rateLimitPerHour: z.number().int().min(1).max(1000).default(12),
  syncIntervalMinutes: z.number().int().min(5).max(10080).default(360),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const sources = await listJobSources();
  return NextResponse.json({ sources });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  if (body?.action === "sync" && body?.id) {
    const sources = await listJobSources();
    const found = sources.find((s) => s.id === body.id);
    if (!found) {
      return NextResponse.json({ error: "Source not found." }, { status: 404 });
    }
    const log = await syncJobSource(found, Boolean(body.force));
    return NextResponse.json({ ok: true, log });
  }

  const parsed = sourceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid source payload." },
      { status: 400 }
    );
  }

  const nowIso = new Date().toISOString();
  const source: JobSource = {
    id: parsed.data.id || `src-${crypto.randomUUID().slice(0, 8)}`,
    name: parsed.data.name,
    platform: parsed.data.platform,
    providerType: parsed.data.providerType,
    apiEndpoint: parsed.data.apiEndpoint || undefined,
    licensedAttribution: parsed.data.licensedAttribution,
    enabled: parsed.data.enabled,
    rateLimitPerHour: parsed.data.rateLimitPerHour,
    syncIntervalMinutes: parsed.data.syncIntervalMinutes,
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  const saved = await upsertJobSource(source);
  return NextResponse.json({ ok: true, source: saved });
}

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = (await req.json()) as { id?: string; enabled?: boolean };
  if (!body.id || typeof body.enabled !== "boolean") {
    return NextResponse.json({ error: "id and enabled required." }, { status: 400 });
  }
  const sources = await listJobSources();
  const found = sources.find((s) => s.id === body.id);
  if (!found) {
    return NextResponse.json({ error: "Source not found." }, { status: 404 });
  }
  const saved = await upsertJobSource({
    ...found,
    enabled: body.enabled,
    updatedAt: new Date().toISOString(),
  });
  return NextResponse.json({ ok: true, source: saved });
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Source id required." }, { status: 400 });
  }
  const ok = await deleteJobSource(id);
  return NextResponse.json({ ok });
}
