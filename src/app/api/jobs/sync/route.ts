import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { syncAllEnabledSources } from "@/lib/job-aggregator";

export async function POST(req: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  const headerSecret = req.headers.get("x-cron-secret");
  const session = await getAdminSession();

  const authorized =
    Boolean(session) || (Boolean(cronSecret) && headerSecret === cronSecret);

  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let force = false;
  try {
    const body = (await req.json()) as { force?: boolean };
    force = Boolean(body?.force);
  } catch {
    force = false;
  }

  const logs = await syncAllEnabledSources(force);
  return NextResponse.json({ ok: true, logs });
}
