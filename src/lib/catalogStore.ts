/**
 * Capa de datos del catálogo + analítica.
 *
 * `products.ts` es la semilla base y los cambios del panel `/admin` se persisten
 * como deltas (`deletedProductIds`, `addedProducts`, `editedProducts`), más
 * `novelties` y `analytics`, en Upstash Redis (producción) o `data/db.json` (local).
 */
import { categories as seedCategories, products as seedProducts } from "@/data/products";
import { novelties as seedNovelties, type Novelty } from "@/data/novelties";
import type { Category, Product } from "@/types";
import { readDB, writeDB } from "./db";

export interface ViewEvent {
  path: string;
  ts: number;
  date: string; // YYYY-MM-DD
}

export interface CatalogDB {
  categories: Category[];
  products: Product[];
  novelties: Novelty[];
  analytics: { views: ViewEvent[] };
}

interface PersistedDB {
  analytics?: { views: ViewEvent[] };
  novelties?: Novelty[];
  deletedProductIds?: string[];
  addedProducts?: Product[];
  editedProducts?: Record<string, Partial<Product>>;
  deletedCategoryIds?: string[];
  addedCategories?: Category[];
  editedCategories?: Record<string, Partial<Category>>;
}

const MAX_VIEWS = 20000;

async function readPersisted(): Promise<PersistedDB> {
  const raw = await readDB<PersistedDB>({});
  return {
    analytics: raw.analytics ?? { views: [] },
    novelties: Array.isArray(raw.novelties) ? raw.novelties : undefined,
    deletedProductIds: Array.isArray(raw.deletedProductIds) ? raw.deletedProductIds : [],
    addedProducts: Array.isArray(raw.addedProducts) ? raw.addedProducts : [],
    editedProducts:
      raw.editedProducts && typeof raw.editedProducts === "object" ? raw.editedProducts : {},
    deletedCategoryIds: Array.isArray(raw.deletedCategoryIds) ? raw.deletedCategoryIds : [],
    addedCategories: Array.isArray(raw.addedCategories) ? raw.addedCategories : [],
    editedCategories:
      raw.editedCategories && typeof raw.editedCategories === "object" ? raw.editedCategories : {},
  };
}

function mergeCategories(persisted: PersistedDB): Category[] {
  const deletedSet = new Set(persisted.deletedCategoryIds ?? []);
  const edits = persisted.editedCategories ?? {};

  const base = seedCategories
    .filter((c) => !deletedSet.has(c.id))
    .map((c) => (edits[c.id] ? { ...c, ...edits[c.id], id: c.id } : c));

  const added = (persisted.addedCategories ?? [])
    .filter((c) => !deletedSet.has(c.id))
    .map((c) => (edits[c.id] ? { ...c, ...edits[c.id], id: c.id } : c));

  return [...base, ...added];
}

function mergeProducts(persisted: PersistedDB): Product[] {
  const deletedSet = new Set(persisted.deletedProductIds ?? []);
  const edits = persisted.editedProducts ?? {};

  const base = seedProducts
    .filter((p) => !deletedSet.has(p.id))
    .map((p) => (edits[p.id] ? { ...p, ...edits[p.id], id: p.id } : p));

  const added = (persisted.addedProducts ?? [])
    .filter((p) => !deletedSet.has(p.id))
    .map((p) => (edits[p.id] ? { ...p, ...edits[p.id], id: p.id } : p));

  return [...added, ...base];
}

export async function getCatalogData(): Promise<CatalogDB> {
  const persisted = await readPersisted();
  return {
    categories: mergeCategories(persisted),
    products: mergeProducts(persisted),
    novelties: persisted.novelties ?? seedNovelties,
    analytics: persisted.analytics ?? { views: [] },
  };
}

export async function saveCatalog(data: CatalogDB): Promise<void> {
  const persisted = await readPersisted();
  await writeDB({
    ...persisted,
    novelties: data.novelties,
    analytics: data.analytics,
  });
}

export async function addAdminProduct(product: Product): Promise<Product> {
  const persisted = await readPersisted();
  persisted.deletedProductIds = (persisted.deletedProductIds ?? []).filter(
    (id) => id !== product.id
  );
  persisted.addedProducts = [product, ...(persisted.addedProducts ?? [])];
  await writeDB(persisted);
  return product;
}

