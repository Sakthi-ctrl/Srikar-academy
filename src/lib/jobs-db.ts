import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { MongoClient, type Db } from "mongodb";
import type {
  JobImportLog,
  JobListing,
  JobSource,
  JobStatus,
} from "@/lib/jobs-types";

interface JobsLocalStore {
  sources: JobSource[];
  jobs: JobListing[];
  logs: JobImportLog[];
}

const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "srikara-data")
  : path.join(process.cwd(), ".data");
const JOBS_DB_FILE = path.join(DATA_DIR, "srikara-jobs-db.json");

const globalForMongo = globalThis as unknown as {
  __srikaraMongoClient?: MongoClient;
  __srikaraMongoIndexesReady?: boolean;
  __srikaraJobsMemoryDb?: JobsLocalStore;
};

export function getJobStorageMode(): "mongodb" | "local-json" {
  return process.env.MONGODB_URI ? "mongodb" : "local-json";
}

async function getMongoDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!globalForMongo.__srikaraMongoClient) {
    globalForMongo.__srikaraMongoClient = new MongoClient(uri);
    await globalForMongo.__srikaraMongoClient.connect();
  }
  const dbName = process.env.MONGODB_DB_NAME || "srikara_academy";
  const db = globalForMongo.__srikaraMongoClient.db(dbName);

  if (!globalForMongo.__srikaraMongoIndexesReady) {
    await Promise.all([
      db.collection("jobs").createIndex({ dedupeHash: 1 }),
      db.collection("jobs").createIndex({ canonicalUrl: 1 }),
      db.collection("jobs").createIndex({ status: 1, expiresAt: 1, postedAt: -1 }),
      db.collection("jobs").createIndex({ sourcePlatform: 1 }),
      db.collection("jobs").createIndex({ recommendedCourseSlugs: 1 }),
      db.collection("job_sources").createIndex({ id: 1 }, { unique: true }),
      db.collection("job_import_logs").createIndex({ startedAt: -1 }),
    ]);
    globalForMongo.__srikaraMongoIndexesReady = true;
  }

  return db;
}

function buildInitialSeed(): JobsLocalStore {
  const now = new Date();

  const sources: JobSource[] = [
    {
      id: "src-manual-verified",
      name: "Academy Placement Desk (Verified URLs)",
      platform: "Company Careers",
      providerType: "MANUAL_URLS",
      licensedAttribution: "Verified & submitted by Srikara Placement Desk",
      enabled: true,
      rateLimitPerHour: 120,
      syncIntervalMinutes: 1440,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    },
    {
      id: "src-remotive-api",
      name: "Remotive Public Jobs API",
      platform: "Authorized API",
      providerType: "REMOTIVE_API",
      apiEndpoint: "https://remotive.com/api/remote-jobs?limit=15",
      licensedAttribution: "Source: Remotive Public API (Attribution Required)",
      enabled: true,
      rateLimitPerHour: 10,
      syncIntervalMinutes: 1440,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    },
    {
      id: "src-arbeitnow-api",
      name: "Arbeitnow Public Job Board API",
      platform: "Authorized API",
      providerType: "ARBEITNOW_API",
      apiEndpoint: "https://www.arbeitnow.com/api/job-board-api",
      licensedAttribution: "Source: Arbeitnow Public API",
      enabled: true,
      rateLimitPerHour: 12,
      syncIntervalMinutes: 1440,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    },
  ];

  return {
    sources,
    jobs: [],
    logs: [],
  };
}

function readLocalStore(): JobsLocalStore {
  if (globalForMongo.__srikaraJobsMemoryDb) {
    return globalForMongo.__srikaraJobsMemoryDb;
  }
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(JOBS_DB_FILE)) {
      const seed = buildInitialSeed();
      fs.writeFileSync(JOBS_DB_FILE, JSON.stringify(seed, null, 2), "utf8");
      globalForMongo.__srikaraJobsMemoryDb = seed;
      return seed;
    }
    const raw = fs.readFileSync(JOBS_DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<JobsLocalStore>;
    const seed = buildInitialSeed();
    const store: JobsLocalStore = {
      sources: parsed.sources ?? seed.sources,
      jobs: parsed.jobs ?? seed.jobs,
      logs: parsed.logs ?? seed.logs,
    };
    globalForMongo.__srikaraJobsMemoryDb = store;
    return store;
  } catch {
    if (globalForMongo.__srikaraJobsMemoryDb) {
      return globalForMongo.__srikaraJobsMemoryDb;
    }
    const seed = buildInitialSeed();
    globalForMongo.__srikaraJobsMemoryDb = seed;
    return seed;
  }
}

