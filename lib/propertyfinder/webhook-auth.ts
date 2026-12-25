import { createHash, createHmac, timingSafeEqual } from "node:crypto";

const setting = (name: string) => {
  const value = process.env[name];
  return value && value !== "NOT_SET" ? value : "";
};

// Hashing first gives both sides one length, which timingSafeEqual needs.
const digest = (s: string) => createHash("sha256").update(s).digest();
const safeEqual = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

/**
 * Property Finder signs the raw body with PF_WEBHOOK_SECRET (hex HMAC-SHA256 in X-Signature).
 * Until that is set, "Authorization: Bearer <WEBHOOK_URL_SECRET>" is accepted instead.
 * With neither set, production refuses every request.
 */
export function isWebhookAuthorized(headers: Headers, rawBody: string): boolean {
  const hmacSecret = setting("PF_WEBHOOK_SECRET");
  if (hmacSecret) {
    const signature = (
      headers.get("x-signature") ??
      headers.get("x-pf-signature") ??
      headers.get("x-hub-signature-256") ??
      ""
    ).replace(/^sha256=/i, "");
    return safeEqual(signature.toLowerCase(), createHmac("sha256", hmacSecret).update(rawBody).digest("hex"));
  }

  const bearerSecret = setting("WEBHOOK_URL_SECRET");
  if (bearerSecret) return safeEqual(headers.get("authorization") ?? "", `Bearer ${bearerSecret}`);

  if (process.env.NODE_ENV === "production") {
    console.error("[PF Webhook] Refused: set PF_WEBHOOK_SECRET or WEBHOOK_URL_SECRET");
    return false;
  }
  return true;
}
