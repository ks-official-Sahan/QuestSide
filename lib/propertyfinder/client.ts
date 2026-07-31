// ─────────────────────────────────────────────────────────────────────────────
// Property Finder Enterprise API – HTTP Client
// ─────────────────────────────────────────────────────────────────────────────

import { getPFToken, invalidatePFToken } from "./auth";
import type {
  PFListing,
  PFListingsParams,
  PFListingsResponse,
  PFLocation,
} from "./types";

const PF_BASE_URL = "https://atlas.propertyfinder.com";
const DEFAULT_PER_PAGE = 50;
const MAX_RETRIES = 2;

async function pfFetch<T>(
  path: string,
  options: RequestInit = {},
  attempt = 0,
): Promise<T> {
  const token = await getPFToken();

  const res = await fetch(`${PF_BASE_URL}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
    cache: "no-store",
  });

  if (res.status === 401 && attempt < MAX_RETRIES) {
    invalidatePFToken();
    return pfFetch<T>(path, options, attempt + 1);
  }

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(
      `[PF Client] ${options.method ?? "GET"} ${path} → ${res.status} ${res.statusText}: ${body}`,
    );
  }

  return res.json() as Promise<T>;
}

function buildListingsQuery(params: PFListingsParams): string {
  const qs = new URLSearchParams();

  qs.set("page", String(params.page ?? 1));
  qs.set("perPage", String(params.perPage ?? DEFAULT_PER_PAGE));

  if (params.draft !== undefined) qs.set("draft", String(params.draft));
  if (params.archived !== undefined)
    qs.set("archived", String(params.archived));
  if (params.orderBy) qs.set("orderBy", params.orderBy);

  if (params.sortDir && params.orderBy) {
    qs.set(`sort[${params.orderBy}]`, params.sortDir);
  }

  if (params.filterState) qs.set("filter[state]", params.filterState);
  if (params.filterCategory) qs.set("filter[category]", params.filterCategory);
  if (params.filterOfferingType)
    qs.set("filter[offeringType]", params.filterOfferingType);
  if (params.filterType) qs.set("filter[type]", params.filterType);
  if (params.filterLocationId)
    qs.set("filter[locationId]", params.filterLocationId);
  if (params.filterAssignedToId)
    qs.set("filter[assignedToId]", params.filterAssignedToId);
  if (params.filterBedrooms) qs.set("filter[bedrooms]", params.filterBedrooms);
  if (params.filterBathrooms)
    qs.set("filter[bathrooms]", params.filterBathrooms);
  if (params.filterCompletionStatus)
    qs.set("filter[completionStatus]", params.filterCompletionStatus);
  if (params.filterFurnishingType)
    qs.set("filter[furnishingType]", params.filterFurnishingType);
  if (params.filterPriceFrom != null)
    qs.set("filter[price][from]", String(params.filterPriceFrom));
  if (params.filterPriceTo != null)
    qs.set("filter[price][to]", String(params.filterPriceTo));
  if (params.filterIds) qs.set("filter[ids]", params.filterIds);
  if (params.filterReference)
    qs.set("filter[reference]", params.filterReference);

  return qs.toString();
}

export async function fetchListingsPage(
  params: PFListingsParams = {},
): Promise<PFListingsResponse> {
  const qs = buildListingsQuery(params);
  const raw = await pfFetch<Record<string, unknown>>(`/v1/listings?${qs}`);

  const results = raw.results;
  const pagination = raw.pagination as
    | PFListingsResponse["pagination"]
    | undefined;

  if (!Array.isArray(results)) {
    console.error(
      "[PF Client] Unexpected response shape. Keys:",
      Object.keys(raw),
      "results type:",
      typeof results,
    );
    throw new Error(
      `[PF Client] Unexpected listings payload: expected results array but received ${
        results === null ? "null" : typeof results
      }. Response keys: [${Object.keys(raw).join(", ")}]`,
    );
  }

  return {
    results: results as PFListing[],
    pagination: pagination ?? {
      total: results.length,
      page: params.page ?? 1,
      perPage: params.perPage ?? DEFAULT_PER_PAGE,
      totalPages: 1,
    },
  };
}

export async function fetchAllListings(
  baseParams: Omit<PFListingsParams, "page"> = {},
): Promise<PFListing[]> {
  const params: PFListingsParams = {
    ...baseParams,
    perPage: DEFAULT_PER_PAGE,
    page: 1,
  };

  const firstPage = await fetchListingsPage(params);
  const allListings = [...firstPage.results];
  const totalPages = firstPage.pagination.totalPages;

  if (totalPages > 1) {
    const remainingPages = Array.from(
      { length: totalPages - 1 },
      (_, i) => i + 2,
    );

    const pages = await Promise.all(
      remainingPages.map((page) => fetchListingsPage({ ...params, page })),
    );

    for (const page of pages) {
      allListings.push(...page.results);
    }
  }

  console.info(
    `[PF Client] filter[state]=${params.filterState ?? "(none)"} → API reports total=${firstPage.pagination.total}, pages=${totalPages}, collected=${allListings.length}`,
  );

  return allListings;
}

export async function fetchListingById(id: string): Promise<PFListing | null> {
  try {
    const page = await fetchListingsPage({ filterIds: id });
    const listing = page.results[0] ?? null;
    if (listing) {
      return listing;
    }
  } catch (err) {
    console.error(
      `[PF Client] fetchListingsPage({ filterIds: ${id} }) failed:`,
      err instanceof Error ? err.message : err,
    );
  }

  return null;
}

export interface PFFetchLocationsOptions {
  id?: string;
  ids?: string[];
  search?: string;
  page?: number;
  perPage?: number;
  lang?: "en" | "ar";
}

interface PFLocationsApiResponse {
  data?: PFLocation[];
  pagination?: {
    total: number;
    page: number;
    perPage: number;
    totalPages: number;
    nextPage: number | null;
    prevPage: number | null;
  };
}

export async function fetchLocations(
  options: PFFetchLocationsOptions = {},
): Promise<PFLocation[]> {
  const qs = new URLSearchParams();
  const ids =
    options.ids && options.ids.length > 0 ? options.ids.join(",") : options.id;
  if (ids) qs.set("filter[id]", ids);
  if (options.search) qs.set("search", options.search);
  if (options.page) qs.set("page", String(options.page));
  if (options.perPage) qs.set("perPage", String(options.perPage));

  const raw = await pfFetch<PFLocationsApiResponse>(
    `/v1/locations?${qs.toString()}`,
    {
      headers: {
        "Accept-Language": options.lang ?? "en",
      },
    },
  );

  return raw.data ?? [];
}
