import { NextResponse } from "next/server";
import { isAdmin, unauthorized } from "@/lib/apiAuth";
import {
  deleteSubscriber,
  updateSubscriber,
  type SubscriberStatus,
} from "@/lib/newsletterStore";

export const runtime = "nodejs";

const VALID_STATUSES: SubscriberStatus[] = ["pending", "approved", "rejected"];

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin())) return unauthorized();

  const { id } = await context.params;
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Cuerpo inválido" }, { status: 400 });
  }

  const status =
    typeof body.status === "string" &&
    VALID_STATUSES.includes(body.status as SubscriberStatus)
      ? (body.status as SubscriberStatus)
      : undefined;
  const notes = typeof body.notes === "string" ? body.notes : undefined;

  if (!status && notes === undefined) {
    return NextResponse.json({ error: "Sin cambios para aplicar" }, { status: 400 });
  }

  const updated = await updateSubscriber(id, { status, notes });
  if (!updated) {
    return NextResponse.json({ error: "Suscriptor no encontrado" }, { status: 404 });
  }

  return NextResponse.json({ subscriber: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin())) return unauthorized();

  const { id } = await context.params;
  const deleted = await deleteSubscriber(id);
  if (!deleted) {
    return NextResponse.json({ error: "Suscriptor no encontrado" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}

