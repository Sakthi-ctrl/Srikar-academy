import crypto from "node:crypto";
import {
  computeDedupeHash,
  detectPlatformFromUrl,
  mapSkillsToCourses,
  normalizeUrl,
  normalizeWorkMode,
  verifyApplyUrl,
} from "@/lib/job-normalizer";
import {
  appendImportLog,
  expireOutdatedJobs,
  findDuplicateJob,
  insertOrUpdateJob,
  listJobSources,
  upsertJobSource,
} from "@/lib/jobs-db";
import type {
  EmploymentType,
  JobImportLog,
  JobListing,
  JobSource,
  JobSourcePlatform,
} from "@/lib/jobs-types";

export interface ManualJobInput {
  title: string;
  companyName: string;
  companyLogo?: string;
  location: string;
  workMode?: "On-site" | "Hybrid" | "Remote";
  salaryDisplay?: string;
  experienceLevel: string;
  employmentType: EmploymentType;
  skills: string[];
  description: string;
  applyUrl: string;
  sourcePlatform?: JobSourcePlatform;
  postedAt?: string;
  expiresAt?: string;
  verifyLink?: boolean;
}

export async function ingestManualJob(input: ManualJobInput): Promise<{
  ok: boolean;
  status: "CREATED" | "DUPLICATE" | "INVALID_URL";
  job?: JobListing;
  duplicateOf?: JobListing;
  error?: string;
}> {
  const urlCheck = normalizeUrl(input.applyUrl);
  if (!urlCheck.valid) {
    return { ok: false, status: "INVALID_URL", error: urlCheck.error };
  }

  const dedupeHash = computeDedupeHash(
    input.companyName,
    input.title,
    input.location
  );
  const existing = await findDuplicateJob(dedupeHash, urlCheck.canonicalUrl);
  if (existing) {
    return {
      ok: false,
      status: "DUPLICATE",
      duplicateOf: existing,
      error: `Duplicate listing detected (matches "${existing.title}" at ${existing.companyName}).`,
    };
  }

  let reachable = true;
  let httpStatusCode: number | undefined;
  if (input.verifyLink) {
    const verification = await verifyApplyUrl(urlCheck.applyUrl);
    reachable = verification.reachable;
    httpStatusCode = verification.statusCode;
  }

  const nowIso = new Date().toISOString();
  const platform =
    input.sourcePlatform || detectPlatformFromUrl(urlCheck.applyUrl);
  const expiresAt =
    input.expiresAt ||
    new Date(Date.now() + 30 * 86400_000).toISOString();

  const job: JobListing = {
    id: `job-${crypto.randomUUID().slice(0, 10)}`,
    dedupeHash,
    sourceId: "src-manual-verified",
    sourcePlatform: platform,
    sourceAttribution: `Source: ${platform} · Verified Official Posting`,
    title: input.title.trim(),
    companyName: input.companyName.trim(),
    companyLogo: input.companyLogo?.trim() || undefined,
    location: input.location.trim(),
    workMode: input.workMode || normalizeWorkMode(undefined, input.location),
    salaryDisplay: input.salaryDisplay?.trim() || undefined,
    experienceLevel: input.experienceLevel.trim(),
    employmentType: input.employmentType,
    skills: input.skills.map((s) => s.trim()).filter(Boolean),
    recommendedCourseSlugs: mapSkillsToCourses(
      input.skills,
      input.title,
      input.description
    ),
    description: input.description.trim(),
    applyUrl: urlCheck.applyUrl,
    canonicalUrl: urlCheck.canonicalUrl,
    postedAt: input.postedAt || nowIso,
    lastVerifiedAt: nowIso,
    expiresAt,
    status: reachable ? "PUBLISHED" : "BROKEN_LINK",
    httpStatusCode,
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  await insertOrUpdateJob(job);
  return { ok: true, status: "CREATED", job };
}

interface RawExternalJob {
  externalJobId?: string;
  title: string;
  companyName: string;
  companyLogo?: string;
  location: string;
  workMode?: string;
  salaryDisplay?: string;
  experienceLevel?: string;
  employmentType?: EmploymentType;
  skills?: string[];
  description: string;
  applyUrl: string;
  postedAt?: string;
}

async function fetchAuthorizedFeedItems(
  source: JobSource
): Promise<RawExternalJob[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    if (source.providerType === "REMOTIVE_API") {
      const endpoint =
        source.apiEndpoint || "https://remotive.com/api/remote-jobs?limit=12";
      const res = await fetch(endpoint, { signal: controller.signal });
      if (!res.ok) throw new Error(`Remotive API HTTP ${res.status}`);
      const json = (await res.json()) as {
        jobs?: Array<{
          id: number;
          title: string;
          company_name: string;
          company_logo?: string;
          candidate_required_location?: string;
          salary?: string;
          job_type?: string;
          tags?: string[];
          description?: string;
          url: string;
          publication_date?: string;
        }>;
      };
      return (json.jobs ?? []).slice(0, 12).map((j) => ({
        externalJobId: String(j.id),
        title: j.title,
        companyName: j.company_name,
        companyLogo: j.company_logo || undefined,
        location: j.candidate_required_location || "Remote",
        workMode: "Remote",
        salaryDisplay: j.salary || undefined,
        experienceLevel: "0–3 Years",
        employmentType:
          j.job_type?.toLowerCase().includes("part")
            ? "Part-Time"
            : j.job_type?.toLowerCase().includes("contract")
            ? "Contract"
            : "Full-Time",
        skills: (j.tags ?? []).slice(0, 6),
        description: (j.description ?? "")
          .replace(/<[^>]+>/g, " ")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 420),
        applyUrl: j.url,
        postedAt: j.publication_date
          ? new Date(j.publication_date).toISOString()
          : new Date().toISOString(),
      }));
    }

    if (source.providerType === "ARBEITNOW_API") {
      const endpoint =
        source.apiEndpoint || "https://www.arbeitnow.com/api/job-board-api";
      const res = await fetch(endpoint, { signal: controller.signal });
      if (!res.ok) throw new Error(`Arbeitnow API HTTP ${res.status}`);
      const json = (await res.json()) as {
        data?: Array<{
          slug: string;
          title: string;
          company_name: string;
          location?: string;
          remote?: boolean;
          tags?: string[];
          description?: string;
          url: string;
          created_at?: number;
        }>;
      };
      return (json.data ?? []).slice(0, 12).map((j) => ({
        externalJobId: j.slug,
        title: j.title,
        companyName: j.company_name,
        location: j.location || (j.remote ? "Remote" : "Global"),
        workMode: j.remote ? "Remote" : "On-site",
        experienceLevel: "0–3 Years",
        employmentType: "Full-Time",
        skills: (j.tags ?? []).slice(0, 6),
        description: (j.description ?? "")
          .replace(/<[^>]+>/g, " ")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 420),
        applyUrl: j.url,
        postedAt: j.created_at
          ? new Date(j.created_at * 1000).toISOString()
          : new Date().toISOString(),
      }));
    }

    if (source.providerType === "ADZUNA_API") {
      const appId = process.env.ADZUNA_APP_ID;
      const appKey = process.env.ADZUNA_APP_KEY;
      if (!appId || !appKey) {
        throw new Error(
          "Missing ADZUNA_APP_ID or ADZUNA_APP_KEY environment variables."
        );
      }
      const endpoint = `https://api.adzuna.com/v1/api/jobs/in/search/1?app_id=${encodeURIComponent(
        appId
      )}&app_key=${encodeURIComponent(appKey)}&results_per_page=12&what=software%20data%20accounting`;
      const res = await fetch(endpoint, { signal: controller.signal });
      if (!res.ok) throw new Error(`Adzuna API HTTP ${res.status}`);
      const json = (await res.json()) as {
        results?: Array<{
          id: string;
          title: string;
          company?: { display_name?: string };
          location?: { display_name?: string };
          salary_min?: number;
          salary_max?: number;
          description?: string;
          redirect_url: string;
          created?: string;
        }>;
      };
      return (json.results ?? []).map((j) => ({
        externalJobId: String(j.id),
        title: j.title,
        companyName: j.company?.display_name || "Authorized Employer",
        location: j.location?.display_name || "India",
        salaryDisplay:
          j.salary_min && j.salary_max
            ? `₹${Math.round(j.salary_min / 100000)}–${Math.round(
                j.salary_max / 100000
              )} LPA`
            : undefined,
        experienceLevel: "0–3 Years",
        employmentType: "Full-Time",
        skills: [],
        description: (j.description ?? "").slice(0, 420),
        applyUrl: j.redirect_url,
        postedAt: j.created || new Date().toISOString(),
      }));
    }

    if (source.providerType === "AUTHORIZED_JSON_FEED" && source.apiEndpoint) {
      const res = await fetch(source.apiEndpoint, { signal: controller.signal });
      if (!res.ok) throw new Error(`Feed HTTP ${res.status}`);
      const json = (await res.json()) as
        | RawExternalJob[]
        | { jobs?: RawExternalJob[] };
      return Array.isArray(json) ? json : json.jobs ?? [];
    }

    return [];
  } finally {
    clearTimeout(timeout);
  }
}

