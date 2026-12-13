import { NextResponse } from "next/server";
import { getKnowledgeBase } from "@/lib/knowledge-base";

export const dynamic = "force-dynamic";

export async function GET() {
  const kb = await getKnowledgeBase();
  return NextResponse.json(kb);
}