function writeLocalStore(store: JobsLocalStore): void {
  globalForMongo.__srikaraJobsMemoryDb = store;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(JOBS_DB_FILE, JSON.stringify(store, null, 2), "utf8");
  } catch {
    // Keep in-memory state if filesystem is read-only
  }
}

async function ensureMongoSeeded(db: Db): Promise<void> {
  const sourceCount = await db.collection("job_sources").countDocuments();
  if (sourceCount === 0) {
    const seed = buildInitialSeed();
    if (seed.sources.length) await db.collection("job_sources").insertMany(seed.sources);
    if (seed.jobs.length) await db.collection("jobs").insertMany(seed.jobs);
    if (seed.logs.length) await db.collection("job_import_logs").insertMany(seed.logs);
  }
}

export async function expireOutdatedJobs(): Promise<number> {
  const nowIso = new Date().toISOString();
  const db = await getMongoDb();
  if (db) {
    await ensureMongoSeeded(db);
    const res = await db.collection("jobs").updateMany(
      { status: "PUBLISHED", expiresAt: { $lt: nowIso } },
      { $set: { status: "EXPIRED", updatedAt: nowIso } }
    );
    return res.modifiedCount;
  }

  const store = readLocalStore();
  let count = 0;
  for (const job of store.jobs) {
    if (job.status === "PUBLISHED" && job.expiresAt < nowIso) {
      job.status = "EXPIRED";
      job.updatedAt = nowIso;
      count++;
    }
  }
  if (count > 0) writeLocalStore(store);
  return count;
}

export interface PublicJobsQuery {
  search?: string;
  platform?: string;
  courseSlug?: string;
  employmentType?: string;
  workMode?: string;
  experience?: string;
  sort?: "newest" | "verified" | "company";
  page?: number;
  limit?: number;
}

