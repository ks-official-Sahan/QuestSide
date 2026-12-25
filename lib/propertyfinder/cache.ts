// ─────────────────────────────────────────────────────────────────────────────
// lib/propertyfinder/cache.ts
// ─────────────────────────────────────────────────────────────────────────────

import {
  cacheTag,
  cacheLife,
  revalidateTag,
} from "next/cache";

import { fetchAllListings, fetchListingById } from "./client";
import {
  fallbackLocation,
  getLocationById,
  getLocationsByIds,
} from "./locations";
import { transformPFListings, transformPFListing } from "./transform";
import type { AppProperty, AppPropertyLocation, PFListingsParams } from "./types";
import { QUESTSIDE_PROPERTIES } from "./sample-data";

// Made-up listings for local work. Production never shows them: they would pass for real ones.
const SAMPLES = process.env.NODE_ENV === "production" ? [] : QUESTSIDE_PROPERTIES;

// The last good answer in this server process, served while Property Finder fails.
const lastGood = new Map<string, AppProperty[]>();

export const CACHE_TAG_ALL_LISTINGS = "pf-listings";
export const cacheTagForListing = (pfId: string) => `pf-listing-${pfId}`;

function safeCacheTag(...tags: string[]) {
  try {
    cacheTag(...tags);
  } catch {
    // Safe fallback outside Next.js runtime context
  }
}

function safeCacheLife(profile: string) {
  try {
    cacheLife(profile as any);
  } catch {
    // Safe fallback outside Next.js runtime context
  }
}

function isPFConfigured(): boolean {
  const key = process.env.PF_API_KEY;
  const secret = process.env.PF_API_SECRET;
  return !!(key && key !== "NOT_SET" && secret && secret !== "NOT_SET");
}

export async function getCachedAllListings(
  params: Omit<PFListingsParams, "page"> = {},
): Promise<AppProperty[]> {
  "use cache";
  safeCacheTag(CACHE_TAG_ALL_LISTINGS);
  const key = JSON.stringify(params);

  if (!isPFConfigured()) {
    console.error("[PF Cache] PF_API_KEY or PF_API_SECRET is not set, so there are no live listings");
    safeCacheLife("minutes");
    return SAMPLES;
  }

  try {
    const raw = await fetchAllListings({ ...params, filterState: "live" });

    const ids = Array.from(
      new Set(
        raw
          .map((l) => l.location?.id)
          .filter((id): id is number => typeof id === "number" && id > 0),
      ),
    );
    let life = "hours";
    const locMap = await getLocationsByIds(ids).catch(() => {
      life = "minutes";
      return new Map<number, AppPropertyLocation>();
    });

    const transformed = transformPFListings(raw, (listing) => {
      const id = listing.location?.id;
      if (!id) return fallbackLocation();
      return locMap.get(id) ?? fallbackLocation(id);
    });

    safeCacheLife(life);
    lastGood.set(key, transformed);
    return transformed.length > 0 ? transformed : SAMPLES;
  } catch (err) {
    console.error("[PF Cache] API fetch failed:", err);
    // A failure is kept for minutes, so Property Finder is asked again soon.
    safeCacheLife("minutes");
    return lastGood.get(key) ?? SAMPLES;
  }
}

export async function getCachedListingById(
  pfId: string,
): Promise<AppProperty | null> {
  "use cache";
  safeCacheTag(CACHE_TAG_ALL_LISTINGS, cacheTagForListing(pfId));

  const sampleMatch = SAMPLES.find((p) => p.id === pfId || p.pf_id === pfId);
  if (sampleMatch || !isPFConfigured()) {
    safeCacheLife("minutes");
    return sampleMatch ?? null;
  }

  try {
    const raw = await fetchListingById(pfId.toUpperCase());
    let life = "hours";
    const locId = raw?.location?.id;
    const resolved =
      (locId
        ? await getLocationById(locId).catch(() => {
            life = "minutes";
            return null;
          })
        : null) ?? fallbackLocation(locId);
    safeCacheLife(life);
    if (!raw) return null;

    return transformPFListing(raw, resolved);
  } catch (err) {
    console.error(`[PF Cache] fetchListingById(${pfId}) failed:`, err);
    safeCacheLife("minutes");
    return null;
  }
}

// The functions below only read the cached ones above. They have no cache of their own,
// because an outer "hours" would keep an inner failure for an hour.
export async function getListingWithTag(
  pfId: string,
): Promise<AppProperty | null> {
  return getCachedListingById(pfId);
}

export async function getListingBySlug(
  slug: string,
): Promise<AppProperty | null> {
  const sampleMatch = SAMPLES.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
  if (sampleMatch) return sampleMatch;

  if (!isPFConfigured()) return null;

  const match = slug.match(/-([^-]+)$/);
  const extractedId = match ? match[1].toUpperCase() : null;

  if (extractedId) {
    const listing = await getCachedListingById(extractedId);
    if (listing && listing.slug.toLowerCase() === slug.toLowerCase()) {
      return listing;
    }
  }

  const all = await getCachedAllListings();
  return all.find((p) => p.slug.toLowerCase() === slug.toLowerCase()) ?? null;
}

export async function getAllListingSlugs(): Promise<{ property: string }[]> {
  const listings = await getCachedAllListings();
  return listings.map((l) => ({ property: l.slug }));
}

export { revalidateTag };
