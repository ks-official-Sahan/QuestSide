import type { AppPropertyLocation, PFLocation } from "./types";

export function formatFullAddress(
  tree: PFLocation["tree"],
  self: string,
): string {
  const ordered =
    tree && tree.length > 0 ? [...tree].reverse().map((n) => n.name) : [self];
  const withSelf = ordered[0] === self ? ordered : [self, ...ordered];
  const deduped = withSelf.filter((name, i, arr) => name && name !== arr[i - 1]);
  return `${deduped.join(", ")}.`;
}

export function toAppLocation(loc: PFLocation): AppPropertyLocation {
  return {
    id: loc.id,
    name: loc.name,
    fullAddress: formatFullAddress(loc.tree, loc.name),
  };
}

export function fallbackLocation(id?: number): AppPropertyLocation {
  return {
    id: id ?? 0,
    name: "Abu Dhabi",
    fullAddress: "Abu Dhabi, UAE.",
  };
}
