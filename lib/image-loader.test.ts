import { test } from "node:test";
import assert from "node:assert/strict";
import loader from "./image-loader.mjs";

test("local photos map to the next resized copy up", () => {
  assert.equal(loader({ src: "/images/ceo.jpeg", width: 640 }), "/w/images/ceo-768.webp");
  assert.equal(loader({ src: "/images/logo.png", width: 384 }), "/w/images/logo-384.webp");
  assert.equal(loader({ src: "/images/a.jpg", width: 100 }), "/w/images/a-384.webp");
  assert.equal(loader({ src: "/images/a.webp", width: 3840 }), "/w/images/a-1920.webp");
});

test("Unsplash and Cloudinary get the width in the URL", () => {
  assert.equal(
    loader({ src: "https://images.unsplash.com/photo-1?auto=format&fit=crop&w=2400&q=85", width: 768 }),
    "https://images.unsplash.com/photo-1?auto=format&fit=crop&w=768&q=85"
  );
  assert.equal(
    loader({ src: "https://res.cloudinary.com/demo/image/upload/v1/a.jpg", width: 640 }),
    "https://res.cloudinary.com/demo/image/upload/w_640,q_auto,f_auto/v1/a.jpg"
  );
});

test("other sources pass through unchanged", () => {
  for (const src of [
    "https://static.shared.propertyfinder.ae/x.jpg",
    "/images/nested/a.png",
    "/logo.png",
    "/images/icon.svg",
  ])
    assert.equal(loader({ src, width: 640 }), src);
});
