import { getDemoBookingsByDate } from "@/lib/db";

export const DEFAULT_TIMEZONE = "Asia/Kolkata";

export interface DemoSlot {
  id: string;
  label: string;
  startHour24: number;
  available: boolean;
}

export interface CalendarAvailabilityResult {
  date: string;
  timezone: string;
  calendarConfigured: boolean;
  provider: "google_calendar" | "calendly" | "manual_request";
  isClosedDay: boolean;
  slots: DemoSlot[];
  notice: string;
}

const STANDARD_WEEKDAY_WINDOWS: Omit<DemoSlot, "available">[] = [
  { id: "10:00", label: "10:00 AM – 10:45 AM IST", startHour24: 10 },
  { id: "11:30", label: "11:30 AM – 12:15 PM IST", startHour24: 11 },
  { id: "14:30", label: "02:30 PM – 03:15 PM IST", startHour24: 14 },
  { id: "16:30", label: "04:30 PM – 05:15 PM IST", startHour24: 16 },
  { id: "18:30", label: "06:30 PM – 07:15 PM IST", startHour24: 18 },
];

const SUNDAY_WINDOWS: Omit<DemoSlot, "available">[] = [
  { id: "10:00", label: "10:00 AM – 10:45 AM IST", startHour24: 10 },
  { id: "11:30", label: "11:30 AM – 12:15 PM IST", startHour24: 11 },
];

export function getCalendarConfig() {
  const googleCalId = process.env.GOOGLE_CALENDAR_ID?.trim();
  const googleToken = process.env.GOOGLE_CALENDAR_ACCESS_TOKEN?.trim();
  if (googleCalId && googleToken) {
    return { configured: true, provider: "google_calendar" as const };
  }
  const calendlyToken = process.env.CALENDLY_API_TOKEN?.trim();
  const calendlyUri = process.env.CALENDLY_EVENT_TYPE_URI?.trim();
  if (calendlyToken && calendlyUri) {
    return { configured: true, provider: "calendly" as const };
  }
  return { configured: false, provider: "manual_request" as const };
}

/**
 * Checks real availability for a YYYY-MM-DD date in Asia/Kolkata.
 * - Queries Google Calendar FreeBusy API if configured.
 * - Always excludes slots already booked in our database to prevent double-booking.
 * - Never fabricates confirmed availability when no external calendar is connected.
 */
export async function getAvailabilityForDate(
  dateStr: string
): Promise<CalendarAvailabilityResult> {
  const cfg = getCalendarConfig();
  const parsed = new Date(`${dateStr}T00:00:00+05:30`);
  const dayOfWeek = Number.isNaN(parsed.getTime()) ? -1 : parsed.getUTCDay();

  // Base windows aligned with published operating hours (Sun closes 12:30 PM)
  const windows =
    dayOfWeek === 0 ? SUNDAY_WINDOWS : STANDARD_WEEKDAY_WINDOWS;

  const existingBookings = await getDemoBookingsByDate(dateStr);
  const bookedLabels = new Set(existingBookings.map((b) => b.preferredSlot));

  let busyIntervals: Array<{ start: number; end: number }> = [];

  if (cfg.provider === "google_calendar") {
    try {
      const res = await fetch(
        "https://www.googleapis.com/calendar/v3/freeBusy",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.GOOGLE_CALENDAR_ACCESS_TOKEN}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            timeMin: `${dateStr}T00:00:00+05:30`,
            timeMax: `${dateStr}T23:59:59+05:30`,
            timeZone: DEFAULT_TIMEZONE,
            items: [{ id: process.env.GOOGLE_CALENDAR_ID }],
          }),
        }
      );
      if (res.ok) {
        const json = (await res.json()) as {
          calendars?: Record<
            string,
            { busy?: Array<{ start: string; end: string }> }
          >;
        };
        const busy =
          json.calendars?.[process.env.GOOGLE_CALENDAR_ID || ""]?.busy ?? [];
        busyIntervals = busy.map((b) => ({
          start: new Date(b.start).getTime(),
          end: new Date(b.end).getTime(),
        }));
      }
    } catch {
      // Fall back to DB double-booking protection if external network fails
    }
  }

  const slots: DemoSlot[] = windows.map((w) => {
    const slotStart = new Date(
      `${dateStr}T${String(w.startHour24).padStart(2, "0")}:00:00+05:30`
    ).getTime();
    const slotEnd = slotStart + 45 * 60 * 1000;
    const overlapsGoogle = busyIntervals.some(
      (b) => slotStart < b.end && slotEnd > b.start
    );
    const alreadyBookedInDb = bookedLabels.has(w.label);
    return {
      ...w,
      available: !overlapsGoogle && !alreadyBookedInDb,
    };
  });

  return {
    date: dateStr,
    timezone: DEFAULT_TIMEZONE,
    calendarConfigured: cfg.configured,
    provider: cfg.provider,
    isClosedDay: false,
    slots,
    notice: cfg.configured
      ? "Live calendar slots retrieved in Asia/Kolkata (IST)."
      : "Live calendar sync is not connected. Select a preferred date and time window to submit a demo booking request — our admissions team will confirm your slot.",
  };
}

/**
 * Creates an external calendar event when Google Calendar is configured.
 * Returns null if not configured or if creation fails (never fabricates confirmation).
 */
export async function createExternalCalendarBooking(input: {
  fullName: string;
  email?: string;
  mobileNumber: string;
  courseTitle: string;
  demoMode: string;
  preferredDate: string;
  preferredSlot: string;
}): Promise<{ eventId: string } | null> {
  const cfg = getCalendarConfig();
  if (cfg.provider !== "google_calendar") return null;

  const hourMatch = input.preferredSlot.match(/^(\d{2}):(\d{2})\s*(AM|PM)/i);
  let hour = 10;
  let minute = 0;
  if (hourMatch) {
    hour = Number(hourMatch[1]);
    minute = Number(hourMatch[2]);
    const meridiem = hourMatch[3].toUpperCase();
    if (meridiem === "PM" && hour < 12) hour += 12;
    if (meridiem === "AM" && hour === 12) hour = 0;
  }

  const startIso = `${input.preferredDate}T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00+05:30`;
  const endDate = new Date(new Date(startIso).getTime() + 45 * 60 * 1000);

  try {
    const res = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(
        process.env.GOOGLE_CALENDAR_ID || ""
      )}/events`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.GOOGLE_CALENDAR_ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          summary: `Srikara Free Demo: ${input.courseTitle} (${input.fullName})`,
          description: `Mode: ${input.demoMode}\nStudent: ${input.fullName}\nMobile: ${input.mobileNumber}\nEmail: ${input.email || "Not provided"}`,
          start: { dateTime: startIso, timeZone: DEFAULT_TIMEZONE },
          end: { dateTime: endDate.toISOString(), timeZone: DEFAULT_TIMEZONE },
        }),
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { id?: string };
    return data.id ? { eventId: data.id } : null;
  } catch {
    return null;
  }
}
