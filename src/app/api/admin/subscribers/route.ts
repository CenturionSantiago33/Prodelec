import { NextResponse } from "next/server";
import { isAdmin, unauthorized } from "@/lib/apiAuth";
import { getNewsletterData } from "@/lib/newsletterStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) return unauthorized();

  const data = await getNewsletterData();
  const counts = {
    total: data.subscribers.length,
    pending: data.subscribers.filter((s) => s.status === "pending").length,
    approved: data.subscribers.filter((s) => s.status === "approved").length,
    rejected: data.subscribers.filter((s) => s.status === "rejected").length,
    flagged: data.subscribers.filter((s) => s.flag !== null).length,
  };

  return NextResponse.json({
    subscribers: data.subscribers,
    blockedDomains: data.blockedDomains,
    counts,
  });
}

