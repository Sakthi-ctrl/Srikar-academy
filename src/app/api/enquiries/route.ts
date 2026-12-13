import { NextRequest, NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";
import { createEnquiry, getEnquiries } from "@/lib/db";
import { getAdminSession, ROLE_PERMISSIONS } from "@/lib/auth";

// Simple sliding-window rate limiter per IP
const submissionBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const recent = (submissionBuckets.get(ip) ?? []).filter(
    (t) => now - t < windowMs
  );
  if (recent.length >= 6) {
    submissionBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  submissionBuckets.set(ip, recent);
  return false;
}

export async function GET() {
  const session = await getAdminSession();
  if (!session || !ROLE_PERMISSIONS[session.role].canManageEnquiries) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const enquiries = await getEnquiries();
  return NextResponse.json({ enquiries });
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message || "Invalid enquiry submission." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    // Honeypot check
    if (data.website && data.website.length > 0) {
      return NextResponse.json(
        { error: "Spam protection triggered." },
        { status: 400 }
      );
    }

    // Optional CRM webhook forward if configured in environment
    let crmSynced = false;
    const crmWebhook = process.env.CRM_WEBHOOK_URL;
    if (crmWebhook) {
      try {
        const crmRes = await fetch(crmWebhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            source: "srikaraacademy.com",
            ...data,
          }),
        });
        crmSynced = crmRes.ok;
      } catch {
        crmSynced = false;
      }
    }

    // Optional Resend email notification if RESEND_API_KEY is configured
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: process.env.NOTIFICATION_FROM_EMAIL || "admissions@srikaraacademy.com",
            to: [process.env.NOTIFICATION_TO_EMAIL || "info@srikaraacademy.com"],
            subject: `[Srikara Academy] New ${data.type}: ${data.fullName}`,
            text: `Name: ${data.fullName}\nMobile: ${data.mobileNumber}\nEmail: ${data.email}\nCourse: ${data.courseTitle || "General"}\nMode: ${data.trainingMode || "Not specified"}\nOrganization: ${data.organization || "N/A"}\nMessage: ${data.message || "N/A"}`,
          }),
        });
      } catch {
        // Non-blocking notification failure; DB record still persists
      }
    }

    const saved = await createEnquiry({
      type: data.type,
      fullName: data.fullName,
      mobileNumber: data.mobileNumber,
      email: data.email || "",
      courseSlug: data.courseSlug || undefined,
      courseTitle: data.courseTitle || undefined,
      trainingMode: data.trainingMode || undefined,
      organization: data.organization || undefined,
      message: data.message || undefined,
      consent: data.consent,
      sourcePage: data.sourcePage || "/",
      crmSynced,
    });

    return NextResponse.json(
      { id: saved.id, status: "received", crmSynced },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process enquiry right now." },
      { status: 500 }
    );
  }
}
