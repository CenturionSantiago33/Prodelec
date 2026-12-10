/**
 * Capa de persistencia híbrida:
 * - En producción (Vercel): usa Upstash Redis vía REST API si están definidas
 *   las variables `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`
 *   (o las equivalentes `KV_REST_API_URL` + `KV_REST_API_TOKEN`).
 * - En desarrollo local: persiste en archivos JSON dentro de `data/`.
 */
import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");

function getRedisConfig(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.KV_REST_API_URL ||
    process.env.REDIS_REST_URL ||
    "";
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.KV_REST_API_TOKEN ||
    process.env.REDIS_REST_TOKEN ||
    "";

  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

export function isRedisConfigured(): boolean {
  return getRedisConfig() !== null;
}

export async function readKV<T>(
  key: string,
  localFilename: string,
  fallback: T
): Promise<T> {
  const redis = getRedisConfig();
  if (redis) {
    try {
      const res = await fetch(redis.url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redis.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(["GET", key]),
        cache: "no-store",
      });
      if (!res.ok) {
        console.error(`[redis] GET ${key} devolvió HTTP ${res.status}`);
        return fallback;
      }
      const json = (await res.json()) as { result?: string | null; error?: string };
      if (json.error) {
        console.error(`[redis] GET ${key} error:`, json.error);
        return fallback;
      }
      if (typeof json.result === "string" && json.result.length > 0) {
        return JSON.parse(json.result) as T;
      }
      return fallback;
    } catch (err) {
      console.error(`[redis] Error leyendo ${key}:`, err);
      return fallback;
    }
  }

  try {
    const raw = fs.readFileSync(path.join(DATA_DIR, localFilename), "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function writeKV(
  key: string,
  localFilename: string,
  data: unknown
): Promise<void> {
  const redis = getRedisConfig();
  if (redis) {
    const res = await fetch(redis.url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redis.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(["SET", key, JSON.stringify(data)]),
      cache: "no-store",
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`[redis] SET ${key} falló (${res.status}): ${text}`);
    }
    const json = (await res.json().catch(() => ({}))) as { error?: string };
    if (json.error) {
      throw new Error(`[redis] SET ${key} error: ${json.error}`);
    }
    return;
  }

  const fullPath = path.join(DATA_DIR, localFilename);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, JSON.stringify(data, null, 2), "utf-8");
}

export async function readDB<T>(fallback: T): Promise<T> {
  return readKV<T>("prodelec:db", "db.json", fallback);
}

export async function writeDB(data: unknown): Promise<void> {
  return writeKV("prodelec:db", "db.json", data);
}
