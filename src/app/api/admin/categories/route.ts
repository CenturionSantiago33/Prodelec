import { NextResponse } from "next/server";
import { isAdmin, unauthorized } from "@/lib/apiAuth";
import { addAdminCategory, getCatalogData } from "@/lib/catalogStore";
import type { Category, Niche } from "@/types";

export const runtime = "nodejs";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const VALID_NICHES: Niche[] = ["agua", "saneamiento", "riego", "gas"];

export async function GET() {
  if (!(await isAdmin())) return unauthorized();
  const { categories, products } = await getCatalogData();
  return NextResponse.json({ categories, products });
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return unauthorized();
  const body = await req.json().catch(() => ({}));
  const { categories } = await getCatalogData();

  const name = String(body?.name ?? "Familia nueva").trim() || "Familia nueva";
  const slug = String(body?.slug ?? "").trim() || slugify(name) || `familia-${Date.now()}`;
  const id = String(body?.id ?? "").trim() || slug;

  if (categories.some((c) => c.id === id)) {
    return NextResponse.json(
      { ok: false, error: "Ya existe una familia con ese identificador" },
      { status: 400 }
    );
  }

  const niches = Array.isArray(body?.niches)
    ? body.niches.filter((n: unknown): n is Niche => VALID_NICHES.includes(n as Niche))
    : undefined;

  const subcategories = Array.isArray(body?.subcategories)
    ? body.subcategories.map((s: unknown) => String(s).trim()).filter(Boolean)
    : undefined;

  const description = body?.description ? String(body.description) : undefined;

  const category: Category = {
    id,
    name,
    slug,
    description,
    image: body?.image ? String(body.image).trim() : undefined,
    color: body?.color ? String(body.color).trim() : undefined,
    niches: niches && niches.length > 0 ? niches : undefined,
    subcategories: subcategories && subcategories.length > 0 ? subcategories : undefined,
    technicalSheet: body?.technicalSheet ? String(body.technicalSheet).trim() : undefined,
    order:
      typeof body?.order === "number" && !Number.isNaN(body.order)
        ? body.order
        : categories.length + 1,
    nameI18n: { es: name, en: name, pt: name, zh: name },
    ...(description
      ? { descriptionI18n: { es: description, en: description, pt: description, zh: description } }
      : {}),
    ...(subcategories && subcategories.length > 0
      ? {
          subcategoriesI18n: {
            es: subcategories,
            en: subcategories,
            pt: subcategories,
            zh: subcategories,
          },
        }
      : {}),
  };

  await addAdminCategory(category);
  return NextResponse.json({ ok: true, category });
}
