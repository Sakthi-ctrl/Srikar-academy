import crypto from "node:crypto";
import { cookies } from "next/headers";
import type { AdminRole, AdminSessionUser } from "@/lib/types";

const COOKIE_NAME = "srikara_admin_session";
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET ||
  "srikara-academy-coimbatore-session-signing-key-2026";

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, expectedHex] = storedHash.split(":");
  if (!salt || !expectedHex) return false;
  const derived = crypto.scryptSync(password, salt, 32).toString("hex");
  const expectedBuf = Buffer.from(expectedHex, "hex");
  const actualBuf = Buffer.from(derived, "hex");
  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(12).toString("hex");
  const derived = crypto.scryptSync(password, salt, 32).toString("hex");
  return `${salt}:${derived}`;
}

export function signSessionToken(user: AdminSessionUser): string {
  const payload = {
    ...user,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string): AdminSessionUser | null {
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;
  const expectedSig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(encoded)
    .digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as AdminSessionUser & { exp: number };
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return {
      id: parsed.id,
      email: parsed.email,
      name: parsed.name,
      role: parsed.role,
    };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export const ADMIN_COOKIE_NAME = COOKIE_NAME;

export const ROLE_PERMISSIONS: Record<
  AdminRole,
  {
    label: string;
    canManageCourses: boolean;
    canManageBlogs: boolean;
    canManageStoriesAndTestimonials: boolean;
    canManageSiteContent: boolean;
    canManageMedia: boolean;
    canManageSeo: boolean;
    canManageEnquiries: boolean;
  }
> = {
  SUPER_ADMIN: {
    label: "Super Admin",
    canManageCourses: true,
    canManageBlogs: true,
    canManageStoriesAndTestimonials: true,
    canManageSiteContent: true,
    canManageMedia: true,
    canManageSeo: true,
    canManageEnquiries: true,
  },
  CONTENT_MANAGER: {
    label: "Content Manager",
    canManageCourses: true,
    canManageBlogs: true,
    canManageStoriesAndTestimonials: true,
    canManageSiteContent: true,
    canManageMedia: true,
    canManageSeo: false,
    canManageEnquiries: false,
  },
  ADMISSIONS_MANAGER: {
    label: "Admissions Manager",
    canManageCourses: false,
    canManageBlogs: false,
    canManageStoriesAndTestimonials: false,
    canManageSiteContent: false,
    canManageMedia: false,
    canManageSeo: false,
    canManageEnquiries: true,
  },
  MARKETING_MANAGER: {
    label: "Marketing Manager",
    canManageCourses: false,
    canManageBlogs: true,
    canManageStoriesAndTestimonials: true,
    canManageSiteContent: true,
    canManageMedia: true,
    canManageSeo: true,
    canManageEnquiries: true,
  },
};
