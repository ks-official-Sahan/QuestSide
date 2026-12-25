import { afterEach, test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { isWebhookAuthorized } from "./webhook-auth.ts";

const env = process.env as Record<string, string | undefined>;
const body = '{"type":"listing.published"}';
const sign = (secret: string) => createHmac("sha256", secret).update(body).digest("hex");
const ok = (headers: Record<string, string>, raw = body) => isWebhookAuthorized(new Headers(headers), raw);

afterEach(() => {
  delete env.PF_WEBHOOK_SECRET;
  delete env.WEBHOOK_URL_SECRET;
  delete env.NODE_ENV;
});

test("a signature must match the secret and the body", () => {
  env.PF_WEBHOOK_SECRET = "s";
  env.WEBHOOK_URL_SECRET = "u";
  assert.equal(ok({ "x-signature": sign("s") }), true);
  assert.equal(ok({ "x-hub-signature-256": `sha256=${sign("s").toUpperCase()}` }), true);
  assert.equal(ok({ "x-signature": sign("other") }), false);
  assert.equal(ok({ "x-signature": sign("s") }, "{}"), false);
  assert.equal(ok({}), false);
  assert.equal(ok({ authorization: "Bearer u" }), false);
});

test("the bearer secret works while no signing secret is set", () => {
  env.PF_WEBHOOK_SECRET = "NOT_SET";
  env.WEBHOOK_URL_SECRET = "u";
  assert.equal(ok({ authorization: "Bearer u" }), true);
  assert.equal(ok({ authorization: "Bearer x" }), false);
  assert.equal(ok({}), false);
});

test("without a secret production refuses and development accepts", () => {
  assert.equal(ok({}), true);
  env.NODE_ENV = "production";
  assert.equal(ok({}), false);
});
