import { test } from "node:test";
import assert from "node:assert/strict";
import { FIELD_LIMITS, HONEYPOT_FIELD, clientIp, createRateLimiter, parseInquiry } from "./inquiries.ts";

const valid = { name: "Test Person", email: "test@example.com" };

test("a valid inquiry is trimmed and unknown or empty fields are dropped", () => {
  assert.deepEqual(
    parseInquiry({ ...valid, email: " test@example.com ", phone: "", message: " a\nb ", extra: 1 }),
    { kind: "ok", inquiry: { ...valid, message: "a\nb" } },
  );
});

test("line breaks cannot reach the email subject", () => {
  const parsed = parseInquiry({ ...valid, name: "A\r\nBcc: x" });
  assert.equal(parsed.kind === "ok" && parsed.inquiry.name, "A Bcc: x");
});

test("wrong types, missing fields and over-long fields are rejected", () => {
  for (const body of [null, [], "x", {}, { name: "A" }, { ...valid, email: "nope" }, { ...valid, phone: 5 }, { ...valid, message: {} }]) {
    assert.equal(parseInquiry(body).kind, "invalid", JSON.stringify(body));
  }
  for (const [field, max] of Object.entries(FIELD_LIMITS)) {
    assert.equal(parseInquiry({ ...valid, [field]: "a".repeat(max + 1) }).kind, "invalid", field);
  }
  assert.equal(parseInquiry({ ...valid, message: "a".repeat(FIELD_LIMITS.message) }).kind, "ok");
});

test("a filled honeypot marks a bot, an empty one does not", () => {
  assert.equal(parseInquiry({ ...valid, [HONEYPOT_FIELD]: "http://spam" }).kind, "bot");
  assert.equal(parseInquiry({ ...valid, [HONEYPOT_FIELD]: "" }).kind, "ok");
});

test("client IP ignores headers a visitor can set", () => {
  const xff = { "x-forwarded-for": "1.1.1.1, 2.2.2.2", "x-vercel-forwarded-for": "3.3.3.3" };
  assert.equal(clientIp(new Headers(xff), false), "2.2.2.2");
  assert.equal(clientIp(new Headers(xff), true), "3.3.3.3");
  assert.equal(clientIp(new Headers({ ...xff, "cf-connecting-ip": "2001:db8::1" }), false), "2001:db8::1");
  assert.equal(clientIp(new Headers({ ...xff, "cf-connecting-ip": "4.4.4.4" }), true), "3.3.3.3");
  for (const ip of ["", "junk", "::1", "127.0.0.1", "::ffff:127.0.0.1", "10.0.0.8", "172.16.0.1"]) {
    assert.equal(clientIp(new Headers({ "x-forwarded-for": ip }), false), null, ip);
  }
});

test("the limiter blocks past the limit, per key, until the window ends", () => {
  const allow = createRateLimiter(1000);
  assert.deepEqual([0, 1, 2].map((t) => allow("a", 2, t)), [true, true, false]);
  assert.equal(allow("b", 2, 3), true);
  assert.equal(allow("a", 2, 1000), true);
});

test("the limiter forgets the oldest key when full", () => {
  const allow = createRateLimiter(1000, 2);
  allow("a", 1, 0);
  allow("b", 1, 1);
  allow("c", 1, 2);
  assert.equal(allow("b", 1, 3), false);
  assert.equal(allow("a", 1, 3), true);
});
