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
import type { AppProperty, PFListingsParams } from "./types";
import { QUESTSIDE_PROPERTIES } from "./sample-data";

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
  safeCacheLife("hours");

  if (!isPFConfigured()) {
    return QUESTSIDE_PROPERTIES;
  }

  try {
    const raw = await fetchAllListings({ ...params, filterState: "live" });
    if (!raw || raw.length === 0) {
      return QUESTSIDE_PROPERTIES;
    }

    const ids = Array.from(
      new Set(
        raw
          .map((l) => l.location?.id)
          .filter((id): id is number => typeof id === "number" && id > 0),
      ),
    );
    const locMap = await getLocationsByIds(ids);

    const transformed = transformPFListings(raw, (listing) => {
      const id = listing.location?.id;
      if (!id) return fallbackLocation();
      return locMap.get(id) ?? fallbackLocation(id);
    });

    return transformed.length > 0 ? transformed : QUESTSIDE_PROPERTIES;
  } catch (err) {
    console.error("[PF Cache] API fetch failed, falling back to QuestSide properties:", err);
    return QUESTSIDE_PROPERTIES;
  }
}

export async function getCachedListingById(
  pfId: string,
): Promise<AppProperty | null> {
  "use cache";
  safeCacheTag(CACHE_TAG_ALL_LISTINGS, cacheTagForListing(pfId));
  safeCacheLife("hours");

  const sampleMatch = QUESTSIDE_PROPERTIES.find((p) => p.id === pfId || p.pf_id === pfId);
  if (sampleMatch) return sampleMatch;

  if (!isPFConfigured()) return null;

  try {
    const raw = await fetchListingById(pfId.toUpperCase());
    if (!raw) return null;

    const locId = raw.location?.id;
    const resolved =
      (locId ? await getLocationById(locId) : null) ?? fallbackLocation(locId);
    return transformPFListing(raw, resolved);
  } catch (err) {
    console.error(`[PF Cache] fetchListingById(${pfId}) failed:`, err);
    return null;
  }
}

export async function getListingWithTag(
  pfId: string,
): Promise<AppProperty | null> {
  "use cache";
  safeCacheTag(CACHE_TAG_ALL_LISTINGS, cacheTagForListing(pfId));
  safeCacheLife("hours");

  return getCachedListingById(pfId);
}

export async function getListingBySlug(
  slug: string,
): Promise<AppProperty | null> {
  "use cache";
  safeCacheTag(CACHE_TAG_ALL_LISTINGS);
  safeCacheLife("hours");

  const sampleMatch = QUESTSIDE_PROPERTIES.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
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
  "use cache";
  safeCacheTag(CACHE_TAG_ALL_LISTINGS);
  safeCacheLife("hours");

  const listings = await getCachedAllListings();
  return listings.map((l) => ({ property: l.slug }));
}

export { revalidateTag };
