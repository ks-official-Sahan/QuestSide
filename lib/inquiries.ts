// Checks for POST /api/inquiries, kept free of Next.js imports so `node --test` can load them.
// Same rules as the Valorem sister sites.

/** Hidden form field. People never see it, so a value means a bot. */
export const HONEYPOT_FIELD = "companyUrl";

export const MAX_BODY_BYTES = 32 * 1024;

/** Longest accepted value per field, in characters. */
export const FIELD_LIMITS = {
  name: 100,
  email: 254,
  phone: 40,
  message: 5000,
  service: 100,
  inquiryType: 100,
  propertyTitle: 500,
  propertySlug: 500,
  source: 40,
} as const;

type Field = keyof typeof FIELD_LIMITS;

export type InquiryPayload = { name: string; email: string } & Partial<Record<Field, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ParsedInquiry =
  | { kind: "ok"; inquiry: InquiryPayload }
  | { kind: "bot" }
  | { kind: "invalid"; error: string };

export function parseInquiry(body: unknown): ParsedInquiry {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { kind: "invalid", error: "Expected a JSON object" };
  }
  const raw = body as Record<string, unknown>;
  if (raw[HONEYPOT_FIELD]) return { kind: "bot" };

  const values: Partial<Record<Field, string>> = {};
  for (const field of Object.keys(FIELD_LIMITS) as Field[]) {
    const value = raw[field];
    if (value === undefined || value === null) continue;
    if (typeof value !== "string") {
      return { kind: "invalid", error: `${field} must be text` };
    }
    // Only the message may hold line breaks: the others go into the subject and the table rows.
    const clean = field === "message" ? value.trim() : value.replace(/\s+/g, " ").trim();
    if (clean.length > FIELD_LIMITS[field]) {
      return {
        kind: "invalid",
        error: `${field} must not exceed ${FIELD_LIMITS[field]} characters`,
      };
    }
    if (clean) values[field] = clean;
  }

  const { name, email } = values;
  if (!name || !email || !EMAIL_REGEX.test(email)) {
    return { kind: "invalid", error: "name and a valid email are required" };
  }
  return { kind: "ok", inquiry: { ...values, name, email } };
}

const IP = /^(?=.*[.:])[0-9a-f.:]{3,45}$/i;
const PRIVATE_IP = /^(::ffff:)?(127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.)|^::1$|^f[cd]|^fe80:/i;

/**
 * Visitor IP as reported by the host's own proxy, or null when it cannot be told.
 * The leftmost X-Forwarded-For hop is never used: visitors can write it themselves.
 * Remaining limit: off Vercel, a caller who reaches the server directly instead of through
 * Cloudflare can still forge cf-connecting-ip. Only a firewall that admits Cloudflare alone stops that.
 */
export function clientIp(
  headers: { get(name: string): string | null },
  onVercel = process.env.VERCEL === "1",
): string | null {
  const lastHop = headers.get("x-forwarded-for")?.split(",").at(-1);
  const ip = (
    (onVercel ? headers.get("x-vercel-forwarded-for") : headers.get("cf-connecting-ip")) ??
    lastHop ??
    ""
  ).trim();
  // A private address is an internal proxy, shared by every visitor, so it identifies nobody.
  return IP.test(ip) && !PRIVATE_IP.test(ip) ? ip : null;
}

export const RATE_WINDOW_MS = 10 * 60_000;
export const PER_IP_LIMIT = 5;
/** Shared by all visitors whose IP is unknown, so it is generous: one caller must not block everybody. */
export const UNKNOWN_IP_LIMIT = 100;

/**
 * Fixed-window counter in memory.
 * shortcut: counts are per server instance and reset on restart, and a caller with many IPv6
 * addresses gets a count for each; move to a shared store (Upstash) if the site runs on several instances.
 */
export function createRateLimiter(windowMs = RATE_WINDOW_MS, maxKeys = 10_000) {
  const windows = new Map<string, { count: number; resetAt: number }>();
  return function allow(key: string, limit: number, now = Date.now()): boolean {
    const current = windows.get(key);
    if (current && current.resetAt > now) {
      current.count += 1;
      return current.count <= limit;
    }
    // Every window has the same length, so insertion order is expiry order: the first key is the oldest.
    windows.delete(key);
    if (windows.size >= maxKeys) windows.delete(windows.keys().next().value!);
    windows.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  };
}
