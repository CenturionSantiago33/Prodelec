import { NextResponse } from "next/server";
import { getCatalogData } from "@/lib/catalogStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Catálogo público: categorías + productos + novedades (con los cambios del admin). */
export async function GET() {
  const { categories, products, novelties } = await getCatalogData();
  return NextResponse.json(
    { categories, products, novelties },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