export async function syncJobSource(
  source: JobSource,
  force = false
): Promise<JobImportLog> {
  const startedAt = new Date().toISOString();
  const expiredCount = await expireOutdatedJobs();

  // Enforce rate-limit / sync interval unless forced
  if (!force && source.lastSyncAt) {
    const elapsedMinutes =
      (Date.now() - new Date(source.lastSyncAt).getTime()) / 60000;
    if (elapsedMinutes < source.syncIntervalMinutes) {
      const log: JobImportLog = {
        id: `log-${crypto.randomUUID().slice(0, 8)}`,
        sourceId: source.id,
        sourceName: source.name,
        platform: source.platform,
        startedAt,
        finishedAt: new Date().toISOString(),
        status: "RATE_LIMITED",
        importedCount: 0,
        updatedCount: 0,
        duplicateCount: 0,
        failedCount: 0,
        expiredCount,
        failedUrls: [],
        message: `Skipped due to sync interval (${source.syncIntervalMinutes}m).`,
      };
      await appendImportLog(log);
      return log;
    }
  }

  let importedCount = 0;
  let duplicateCount = 0;
  let failedCount = 0;
  const failedUrls: Array<{ url: string; reason: string }> = [];

  try {
    const rawItems = await fetchAuthorizedFeedItems(source);
    const nowIso = new Date().toISOString();

    for (const raw of rawItems) {
      const urlCheck = normalizeUrl(raw.applyUrl);
      if (!urlCheck.valid) {
        failedCount++;
        failedUrls.push({
          url: raw.applyUrl,
          reason: urlCheck.error || "Invalid URL",
        });
        continue;
      }

      const dedupeHash = computeDedupeHash(
        raw.companyName,
        raw.title,
        raw.location
      );
      const existing = await findDuplicateJob(dedupeHash, urlCheck.canonicalUrl);
      if (existing) {
        duplicateCount++;
        continue;
      }

      const skills = (raw.skills ?? []).filter(Boolean);
      const job: JobListing = {
        id: `job-${crypto.randomUUID().slice(0, 10)}`,
        dedupeHash,
        externalJobId: raw.externalJobId,
        sourceId: source.id,
        sourcePlatform: source.platform,
        sourceAttribution: source.licensedAttribution,
        title: raw.title.trim(),
        companyName: raw.companyName.trim(),
        companyLogo: raw.companyLogo,
        location: raw.location.trim(),
        workMode: normalizeWorkMode(raw.workMode, raw.location),
        salaryDisplay: raw.salaryDisplay,
        experienceLevel: raw.experienceLevel || "0–3 Years",
        employmentType: raw.employmentType || "Full-Time",
        skills,
        recommendedCourseSlugs: mapSkillsToCourses(
          skills,
          raw.title,
          raw.description
        ),
        description: raw.description,
        applyUrl: urlCheck.applyUrl,
        canonicalUrl: urlCheck.canonicalUrl,
        postedAt: raw.postedAt || nowIso,
        lastVerifiedAt: nowIso,
        expiresAt: new Date(Date.now() + 21 * 86400_000).toISOString(),
        status: "PUBLISHED",
        createdAt: nowIso,
        updatedAt: nowIso,
      };

      await insertOrUpdateJob(job);
      importedCount++;
    }

    const finishedAt = new Date().toISOString();
    const status =
      failedCount > 0 && importedCount === 0
        ? "FAILED"
        : failedCount > 0
        ? "PARTIAL"
        : "SUCCESS";

    const log: JobImportLog = {
      id: `log-${crypto.randomUUID().slice(0, 8)}`,
      sourceId: source.id,
      sourceName: source.name,
      platform: source.platform,
      startedAt,
      finishedAt,
      status,
      importedCount,
      updatedCount: 0,
      duplicateCount,
      failedCount,
      expiredCount,
      failedUrls,
      message: `Imported ${importedCount}, skipped ${duplicateCount} duplicates, expired ${expiredCount}.`,
    };

    await upsertJobSource({
      ...source,
      lastSyncAt: finishedAt,
      lastSyncStatus: status,
      lastSyncMessage: log.message,
      updatedAt: finishedAt,
    });
    await appendImportLog(log);
    return log;
  } catch (err) {
    const finishedAt = new Date().toISOString();
    const msg = err instanceof Error ? err.message : "Sync failed";
    const log: JobImportLog = {
      id: `log-${crypto.randomUUID().slice(0, 8)}`,
      sourceId: source.id,
      sourceName: source.name,
      platform: source.platform,
      startedAt,
      finishedAt,
      status: "FAILED",
      importedCount,
      updatedCount: 0,
      duplicateCount,
      failedCount: failedCount + 1,
      expiredCount,
      failedUrls,
      message: msg,
    };
    await upsertJobSource({
      ...source,
      lastSyncAt: finishedAt,
      lastSyncStatus: "FAILED",
      lastSyncMessage: msg,
      updatedAt: finishedAt,
    });
    await appendImportLog(log);
    return log;
  }
}

