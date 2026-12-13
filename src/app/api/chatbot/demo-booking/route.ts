import { NextRequest, NextResponse } from "next/server";
import {
  createExternalCalendarBooking,
  getAvailabilityForDate,
  getCalendarConfig,
} from "@/lib/calendar";
import { createEnquiry, rescheduleDemoBooking } from "@/lib/db";
import { notifyAdmissionsTeam } from "@/lib/notifications";
import { enquirySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const dateParam = req.nextUrl.searchParams.get("date") || "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
    return NextResponse.json(
      { error: "Valid date (YYYY-MM-DD) is required." },
      { status: 400 }
    );
  }

  // Reject past dates in Asia/Kolkata
  const todayIst = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());
  if (dateParam < todayIst) {
    return NextResponse.json({
      date: dateParam,
      timezone: "Asia/Kolkata",
      calendarConfigured: getCalendarConfig().configured,
      provider: getCalendarConfig().provider,
      isClosedDay: true,
      slots: [],
      notice: "Past dates are unavailable. Please choose today or a future date.",
    });
  }

  const availability = await getAvailabilityForDate(dateParam);
  return NextResponse.json(availability);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const preferredDate = String(body.preferredDate || "").trim();
    const preferredSlot = String(body.preferredSlot || "").trim();
    const demoMode =
      body.demoMode === "In-Person (Coimbatore)"
        ? ("In-Person (Coimbatore)" as const)
        : ("Online" as const);

    if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate) || !preferredSlot) {
      return NextResponse.json(
        { error: "Please select a valid preferred date and time slot." },
        { status: 400 }
      );
    }

    const parsed = enquirySchema.safeParse({
      ...body,
      type: "DEMO_BOOKING",
      preferredDate,
      preferredSlot,
      demoMode,
      consent: body.consent ?? true,
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Please check your demo booking details.",
        },
        { status: 400 }
      );
    }

    // Prevent double-booking for the exact date + slot
    const availability = await getAvailabilityForDate(preferredDate);
    const matchingSlot = availability.slots.find(
      (s) => s.label === preferredSlot
    );
    if (matchingSlot && !matchingSlot.available) {
      return NextResponse.json(
        {
          error:
            "This time slot has just been reserved. Please choose another available slot.",
        },
        { status: 409 }
      );
    }

    // Attempt external calendar booking ONLY if configured
    const cfg = getCalendarConfig();
    let calendarEventId: string | undefined;
    let bookingStatus: "CONFIRMED" | "REQUESTED" = "REQUESTED";
    let leadStatus: "Demo Confirmed" | "Demo Requested" = "Demo Requested";

    if (cfg.configured) {
      const createdEvent = await createExternalCalendarBooking({
        fullName: parsed.data.fullName,
        email: parsed.data.email || undefined,
        mobileNumber: parsed.data.mobileNumber,
        courseTitle: parsed.data.courseTitle || "General Demo",
        demoMode,
        preferredDate,
        preferredSlot,
      });

      if (!createdEvent) {
        return NextResponse.json(
          {
            error:
              "Unable to confirm slot with the calendar provider right now. Please try another slot or request a callback.",
          },
          { status: 502 }
        );
      }

      calendarEventId = createdEvent.eventId;
      bookingStatus = "CONFIRMED";
      leadStatus = "Demo Confirmed";
    }

    const record = await createEnquiry({
      type: "DEMO_BOOKING",
      fullName: parsed.data.fullName,
      mobileNumber: parsed.data.mobileNumber,
      email: parsed.data.email || "",
      courseSlug: parsed.data.courseSlug || undefined,
      courseTitle: parsed.data.courseTitle || "General Demo",
      trainingMode:
        demoMode === "In-Person (Coimbatore)"
          ? "Classroom (Coimbatore)"
          : "Live Online",
      preferredDate,
      preferredSlot,
      demoMode,
      bookingStatus,
      calendarProvider: cfg.provider,
      calendarEventId,
      conversationSummary: parsed.data.conversationSummary || undefined,
      message: parsed.data.message || `Demo request (${demoMode})`,
      consent: true,
      status: leadStatus,
      sourcePage: "chatbot-demo-booking",
    });

    await notifyAdmissionsTeam(record);

    return NextResponse.json(
      {
        referenceId: record.referenceId,
        bookingStatus,
        calendarConfirmed: bookingStatus === "CONFIRMED",
        timezone: "Asia/Kolkata",
        message:
          bookingStatus === "CONFIRMED"
            ? `Your free demo session is confirmed for ${preferredDate} (${preferredSlot})!`
            : `Your preferred demo slot (${preferredDate}, ${preferredSlot}) has been recorded as a booking request. Our admissions team will contact you to confirm the session.`,
        booking: record,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process demo booking right now." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const referenceId = String(body.referenceId || "").trim();
    const preferredDate = String(body.preferredDate || "").trim();
    const preferredSlot = String(body.preferredSlot || "").trim();
    const demoMode =
      body.demoMode === "In-Person (Coimbatore)" || body.demoMode === "Online"
        ? body.demoMode
        : undefined;

    if (!referenceId || !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate) || !preferredSlot) {
      return NextResponse.json(
        { error: "Reference ID, valid new date, and time slot are required." },
        { status: 400 }
      );
    }

    const availability = await getAvailabilityForDate(preferredDate);
    const slot = availability.slots.find((s) => s.label === preferredSlot);
    if (slot && !slot.available) {
      return NextResponse.json(
        { error: "That time slot is no longer available." },
        { status: 409 }
      );
    }

    const updated = await rescheduleDemoBooking(
      referenceId,
      preferredDate,
      preferredSlot,
      demoMode
    );
    if (!updated) {
      return NextResponse.json(
        { error: "Booking reference not found." },
        { status: 404 }
      );
    }

    await notifyAdmissionsTeam(updated);

    return NextResponse.json({
      booking: updated,
      message: `Your demo booking request (${updated.referenceId}) has been updated to ${preferredDate} (${preferredSlot}). Our admissions team will confirm your updated slot.`,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to reschedule demo booking." },
      { status: 500 }
    );
  }
}
