// ─────────────────────────────────────────────────────────────────────────────
// Property Finder Auth – JWT Token Manager
// ─────────────────────────────────────────────────────────────────────────────

import type { PFTokenCache, PFTokenResponse } from "./types";

const PF_AUTH_URL = "https://atlas.propertyfinder.com/v1/auth/token";
const REFRESH_BUFFER_MS = 60_000;

let tokenCache: PFTokenCache | null = null;
let refreshPromise: Promise<string> | null = null;

export async function getPFToken(): Promise<string> {
  const now = Date.now();

  if (tokenCache && tokenCache.expiresAt - now > 0) {
    return tokenCache.token;
  }

  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = fetchFreshToken().finally(() => {
    refreshPromise = null;
  });

  return refreshPromise;
}

async function fetchFreshToken(): Promise<string> {
  const apiKey = process.env.PF_API_KEY;
  const apiSecret = process.env.PF_API_SECRET;

  if (!apiKey || !apiSecret) {
    throw new Error(
      "[PF Auth] PF_API_KEY and PF_API_SECRET environment variables are required."
    );
  }

  const res = await fetch(PF_AUTH_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ apiKey, apiSecret }),
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(
      `[PF Auth] Token fetch failed: ${res.status} ${res.statusText} — ${body}`
    );
  }

  const data: PFTokenResponse = await res.json();

  tokenCache = {
    token: data.accessToken,
    expiresAt: Date.now() + data.expiresIn * 1000 - REFRESH_BUFFER_MS,
  };

  return tokenCache.token;
}

export function invalidatePFToken(): void {
  tokenCache = null;
}
