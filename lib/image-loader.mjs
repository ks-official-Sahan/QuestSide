// next/image loader: local photos are resized once at build (scripts/resize-photos.mjs) into
// public/w/, since Vercel's own resizer is metered. Hosts that resize by URL (Unsplash,
// Cloudinary) get the width in the URL. Any other src goes out unchanged.

/** Folders under public/ whose photos get resized copies. */
export const DIRS = ["images"];
/** Source formats resized; every copy is .webp. */
export const EXTS = ["webp", "png", "jpg", "jpeg"];
/** Widths made for each photo; also next.config's deviceSizes. */
export const WIDTHS = [384, 768, 1280, 1920];

const LOCAL = new RegExp(`^/((?:${DIRS.join("|")})/[^/]+)\\.(?:${EXTS.join("|")})$`, "i");
const CLOUDINARY = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.+)$/;

export default function loader({ src, width }) {
  const local = src.match(LOCAL);
  if (local) {
    const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
    return `/w/${local[1]}-${w}.webp`;
  }
  const cloud = src.match(CLOUDINARY);
  if (cloud) return `${cloud[1]}w_${width},q_auto,f_auto/${cloud[2]}`;
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    return url.toString();
  }
  return src;
}
