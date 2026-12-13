import crypto from "node:crypto";
import type { JobSourcePlatform, WorkMode } from "@/lib/jobs-types";

const TRACKING_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "fbclid",
  "gclid",
  "trk",
  "ref",
  "refId",
];

export function normalizeUrl(rawUrl: string): {
  valid: boolean;
  canonicalUrl: string;
  applyUrl: string;
  error?: string;
} {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return {
        valid: false,
        canonicalUrl: "",
        applyUrl: "",
        error: "Only HTTP/HTTPS URLs are permitted.",
      };
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host.startsWith("127.") ||
      host.startsWith("10.") ||
      host.startsWith("192.168.")
    ) {
      return {
        valid: false,
        canonicalUrl: "",
        applyUrl: "",
        error: "Private/local network URLs are not allowed.",
      };
    }

    const applyUrl = parsed.toString();
    const canonical = new URL(applyUrl);
    for (const key of TRACKING_PARAMS) {
      canonical.searchParams.delete(key);
    }
    return {
      valid: true,
      applyUrl,
      canonicalUrl: canonical.toString(),
    };
  } catch {
    return {
      valid: false,
      canonicalUrl: "",
      applyUrl: "",
      error: "Malformed job URL.",
    };
  }
}

export function detectPlatformFromUrl(url: string): JobSourcePlatform {
  try {
    const host = new URL(url).hostname.toLowerCase();
    if (host.includes("linkedin.com")) return "LinkedIn";
    if (host.includes("naukri.com")) return "Naukri";
    if (host.includes("indeed.")) return "Indeed";
    if (host.includes("foundit.") || host.includes("monsterindia.")) return "Foundit";
    if (host.includes("internshala.com")) return "Internshala";
    return "Company Careers";
  } catch {
    return "Company Careers";
  }
}

export function computeDedupeHash(
  companyName: string,
  title: string,
  location: string
): string {
  const norm = (v: string) =>
    v
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  const key = `${norm(companyName)}|${norm(title)}|${norm(location)}`;
  return crypto.createHash("sha256").update(key).digest("hex").slice(0, 24);
}

export function normalizeWorkMode(raw?: string, location?: string): WorkMode {
  const text = `${raw ?? ""} ${location ?? ""}`.toLowerCase();
  if (text.includes("remote") || text.includes("work from home")) return "Remote";
  if (text.includes("hybrid")) return "Hybrid";
  return "On-site";
}

const COURSE_KEYWORD_MAP: Array<{ slug: string; keywords: string[] }> = [
  {
    slug: "java-full-stack-development",
    keywords: ["java", "spring", "spring boot", "microservices", "full stack"],
  },
  {
    slug: "python-full-stack-with-genai",
    keywords: ["python", "django", "fastapi", "flask", "react", "node", "typescript"],
  },
  {
    slug: "data-science-with-ai",
    keywords: ["data analyst", "data science", "power bi", "sql", "tableau", "pandas", "excel"],
  },
  {
    slug: "ai-and-machine-learning",
    keywords: ["machine learning", "ai", "genai", "llm", "deep learning", "nlp"],
  },
  {
    slug: "basic-accounting-tally-foundation",
    keywords: ["tally", "accounting", "bookkeeping", "accounts executive", "ledger"],
  },
  {
    slug: "zoho-books",
    keywords: ["zoho books", "zoho", "cloud accounting"],
  },
  {
    slug: "gst-computation-and-return-filing",
    keywords: ["gst", "taxation", "tds", "e-filing", "payroll", "pf", "esi"],
  },
  {
    slug: "ai-digital-marketing-with-neuro-technology",
    keywords: ["digital marketing", "seo", "sem", "performance marketing", "meta ads", "google ads"],
  },
  {
    slug: "ai-powered-ux-ui-design-master-course",
    keywords: ["ui/ux", "ux/ui", "figma", "product design", "ui designer", "ux researcher"],
  },
];

export function mapSkillsToCourses(
  skills: string[],
  title: string,
  description: string
): string[] {
  const haystack = `${skills.join(" ")} ${title} ${description}`.toLowerCase();
  const matched: string[] = [];
  for (const entry of COURSE_KEYWORD_MAP) {
    if (entry.keywords.some((kw) => haystack.includes(kw))) {
      matched.push(entry.slug);
    }
  }
  return matched.slice(0, 3);
}

export async function verifyApplyUrl(url: string): Promise<{
  reachable: boolean;
  statusCode?: number;
  reason?: string;
}> {
  const checked = normalizeUrl(url);
  if (!checked.valid) {
    return { reachable: false, reason: checked.error };
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    let res = await fetch(checked.applyUrl, {
      method: "HEAD",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": "SrikaraAcademy-LinkVerifier/1.0 (+https://srikaraacademy.com)",
      },
    });
    if (res.status === 405) {
      res = await fetch(checked.applyUrl, {
        method: "GET",
        redirect: "follow",
        signal: controller.signal,
      });
    }
    clearTimeout(timeout);

    // 404 / 410 definitely indicate an expired or removed posting.
    // Note: 403/999 from job portals often indicate standard bot-protection headers on HEAD,
    // not a broken link, so we preserve them unless explicitly 404/410.
    if (res.status === 404 || res.status === 410) {
      return {
        reachable: false,
        statusCode: res.status,
        reason: `HTTP ${res.status} (Listing removed or expired)`,
      };
    }
    return { reachable: true, statusCode: res.status };
  } catch (err) {
    return {
      reachable: false,
      reason: err instanceof Error ? err.message : "Network verification failed",
    };
  }
}
