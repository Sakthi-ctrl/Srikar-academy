import { NextRequest, NextResponse } from "next/server";
import { createEnquiry } from "@/lib/db";
import { notifyAdmissionsTeam } from "@/lib/notifications";
import { enquirySchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = enquirySchema.safeParse({
      ...body,
      type: "COURSE_ENQUIRY",
      consent: body.consent ?? true,
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Please check your enquiry details.",
        },
        { status: 400 }
      );
    }

    const record = await createEnquiry({
      type: "COURSE_ENQUIRY",
      enquiryCategory: parsed.data.enquiryCategory || "General Enquiry",
      fullName: parsed.data.fullName,
      mobileNumber: parsed.data.mobileNumber,
      email: parsed.data.email || "",
      courseTitle: parsed.data.courseTitle || "General Enquiry",
      message: parsed.data.message || "",
      conversationSummary: parsed.data.conversationSummary || undefined,
      consent: true,
      status: "New",
      sourcePage: "chatbot-enquiry",
    });

    await notifyAdmissionsTeam(record);

    return NextResponse.json(
      {
        referenceId: record.referenceId,
        message: `Your enquiry has been saved! Your reference ID is ${record.referenceId}. Our admissions team will respond shortly.`,
        enquiry: record,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to save your enquiry." },
      { status: 500 }
    );
  }
}
