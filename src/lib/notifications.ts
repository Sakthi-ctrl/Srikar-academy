import type { EnquiryItem } from "@/lib/types";

/**
 * Dispatches an internal admissions notification when a lead, callback, or demo
 * booking is saved. Uses ADMISSIONS_WEBHOOK_URL if configured.
 */
export async function notifyAdmissionsTeam(record: EnquiryItem): Promise<void> {
  const webhookUrl = process.env.ADMISSIONS_WEBHOOK_URL?.trim();
  const payload = {
    event: record.type,
    referenceId: record.referenceId,
    fullName: record.fullName,
    mobileNumber: record.mobileNumber,
    email: record.email,
    courseTitle: record.courseTitle,
    preferredDate: record.preferredDate,
    preferredSlot: record.preferredSlot,
    demoMode: record.demoMode,
    bookingStatus: record.bookingStatus,
    createdAt: record.createdAt,
  };

  console.info("[Srikara Admissions Notification]", JSON.stringify(payload));

  if (!webhookUrl) return;
  try {
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    console.warn("[Srikara Admissions Notification Webhook Error]", err);
  }
}