export async function listPublicJobs(query: PublicJobsQuery) {
  await expireOutdatedJobs();
  const page = Math.max(1, query.page ?? 1);
  const limit = Math.min(24, Math.max(1, query.limit ?? 9));

  const db = await getMongoDb();
  let allPublished: JobListing[];

  if (db) {
    await ensureMongoSeeded(db);
    allPublished = (await db
      .collection<JobListing>("jobs")
      .find({ status: "PUBLISHED" }, { projection: { _id: 0 } })
      .toArray()) as JobListing[];
  } else {
    allPublished = readLocalStore().jobs.filter((j) => j.status === "PUBLISHED");
  }

  const q = query.search?.trim().toLowerCase() ?? "";
  let filtered = allPublished.filter((job) => {
    if (query.platform && query.platform !== "ALL" && job.sourcePlatform !== query.platform) {
      return false;
    }
    if (
      query.courseSlug &&
      query.courseSlug !== "ALL" &&
      !job.recommendedCourseSlugs.includes(query.courseSlug)
    ) {
      return false;
    }
    if (
      query.employmentType &&
      query.employmentType !== "ALL" &&
      job.employmentType !== query.employmentType
    ) {
      return false;
    }
    if (query.workMode && query.workMode !== "ALL" && job.workMode !== query.workMode) {
      return false;
    }
    if (
      query.experience &&
      query.experience !== "ALL" &&
      !job.experienceLevel.toLowerCase().includes(query.experience.toLowerCase())
    ) {
      return false;
    }
    if (q) {
      const hay =
        `${job.title} ${job.companyName} ${job.location} ${job.skills.join(" ")} ${job.sourcePlatform}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (query.sort === "verified") {
    filtered = [...filtered].sort(
      (a, b) => new Date(b.lastVerifiedAt).getTime() - new Date(a.lastVerifiedAt).getTime()
    );
  } else if (query.sort === "company") {
    filtered = [...filtered].sort((a, b) => a.companyName.localeCompare(b.companyName));
  } else {
    filtered = [...filtered].sort(
      (a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
    );
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, totalPages);
  const items = filtered.slice((safePage - 1) * limit, safePage * limit);

  return {
    items,
    total,
    page: safePage,
    limit,
    totalPages,
    totalPublished: allPublished.length,
  };
}

export async function listAllJobsAdmin(): Promise<JobListing[]> {
  await expireOutdatedJobs();
  const db = await getMongoDb();
  if (db) {
    await ensureMongoSeeded(db);
    return (await db
      .collection<JobListing>("jobs")
      .find({}, { projection: { _id: 0 } })
      .sort({ postedAt: -1 })
      .toArray()) as JobListing[];
  }
  return [...readLocalStore().jobs].sort(
    (a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
  );
}

export async function findDuplicateJob(
  dedupeHash: string,
  canonicalUrl: string
): Promise<JobListing | null> {
  const db = await getMongoDb();
  if (db) {
    await ensureMongoSeeded(db);
    const hit = await db.collection<JobListing>("jobs").findOne(
      { $or: [{ dedupeHash }, { canonicalUrl }], status: { $ne: "DUPLICATE" } },
      { projection: { _id: 0 } }
    );
    return hit ?? null;
  }
  const store = readLocalStore();
  return (
    store.jobs.find(
      (j) =>
        j.status !== "DUPLICATE" &&
        (j.dedupeHash === dedupeHash || j.canonicalUrl === canonicalUrl)
    ) ?? null
  );
}

export async function insertOrUpdateJob(job: JobListing): Promise<JobListing> {
  const db = await getMongoDb();
  if (db) {
    await db
      .collection<JobListing>("jobs")
      .updateOne({ id: job.id }, { $set: job }, { upsert: true });
    return job;
  }
  const store = readLocalStore();
  const idx = store.jobs.findIndex((j) => j.id === job.id);
  if (idx >= 0) {
    store.jobs[idx] = job;
  } else {
    store.jobs.unshift(job);
  }
  writeLocalStore(store);
  return job;
}

export async function updateJobStatus(
  id: string,
  status: JobStatus,
  extra?: Partial<JobListing>
): Promise<JobListing | null> {
  const nowIso = new Date().toISOString();
  const db = await getMongoDb();
  if (db) {
    const res = await db.collection<JobListing>("jobs").findOneAndUpdate(
      { id },
      { $set: { status, updatedAt: nowIso, ...extra } },
      { returnDocument: "after", projection: { _id: 0 } }
    );
    return res ?? null;
  }
  const store = readLocalStore();
  const idx = store.jobs.findIndex((j) => j.id === id);
  if (idx < 0) return null;
  store.jobs[idx] = { ...store.jobs[idx], status, updatedAt: nowIso, ...extra };
  writeLocalStore(store);
  return store.jobs[idx];
}

export async function deleteJobById(id: string): Promise<boolean> {
  const db = await getMongoDb();
  if (db) {
    const res = await db.collection("jobs").deleteOne({ id });
    return res.deletedCount > 0;
  }
  const store = readLocalStore();
  const before = store.jobs.length;
  store.jobs = store.jobs.filter((j) => j.id !== id);
  writeLocalStore(store);
  return store.jobs.length < before;
}

export async function purgeExpiredJobs(): Promise<number> {
  const db = await getMongoDb();
  if (db) {
    const res = await db.collection("jobs").deleteMany({ status: "EXPIRED" });
    return res.deletedCount;
  }
  const store = readLocalStore();
  const before = store.jobs.length;
  store.jobs = store.jobs.filter((j) => j.status !== "EXPIRED");
  writeLocalStore(store);
  return before - store.jobs.length;
}

export async function listJobSources(): Promise<JobSource[]> {
  const db = await getMongoDb();
  if (db) {
    await ensureMongoSeeded(db);
    return (await db
      .collection<JobSource>("job_sources")
      .find({}, { projection: { _id: 0 } })
      .toArray()) as JobSource[];
  }
  return readLocalStore().sources;
}

export async function upsertJobSource(source: JobSource): Promise<JobSource> {
  const db = await getMongoDb();
  if (db) {
    await db
      .collection<JobSource>("job_sources")
      .updateOne({ id: source.id }, { $set: source }, { upsert: true });
    return source;
  }
  const store = readLocalStore();
  const idx = store.sources.findIndex((s) => s.id === source.id);
  if (idx >= 0) {
    store.sources[idx] = source;
  } else {
    store.sources.push(source);
  }
  writeLocalStore(store);
  return source;
}

export async function deleteJobSource(id: string): Promise<boolean> {
  const db = await getMongoDb();
  if (db) {
    const res = await db.collection("job_sources").deleteOne({ id });
    return res.deletedCount > 0;
  }
  const store = readLocalStore();
  const before = store.sources.length;
  store.sources = store.sources.filter((s) => s.id !== id);
  writeLocalStore(store);
  return store.sources.length < before;
}

export async function listImportLogs(limit = 20): Promise<JobImportLog[]> {
  const db = await getMongoDb();
  if (db) {
    await ensureMongoSeeded(db);
    return (await db
      .collection<JobImportLog>("job_import_logs")
      .find({}, { projection: { _id: 0 } })
      .sort({ startedAt: -1 })
      .limit(limit)
      .toArray()) as JobImportLog[];
  }
  return [...readLocalStore().logs]
    .sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime())
    .slice(0, limit);
}

export async function appendImportLog(log: JobImportLog): Promise<void> {
  const db = await getMongoDb();
  if (db) {
    await db.collection<JobImportLog>("job_import_logs").insertOne(log);
    return;
  }
  const store = readLocalStore();
  store.logs.unshift(log);
  store.logs = store.logs.slice(0, 50);
  writeLocalStore(store);
}
