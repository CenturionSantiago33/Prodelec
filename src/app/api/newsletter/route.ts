import { NextResponse } from "next/server";
import { addSubscriber } from "@/lib/newsletterStore";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Formato de solicitud inválido." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const sector = typeof body.sector === "string" ? body.sector.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Ingresá un correo electrónico válido." },
      { status: 400 }
    );
  }
  if (name.length < 2) {
    return NextResponse.json(
      { error: "Ingresá tu nombre y apellido." },
      { status: 400 }
    );
  }
  if (company.length < 2) {
    return NextResponse.json(
      { error: "Indicá tu empresa, prestataria u organismo." },
      { status: 400 }
    );
  }
  if (!sector) {
    return NextResponse.json(
      { error: "Seleccioná el rubro o actividad." },
      { status: 400 }
    );
  }

  const result = await addSubscriber({ name, company, sector, email });

  if (!result.ok && result.reason === "duplicate") {
    return NextResponse.json(
      {
        ok: true,
        alreadySubscribed: true,
        status: result.subscriber.status,
      },
      { status: 200 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      alreadySubscribed: false,
      status: result.subscriber.status,
    },
    { status: 201 }
  );
}

