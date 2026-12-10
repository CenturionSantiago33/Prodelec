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
  };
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
    categories: seedCategories,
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
