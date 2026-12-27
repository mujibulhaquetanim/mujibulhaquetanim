import "server-only";
import { headers } from "next/headers";

// In memory, so it's per serverless instance.
const hits = new Map<string, { count: number; reset: number }>();

export async function rateLimited(bucket: string, limit: number, windowMs: number) {
  const h = await headers();
  const ip =
    h.get("x-nf-client-connection-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? h.get("x-real-ip") ?? "unknown";
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const entry = hits.get(key);
  if (!entry || entry.reset < now) {
    hits.set(key, { count: 1, reset: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}

export function filledTooFast(startedAt: FormDataEntryValue | null, minMs = 2500) {
  const t = Number(startedAt);
  return !Number.isFinite(t) || Date.now() - t < minMs || Date.now() - t > 86_400_000;
}
