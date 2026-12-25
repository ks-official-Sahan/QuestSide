// ─────────────────────────────────────────────────────────────────────────────
// POST /api/inquiries
// Handles all inquiry form submissions from:
//   - Contact page          (source: "contact")
//   - Homepage form         (source: "homepage")
//   - Property detail page  (source: "property")
//
// Sends one email via Resend. The email is the only copy of an inquiry, so any failure to
// send it answers with an error and the visitor can try again.
// ─────────────────────────────────────────────────────────────────────────────

import { type NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import {
  MAX_BODY_BYTES,
  PER_IP_LIMIT,
  UNKNOWN_IP_LIMIT,
  clientIp,
  createRateLimiter,
  parseInquiry,
  type InquiryPayload,
} from "@/lib/inquiries";
import { readBody } from "@/lib/read-body";

const allow = createRateLimiter();

function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function buildSubject(inquiry: InquiryPayload): string {
  if (inquiry.propertyTitle)
    return `QuestSide Property Inquiry: ${inquiry.propertyTitle}`;
  if (inquiry.source === "contact")
    return `QuestSide Contact Inquiry from ${inquiry.name}`;
  return `New QuestSide Inquiry from ${inquiry.name}`;
}

function buildHtml(inquiry: InquiryPayload, ip: string): string {
  const serviceLabel = inquiry.service ?? inquiry.inquiryType ?? "General Inquiry";

  const safeName = escapeHtml(inquiry.name);
  const safeEmail = escapeHtml(inquiry.email);
  const safePhone = escapeHtml(inquiry.phone ?? "—");
  const safeService = escapeHtml(serviceLabel);
  const safePropertyTitle = inquiry.propertyTitle
    ? escapeHtml(inquiry.propertyTitle)
    : null;
  const safeSource = escapeHtml(inquiry.source ?? "unknown");
  const safeIp = escapeHtml(ip);
  const safeMessage = escapeHtml(inquiry.message ?? "—").replace(/\n/g, "<br>");

  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #c5a059; border-radius: 12px; background-color: #050505; color: #ffffff;">
      <h2 style="margin: 0 0 24px; color: #c5a059; border-b: 1px solid #333; padding-bottom: 12px;">New QuestSide Real Estate Inquiry</h2>
      <table style="width:100%; border-collapse: collapse; color: #e5e7eb;">
        <tr><td style="padding:8px 0; color:#9ca3af; width:140px;">Name</td><td style="padding:8px 0; font-weight:600; color:#ffffff;">${safeName}</td></tr>
        <tr><td style="padding:8px 0; color:#9ca3af;">Email</td><td style="padding:8px 0;"><a href="mailto:${safeEmail}" style="color:#c5a059;">${safeEmail}</a></td></tr>
        <tr><td style="padding:8px 0; color:#9ca3af;">Phone / WhatsApp</td><td style="padding:8px 0;">${safePhone}</td></tr>
        <tr><td style="padding:8px 0; color:#9ca3af;">Service Interest</td><td style="padding:8px 0; color:#c5a059;">${safeService}</td></tr>
        ${safePropertyTitle ? `<tr><td style="padding:8px 0; color:#9ca3af;">Property</td><td style="padding:8px 0;"><strong style="color:#ffffff;">${safePropertyTitle}</strong></td></tr>` : ""}
        <tr><td style="padding:8px 0; color:#9ca3af;">Source</td><td style="padding:8px 0;">${safeSource}</td></tr>
        <tr><td style="padding:8px 0; color:#9ca3af;">Client IP</td><td style="padding:8px 0;">${safeIp}</td></tr>
        <tr><td style="padding:8px 0; color:#9ca3af; vertical-align:top;">Message</td><td style="padding:8px 0;">${safeMessage}</td></tr>
      </table>
      <hr style="margin: 24px 0; border: none; border-top: 1px solid #333;" />
      <p style="margin:0; color:#6b7280; font-size:12px;">QuestSide Real Estate Abu Dhabi (Valorem Group) • Received at ${new Date().toLocaleString("en-AE", { timeZone: "Asia/Dubai" })}</p>
    </div>
  `;
}

const SEND_FAILED = { error: "Could not send your inquiry. Please try again." };

export async function POST(req: NextRequest): Promise<NextResponse> {
  const ip = clientIp(req.headers);
  if (!allow(ip ?? "unknown", ip ? PER_IP_LIMIT : UNKNOWN_IP_LIMIT)) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  const raw = await readBody(req, MAX_BODY_BYTES);
  if (raw === null) return NextResponse.json({ error: "Request is too large" }, { status: 413 });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = parseInquiry(body);
  if (parsed.kind === "invalid") return NextResponse.json({ error: parsed.error }, { status: 422 });
  // Same answer as a real success, so the bot learns nothing.
  if (parsed.kind === "bot") return NextResponse.json({ success: true, emailSent: true }, { status: 201 });
  const { inquiry } = parsed;
  const inquiryId = `inq_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 7)}`;

  // PII Redacted log for audit compliance
  console.log("[QuestSide Inquiry Received]", {
    inquiryId,
    source: inquiry.source ?? "unknown",
    hasEmail: Boolean(inquiry.email),
    hasPhone: Boolean(inquiry.phone),
    propertySlug: inquiry.propertySlug ?? "—",
    receivedAt: new Date().toISOString(),
  });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[QuestSide Inquiries] Not sent: RESEND_API_KEY is not set", { inquiryId });
    return NextResponse.json({ error: "Email delivery is not configured" }, { status: 503 });
  }

  const rawRecipients = process.env.RESEND_RECIPIENT_EMAILS || "info@questside.ae";
  const rawCcRecipients = process.env.RESEND_CC_EMAILS || "info@valoremrealestate.ae";
  const senderEmail = process.env.RESEND_SENDER_EMAIL ?? "onboarding@resend.dev";
  const senderName = process.env.RESEND_SENDER_NAME ?? "QuestSide Real Estate";
  const recipientEmails = rawRecipients
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);
  const ccEmails = rawCcRecipients
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: `${senderName} <${senderEmail}>`,
      to: recipientEmails,
      cc: ccEmails.length > 0 ? ccEmails : undefined,
      replyTo: inquiry.email,
      subject: buildSubject(inquiry),
      html: buildHtml(inquiry, ip ?? "Unknown"),
    });

    if (error) {
      // Not error.message: Resend quotes email addresses in it.
      console.error("[QuestSide Inquiries] Not sent:", { inquiryId, reason: error.name });
      return NextResponse.json(SEND_FAILED, { status: 503 });
    }

    console.log("[QuestSide Inquiries] Sent:", { inquiryId, emailId: data?.id });
    return NextResponse.json({ success: true, emailSent: true }, { status: 201 });
  } catch (err) {
    console.error("[QuestSide Inquiries] Not sent:", { inquiryId, reason: err instanceof Error ? err.name : "unknown" });
    return NextResponse.json(SEND_FAILED, { status: 503 });
  }
}
