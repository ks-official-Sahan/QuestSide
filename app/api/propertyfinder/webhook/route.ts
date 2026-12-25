import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { isWebhookAuthorized } from "@/lib/propertyfinder/webhook-auth";
import { readBody } from "@/lib/read-body";

const MAX_BODY_BYTES = 256 * 1024;

export async function POST(req: NextRequest) {
  const raw = await readBody(req, MAX_BODY_BYTES);
  if (raw === null) {
    return NextResponse.json({ error: "Payload too large" }, { status: 413 });
  }
  if (!isWebhookAuthorized(req.headers, raw)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let event: { type?: unknown } | null;
  try {
    event = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid webhook payload" }, { status: 400 });
  }

  console.log("[PF Webhook] Received", String(event?.type ?? "unknown").slice(0, 60));
  revalidateTag("pf-listings", "max");

  return NextResponse.json({ success: true, message: "Revalidated pf-listings tag" });
}