export async function updateAdminProduct(
  id: string,
  patch: Partial<Product>
): Promise<Product | null> {
  const persisted = await readPersisted();
  const currentProducts = mergeProducts(persisted);
  const existing = currentProducts.find((p) => p.id === id);
  if (!existing) return null;

  const updated: Product = { ...existing, ...patch, id };

  const addedIdx = (persisted.addedProducts ?? []).findIndex((p) => p.id === id);
  if (addedIdx !== -1 && persisted.addedProducts) {
    persisted.addedProducts[addedIdx] = updated;
  } else {
    persisted.editedProducts = {
      ...(persisted.editedProducts ?? {}),
      [id]: { ...(persisted.editedProducts?.[id] ?? {}), ...patch, id },
    };
  }

  await writeDB(persisted);
  return updated;
}

export async function deleteAdminProduct(id: string): Promise<boolean> {
  const persisted = await readPersisted();
  const existsInAdded = (persisted.addedProducts ?? []).some((p) => p.id === id);
  const existsInSeed = seedProducts.some((p) => p.id === id);

  if (!existsInAdded && !existsInSeed) return false;

  if (existsInAdded) {
    persisted.addedProducts = (persisted.addedProducts ?? []).filter((p) => p.id !== id);
  }
  if (existsInSeed) {
    const set = new Set(persisted.deletedProductIds ?? []);
    set.add(id);
    persisted.deletedProductIds = Array.from(set);
  }
  if (persisted.editedProducts && id in persisted.editedProducts) {
    const nextEdits = { ...persisted.editedProducts };
    delete nextEdits[id];
    persisted.editedProducts = nextEdits;
  }

  await writeDB(persisted);
  return true;
}

export async function addAdminCategory(category: Category): Promise<Category> {
  const persisted = await readPersisted();
  persisted.deletedCategoryIds = (persisted.deletedCategoryIds ?? []).filter(
    (id) => id !== category.id
  );
  persisted.addedCategories = [...(persisted.addedCategories ?? []), category];
  await writeDB(persisted);
  return category;
}

export async function updateAdminCategory(
  id: string,
  patch: Partial<Category>
): Promise<Category | null> {
  const persisted = await readPersisted();
  const currentCategories = mergeCategories(persisted);
  const existing = currentCategories.find((c) => c.id === id);
  if (!existing) return null;

  const updated: Category = { ...existing, ...patch, id };

  const addedIdx = (persisted.addedCategories ?? []).findIndex((c) => c.id === id);
  if (addedIdx !== -1 && persisted.addedCategories) {
    persisted.addedCategories[addedIdx] = updated;
  } else {
    persisted.editedCategories = {
      ...(persisted.editedCategories ?? {}),
      [id]: { ...(persisted.editedCategories?.[id] ?? {}), ...patch, id },
    };
  }

  await writeDB(persisted);
  return updated;
}

export async function deleteAdminCategory(id: string): Promise<boolean> {
  const persisted = await readPersisted();
  const existsInAdded = (persisted.addedCategories ?? []).some((c) => c.id === id);
  const existsInSeed = seedCategories.some((c) => c.id === id);

  if (!existsInAdded && !existsInSeed) return false;

  if (existsInAdded) {
    persisted.addedCategories = (persisted.addedCategories ?? []).filter((c) => c.id !== id);
  }
  if (existsInSeed) {
    const set = new Set(persisted.deletedCategoryIds ?? []);
    set.add(id);
    persisted.deletedCategoryIds = Array.from(set);
  }
  if (persisted.editedCategories && id in persisted.editedCategories) {
    const nextEdits = { ...persisted.editedCategories };
    delete nextEdits[id];
    persisted.editedCategories = nextEdits;
  }

  await writeDB(persisted);
  return true;
}

export async function trackView(path: string): Promise<void> {
  try {
    const persisted = await readPersisted();
    const views = persisted.analytics?.views ?? [];
    const now = new Date();
    views.push({
      path: path || "/",
      ts: now.getTime(),
      date: now.toISOString().slice(0, 10),
    });
    const trimmed = views.length > MAX_VIEWS ? views.slice(-MAX_VIEWS / 2) : views;
    persisted.analytics = { views: trimmed };
    await writeDB(persisted);
  } catch (err) {
    console.error("[trackView] No se pudo registrar la visita:", err);
  }
}
