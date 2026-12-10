import { NextResponse } from "next/server";
import { isAdmin, unauthorized } from "@/lib/apiAuth";
import { deleteAdminProduct, updateAdminProduct } from "@/lib/catalogStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await params;
  const body = await req.json().catch(() => ({}));

  try {
    const updated = await updateAdminProduct(id, body);
    if (!updated) {
      return NextResponse.json({ ok: false, error: "Producto no encontrado" }, { status: 404 });
    }
    return NextResponse.json({ ok: true, product: updated });
  } catch (err) {
    console.error("[admin/products PUT]", err);
    return NextResponse.json(
      { ok: false, error: "Error actualizando el producto en almacenamiento" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await params;

  try {
    const deleted = await deleteAdminProduct(id);
    if (!deleted) {
      return NextResponse.json({ ok: false, error: "Producto no encontrado" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[admin/products DELETE]", err);
    return NextResponse.json(
      { ok: false, error: "Error eliminando el producto en almacenamiento" },
      { status: 500 }
    );
  }
}
