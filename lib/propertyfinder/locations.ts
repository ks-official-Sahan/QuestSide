import { cache } from "react";
import { cacheLife, cacheTag } from "next/cache";

import { fetchLocations } from "./client";
import { formatFullAddress, toAppLocation, fallbackLocation } from "./location-format";
import type { AppPropertyLocation } from "./types";

export { formatFullAddress, toAppLocation, fallbackLocation };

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

const MAX_IDS_PER_REQUEST = 100;

async function fetchLocationsMap(
  ids: number[],
): Promise<Map<number, AppPropertyLocation>> {
  const unique = [...new Set(ids.filter((n) => Number.isFinite(n) && n > 0))];
  const result = new Map<number, AppPropertyLocation>();
  if (unique.length === 0) return result;

  for (let i = 0; i < unique.length; i += MAX_IDS_PER_REQUEST) {
    const chunk = unique.slice(i, i + MAX_IDS_PER_REQUEST);
    try {
      const data = await fetchLocations({
        ids: chunk.map(String),
        perPage: MAX_IDS_PER_REQUEST,
        lang: "en",
      });
      for (const loc of data) result.set(loc.id, toAppLocation(loc));
    } catch (err) {
      console.error(
        `[PF Locations] batch fetch failed for ${chunk.length} ids:`,
        err instanceof Error ? err.message : err,
      );
    }
  }

  return result;
}

export async function getLocationsByIds(
  ids: number[],
): Promise<Map<number, AppPropertyLocation>> {
  "use cache";
  safeCacheLife("weeks");
  safeCacheTag("pf-locations");
  for (const id of new Set(ids)) {
    if (Number.isFinite(id) && id > 0) safeCacheTag(`pf-location-${id}`);
  }
  return fetchLocationsMap(ids);
}

async function getLocationByIdInner(
  id: number,
): Promise<AppPropertyLocation | null> {
  "use cache";
  safeCacheLife("weeks");
  safeCacheTag(`pf-location-${id}`);
  const map = await fetchLocationsMap([id]);
  return map.get(id) ?? null;
}

export const getLocationById = cache(getLocationByIdInner);
