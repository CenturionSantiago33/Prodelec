/**
 * Almacenamiento y filtrado de suscriptores del boletín técnico.
 *
 * Persiste en `data/newsletter.json` (aislado de `data/db.json` para evitar
 * colisiones con el tracking de visitas). Todas las solicitudes ingresan en
 * estado `pending` para que el equipo de Prodelec apruebe o rechace (filtrando
 * competidores o correos no verificados antes de enviar novedades).
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const NEWSLETTER_FILE = path.join(DATA_DIR, "newsletter.json");

export type SubscriberStatus = "pending" | "approved" | "rejected";
export type SubscriberFlag = "competitor_match" | "generic_email" | null;

export interface NewsletterSubscriber {
  id: string;
  name: string;
  company: string;
  sector: string;
  email: string;
  status: SubscriberStatus;
  flag: SubscriberFlag;
  matchedRule?: string;
  notes?: string;
  createdAt: string;
  reviewedAt?: string;
}

export interface NewsletterData {
  subscribers: NewsletterSubscriber[];
  blockedDomains: string[];
}

const GENERIC_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "hotmail.com",
  "hotmail.com.ar",
  "outlook.com",
  "outlook.com.ar",
  "live.com",
  "live.com.ar",
  "yahoo.com",
  "yahoo.com.ar",
  "icloud.com",
  "proton.me",
  "protonmail.com",
]);

function normalizeRule(value: string): string {
  return value.trim().toLowerCase().replace(/^@+/, "");
}

export function evaluateSubscriber(
  email: string,
  company: string,
  blockedDomains: string[]
): { flag: SubscriberFlag; matchedRule?: string } {
  const emailLower = email.trim().toLowerCase();
  const domain = emailLower.split("@")[1] ?? "";
  const companyLower = company.trim().toLowerCase();

  for (const rawRule of blockedDomains) {
    const rule = normalizeRule(rawRule);
    if (!rule) continue;
    if (
      domain === rule ||
      domain.endsWith(`.${rule}`) ||
      emailLower.includes(rule) ||
      (companyLower && companyLower.includes(rule))
    ) {
      return { flag: "competitor_match", matchedRule: rule };
    }
  }

  if (domain && GENERIC_EMAIL_DOMAINS.has(domain)) {
    return { flag: "generic_email" };
  }

  return { flag: null };
}

export function getNewsletterData(): NewsletterData {
  try {
    const raw = JSON.parse(
      fs.readFileSync(NEWSLETTER_FILE, "utf-8")
    ) as Partial<NewsletterData>;
    return {
      subscribers: Array.isArray(raw.subscribers) ? raw.subscribers : [],
      blockedDomains: Array.isArray(raw.blockedDomains) ? raw.blockedDomains : [],
    };
  } catch {
    return { subscribers: [], blockedDomains: [] };
  }
}

function saveNewsletterData(data: NewsletterData): void {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(NEWSLETTER_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("[newsletter] No se pudo escribir data/newsletter.json:", err);
  }
}

export function addSubscriber(input: {
  name: string;
  company: string;
  sector: string;
  email: string;
}):
  | { ok: true; subscriber: NewsletterSubscriber }
  | { ok: false; reason: "duplicate"; subscriber: NewsletterSubscriber } {
  const data = getNewsletterData();
  const normalizedEmail = input.email.trim().toLowerCase();

  const existing = data.subscribers.find(
    (s) => s.email.toLowerCase() === normalizedEmail
  );
  if (existing) {
    return { ok: false, reason: "duplicate", subscriber: existing };
  }

  const evaluation = evaluateSubscriber(
    normalizedEmail,
    input.company,
    data.blockedDomains
  );

  const subscriber: NewsletterSubscriber = {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    company: input.company.trim(),
    sector: input.sector.trim(),
    email: normalizedEmail,
    status: "pending",
    flag: evaluation.flag,
    matchedRule: evaluation.matchedRule,
    createdAt: new Date().toISOString(),
  };

  data.subscribers.unshift(subscriber);
  saveNewsletterData(data);
  return { ok: true, subscriber };
}

export function updateSubscriber(
  id: string,
  patch: { status?: SubscriberStatus; notes?: string }
): NewsletterSubscriber | null {
  const data = getNewsletterData();
  const idx = data.subscribers.findIndex((s) => s.id === id);
  if (idx === -1) return null;

  const current = data.subscribers[idx];
  const updated: NewsletterSubscriber = {
    ...current,
    status: patch.status ?? current.status,
    notes: patch.notes !== undefined ? patch.notes.trim() : current.notes,
    reviewedAt:
      patch.status && patch.status !== current.status
        ? new Date().toISOString()
        : current.reviewedAt,
  };

  data.subscribers[idx] = updated;
  saveNewsletterData(data);
  return updated;
}

export function deleteSubscriber(id: string): boolean {
  const data = getNewsletterData();
  const before = data.subscribers.length;
  data.subscribers = data.subscribers.filter((s) => s.id !== id);
  if (data.subscribers.length === before) return false;
  saveNewsletterData(data);
  return true;
}

export function updateBlockedDomains(domains: string[]): NewsletterData {
  const data = getNewsletterData();
  const cleaned = Array.from(
    new Set(domains.map(normalizeRule).filter(Boolean))
  );
  data.blockedDomains = cleaned;

  // Re-evaluar solicitudes pendientes contra las nuevas reglas
  data.subscribers = data.subscribers.map((s) => {
    if (s.status !== "pending") return s;
    const evaluation = evaluateSubscriber(s.email, s.company, cleaned);
    return {
      ...s,
      flag: evaluation.flag,
      matchedRule: evaluation.matchedRule,
    };
  });

  saveNewsletterData(data);
  return data;
}
