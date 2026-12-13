import { NextRequest, NextResponse } from "next/server";
import { createEnquiry } from "@/lib/db";
import { notifyAdmissionsTeam } from "@/lib/notifications";
import { enquirySchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.consent) {
      return NextResponse.json(
        { error: "Please confirm your consent to be contacted by Srikara Academy." },
        { status: 400 }
      );
    }

    const parsed = enquirySchema.safeParse({
      ...body,
      type: "CALLBACK_REQUEST",
      consent: true,
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Please check your callback details.",
        },
        { status: 400 }
      );
    }

    const record = await createEnquiry({
      type: "CALLBACK_REQUEST",
      fullName: parsed.data.fullName,
      mobileNumber: parsed.data.mobileNumber,
      email: parsed.data.email || "",
      courseTitle: parsed.data.courseTitle || "General Admissions",
      preferredDate: parsed.data.preferredDate || undefined,
      preferredSlot: parsed.data.preferredSlot || undefined,
      message: parsed.data.message || undefined,
      conversationSummary: parsed.data.conversationSummary || undefined,
      consent: true,
      status: "New",
      sourcePage: "chatbot-callback",
    });

    await notifyAdmissionsTeam(record);

    return NextResponse.json(
      {
        referenceId: record.referenceId,
        message:
          "Thank you! Your callback request has been submitted successfully. Our admissions team will contact you after reviewing your request.",
        callback: record,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to submit callback request." },
      { status: 500 }
    );
  }
}
