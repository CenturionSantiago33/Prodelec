/**
 * Almacenamiento y filtrado de suscriptores del boletín técnico.
 *
 * Persiste en Upstash Redis (producción) o `data/newsletter.json` (local).
 * Todas las solicitudes ingresan en estado `pending` para que el equipo de
 * Prodelec apruebe o rechace (filtrando competidores o correos no verificados).
 */
import crypto from "node:crypto";
import { readKV, writeKV } from "./db";

const NEWSLETTER_KEY = "prodelec:newsletter";
const NEWSLETTER_FILE = "newsletter.json";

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

export async function getNewsletterData(): Promise<NewsletterData> {
  const raw = await readKV<Partial<NewsletterData>>(
    NEWSLETTER_KEY,
    NEWSLETTER_FILE,
    {}
  );
  return {
    subscribers: Array.isArray(raw.subscribers) ? raw.subscribers : [],
    blockedDomains: Array.isArray(raw.blockedDomains) ? raw.blockedDomains : [],
  };
}

async function saveNewsletterData(data: NewsletterData): Promise<void> {
  await writeKV(NEWSLETTER_KEY, NEWSLETTER_FILE, data);
}

export async function addSubscriber(input: {
  name: string;
  company: string;
  sector: string;
  email: string;
}): Promise<
  | { ok: true; subscriber: NewsletterSubscriber }
  | { ok: false; reason: "duplicate"; subscriber: NewsletterSubscriber }
> {
  const data = await getNewsletterData();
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
  await saveNewsletterData(data);
  return { ok: true, subscriber };
}

export async function updateSubscriber(
  id: string,
  patch: { status?: SubscriberStatus; notes?: string }
): Promise<NewsletterSubscriber | null> {
  const data = await getNewsletterData();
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
  await saveNewsletterData(data);
  return updated;
}

export async function deleteSubscriber(id: string): Promise<boolean> {
  const data = await getNewsletterData();
  const before = data.subscribers.length;
  data.subscribers = data.subscribers.filter((s) => s.id !== id);
  if (data.subscribers.length === before) return false;
  await saveNewsletterData(data);
  return true;
}

export async function updateBlockedDomains(domains: string[]): Promise<NewsletterData> {
  const data = await getNewsletterData();
  const cleaned = Array.from(
    new Set(domains.map(normalizeRule).filter(Boolean))
  );
  data.blockedDomains = cleaned;

  data.subscribers = data.subscribers.map((s) => {
    if (s.status !== "pending") return s;
    const evaluation = evaluateSubscriber(s.email, s.company, cleaned);
    return {
      ...s,
      flag: evaluation.flag,
      matchedRule: evaluation.matchedRule,
    };
  });

  await saveNewsletterData(data);
  return data;
}