export async function syncAllEnabledSources(
  force = false
): Promise<JobImportLog[]> {
  const sources = await listJobSources();
  const logs: JobImportLog[] = [];
  for (const src of sources.filter((s) => s.enabled)) {
    if (src.providerType === "MANUAL_URLS") continue;
    logs.push(await syncJobSource(src, force));
  }
  return logs;
}

let inFlightDailySync: Promise<void> | null = null;

/**
 * Automatically checks enabled authorized API/feed sources once per configured
 * interval (default 24 hours / 1440 min) so daily online job postings stay fresh.
 */
export async function ensureDailySyncIfDue(): Promise<void> {
  if (inFlightDailySync) {
    return inFlightDailySync;
  }

  inFlightDailySync = (async () => {
    try {
      const sources = await listJobSources();
      const dueSources = sources.filter((src) => {
        if (!src.enabled || src.providerType === "MANUAL_URLS") return false;
        if (!src.lastSyncAt) return true;
        const elapsedMinutes =
          (Date.now() - new Date(src.lastSyncAt).getTime()) / 60000;
        return elapsedMinutes >= src.syncIntervalMinutes;
      });

      for (const src of dueSources) {
        await syncJobSource(src, false);
      }
    } finally {
      inFlightDailySync = null;
    }
  })();

  return inFlightDailySync;
}
