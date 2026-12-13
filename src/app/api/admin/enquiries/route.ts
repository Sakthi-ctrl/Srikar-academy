import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, ROLE_PERMISSIONS } from "@/lib/auth";
import { updateEnquiryStatus } from "@/lib/db";
import type { EnquiryStatus } from "@/lib/types";

const ALLOWED_STATUSES = [
  "New",
  "Contacted",
  "Demo Requested",
  "Demo Confirmed",
  "Interested",
  "Follow-up Required",
  "Enrolled",
  "Not Interested",
  "NEW",
  "CONTACTED",
  "COUNSELLED",
  "ENROLLED",
  "ARCHIVED",
];

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session || !ROLE_PERMISSIONS[session.role].canManageEnquiries) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json();
  const id = String(body.id || "");
  const status = String(body.status || "") as EnquiryStatus;
  const notes = typeof body.notes === "string" ? body.notes : undefined;
  const assignedTo =
    typeof body.assignedTo === "string" ? body.assignedTo : undefined;

  if (!id || !ALLOWED_STATUSES.includes(status)) {
    return NextResponse.json(
      { error: "Valid enquiry id and status required." },
      { status: 400 }
    );
  }

  const updated = await updateEnquiryStatus(id, status, notes, assignedTo);
  if (!updated) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }
  return NextResponse.json({ enquiry: updated });
}
