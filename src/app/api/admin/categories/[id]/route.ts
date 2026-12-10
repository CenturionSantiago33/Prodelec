import { NextResponse } from "next/server";
import { isAdmin, unauthorized } from "@/lib/apiAuth";
import {
  deleteAdminCategory,
  getCatalogData,
  updateAdminCategory,
} from "@/lib/catalogStore";
import type { Category, Niche } from "@/types";

export const runtime = "nodejs";

const VALID_NICHES: Niche[] = ["agua", "saneamiento", "riego", "gas"];

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await params;
  const body = await req.json().catch(() => ({}));

  const { categories } = await getCatalogData();
  const current = categories.find((c) => c.id === id);
  if (!current) {
    return NextResponse.json({ ok: false, error: "Familia no encontrada" }, { status: 404 });
  }

  const nextName = body?.name !== undefined ? String(body.name).trim() : current.name;
  const nextDescription =
    body?.description !== undefined ? String(body.description) : current.description;
  const nextSubcategories =
    body?.subcategories !== undefined
      ? Array.isArray(body.subcategories)
        ? body.subcategories.map((s: unknown) => String(s).trim()).filter(Boolean)
        : current.subcategories
      : current.subcategories;

  const nextNiches =
    body?.niches !== undefined
      ? Array.isArray(body.niches)
        ? body.niches.filter((n: unknown): n is Niche => VALID_NICHES.includes(n as Niche))
        : current.niches
      : current.niches;

  const patch: Partial<Category> = {
    ...(body?.name !== undefined ? { name: nextName } : {}),
    ...(body?.slug !== undefined ? { slug: String(body.slug).trim() || current.slug } : {}),
    ...(body?.description !== undefined ? { description: nextDescription } : {}),
    ...(body?.image !== undefined ? { image: String(body.image).trim() || undefined } : {}),
    ...(body?.color !== undefined ? { color: String(body.color).trim() || undefined } : {}),
    ...(body?.technicalSheet !== undefined
      ? { technicalSheet: String(body.technicalSheet).trim() || undefined }
      : {}),
    ...(body?.order !== undefined
      ? {
          order:
            typeof body.order === "number" && !Number.isNaN(body.order)
              ? body.order
              : current.order,
        }
      : {}),
    ...(nextNiches !== undefined ? { niches: nextNiches } : {}),
    ...(nextSubcategories !== undefined ? { subcategories: nextSubcategories } : {}),
  };

  if (body?.name !== undefined && current.nameI18n) {
    patch.nameI18n = { ...current.nameI18n, es: nextName };
  }
  if (body?.description !== undefined && current.descriptionI18n) {
    patch.descriptionI18n = { ...current.descriptionI18n, es: nextDescription ?? "" };
  }
  if (body?.subcategories !== undefined && current.subcategoriesI18n && nextSubcategories) {
    patch.subcategoriesI18n = { ...current.subcategoriesI18n, es: nextSubcategories };
  }

  const category = await updateAdminCategory(id, patch);
  if (!category) {
    return NextResponse.json({ ok: false, error: "Familia no encontrada" }, { status: 404 });
  }
  return NextResponse.json({ ok: true, category });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await params;
  await deleteAdminCategory(id);
  return NextResponse.json({ ok: true });
}
