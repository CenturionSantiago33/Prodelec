import { NextResponse } from "next/server";
import { isAdmin, unauthorized } from "@/lib/apiAuth";
import { updateBlockedDomains } from "@/lib/newsletterStore";

export const runtime = "nodejs";

export async function PUT(request: Request) {
  if (!(await isAdmin())) return unauthorized();

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Cuerpo inválido" }, { status: 400 });
  }

  const raw = body.blockedDomains;
  if (!Array.isArray(raw) || !raw.every((item) => typeof item === "string")) {
    return NextResponse.json(
      { error: "blockedDomains debe ser un arreglo de textos" },
      { status: 400 }
    );
  }

  const updated = await updateBlockedDomains(raw);
  return NextResponse.json({
    blockedDomains: updated.blockedDomains,
    subscribers: updated.subscribers,
  });
}

