export type JobSourcePlatform =
  | "LinkedIn"
  | "Naukri"
  | "Indeed"
  | "Foundit"
  | "Internshala"
  | "Company Careers"
  | "Authorized API";

export type JobProviderType =
  | "MANUAL_URLS"
  | "REMOTIVE_API"
  | "ARBEITNOW_API"
  | "ADZUNA_API"
  | "AUTHORIZED_JSON_FEED";

export type JobStatus =
  | "PUBLISHED"
  | "EXPIRED"
  | "BROKEN_LINK"
  | "DUPLICATE"
  | "DRAFT";

export type WorkMode = "On-site" | "Hybrid" | "Remote";

export type EmploymentType =
  | "Full-Time"
  | "Internship"
  | "Contract"
  | "Part-Time";

export interface JobSource {
  id: string;
  name: string;
  platform: JobSourcePlatform;
  providerType: JobProviderType;
  apiEndpoint?: string;
  licensedAttribution: string;
  enabled: boolean;
  rateLimitPerHour: number;
  syncIntervalMinutes: number;
  lastSyncAt?: string;
  lastSyncStatus?: "SUCCESS" | "PARTIAL" | "FAILED" | "RATE_LIMITED";
  lastSyncMessage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface JobListing {
  id: string;
  dedupeHash: string;
  externalJobId?: string;
  sourceId: string;
  sourcePlatform: JobSourcePlatform;
  sourceAttribution: string;
  title: string;
  companyName: string;
  companyLogo?: string;
  location: string;
  workMode: WorkMode;
  salaryDisplay?: string;
  experienceLevel: string;
  employmentType: EmploymentType;
  skills: string[];
  recommendedCourseSlugs: string[];
  description: string;
  applyUrl: string;
  canonicalUrl: string;
  postedAt: string;
  lastVerifiedAt: string;
  expiresAt: string;
  status: JobStatus;
  httpStatusCode?: number;
  isDuplicateOf?: string;
  createdAt: string;
  updatedAt: string;
}

export interface JobImportLog {
  id: string;
  sourceId: string;
  sourceName: string;
  platform: JobSourcePlatform;
  startedAt: string;
  finishedAt: string;
  status: "SUCCESS" | "PARTIAL" | "FAILED" | "RATE_LIMITED";
  importedCount: number;
  updatedCount: number;
  duplicateCount: number;
  failedCount: number;
  expiredCount: number;
  failedUrls: Array<{ url: string; reason: string }>;
  message: string;
}
