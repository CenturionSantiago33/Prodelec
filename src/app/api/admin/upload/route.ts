import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { isAdmin, unauthorized } from "@/lib/apiAuth";
import { writeKV } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_TYPES = new Set([
  "image/webp",
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/gif",
]);

const MAX_BASE64_LENGTH = 900_000; // ~675 KB binario, seguro para límite de 1 MB en Upstash Redis

export async function POST(req: Request) {
  if (!(await isAdmin())) return unauthorized();

  let body: { dataUrl?: unknown };
  try {
    body = (await req.json()) as { dataUrl?: unknown };
  } catch {
    return NextResponse.json({ ok: false, error: "Solicitud inválida" }, { status: 400 });
  }

  const dataUrl = typeof body.dataUrl === "string" ? body.dataUrl : "";
  const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=]+)$/);
  if (!match) {
    return NextResponse.json(
      { ok: false, error: "Formato de imagen no válido" },
      { status: 400 }
    );
  }

  const contentType = match[1].toLowerCase() === "image/jpg" ? "image/jpeg" : match[1].toLowerCase();
  const base64 = match[2];

  if (!ALLOWED_TYPES.has(contentType)) {
    return NextResponse.json(
      { ok: false, error: "Tipo de imagen no soportado (usá JPG, PNG o WebP)" },
      { status: 400 }
    );
  }

  if (base64.length > MAX_BASE64_LENGTH) {
    return NextResponse.json(
      { ok: false, error: "La imagen es demasiado pesada. Intentá con una de menor resolución." },
      { status: 413 }
    );
  }

  const id = `img-${randomUUID().replace(/-/g, "").slice(0, 14)}`;

  try {
    await writeKV(`prodelec:media:${id}`, `media/${id}.json`, {
      contentType,
      base64,
      createdAt: new Date().toISOString(),
    });
    return NextResponse.json({ ok: true, id, url: `/api/media/${id}` });
  } catch (err) {
    console.error("[admin/upload POST]", err);
    return NextResponse.json(
      { ok: false, error: "No se pudo guardar la imagen en el almacenamiento" },
      { status: 500 }
    );
  }
}
