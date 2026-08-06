// ─────────────────────────────────────────────────────────────────────────────
// POST /api/inquiries
// Handles all inquiry form submissions from:
//   - Contact page          (source: "contact")
//   - Homepage form         (source: "homepage")
//   - Property detail page  (source: "property")
//
// Sends structured emails via Resend on success.
// ─────────────────────────────────────────────────────────────────────────────

import { type NextRequest, NextResponse, after } from "next/server";
import { Resend } from "resend";

export interface InquiryPayload {
  name: string;
  email: string;
  phone?: string;
  message?: string;
  service?: string;
  inquiryType?: string;
  propertyTitle?: string;
  propertySlug?: string;
  source?: "property" | "contact" | "homepage" | string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(body: unknown): body is InquiryPayload {
  if (typeof body !== "object" || body === null) return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.name === "string" &&
    b.name.trim().length > 0 &&
    typeof b.email === "string" &&
    EMAIL_REGEX.test(b.email)
  );
}

function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getClientIp(req: NextRequest): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  const realIp = req.headers.get("x-real-ip");
  if (realIp) {
    return realIp;
  }
  return "Unknown";
}

function buildSubject(inquiry: InquiryPayload): string {
  if (inquiry.propertyTitle)
    return `QuestSide Property Inquiry: ${inquiry.propertyTitle}`;
  if (inquiry.source === "contact")
    return `QuestSide Contact Inquiry from ${inquiry.name}`;
  return `New QuestSide Inquiry from ${inquiry.name}`;
}

function buildHtml(inquiry: InquiryPayload, clientIp: string): string {
  const serviceLabel = inquiry.service ?? inquiry.inquiryType ?? "General Inquiry";

  const safeName = escapeHtml(inquiry.name);
  const safeEmail = escapeHtml(inquiry.email);
  const safePhone = escapeHtml(inquiry.phone ?? "—");
  const safeService = escapeHtml(serviceLabel);
  const safePropertyTitle = inquiry.propertyTitle
    ? escapeHtml(inquiry.propertyTitle)
    : null;
  const safeSource = escapeHtml(inquiry.source ?? "unknown");
  const safeIp = escapeHtml(clientIp);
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

const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const ipRequestStore = new Map<string, { count: number; resetTime: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = ipRequestStore.get(ip);
  if (!record || now > record.resetTime) {
    ipRequestStore.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }
  record.count += 1;
  return false;
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute before submitting again." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!validate(body)) {
    return NextResponse.json(
      { error: "Name and a valid email address are required." },
      { status: 422 },
    );
  }

  const inquiry = body as InquiryPayload;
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
    console.warn("[QuestSide Inquiries] RESEND_API_KEY not set — returning simulated success");
    return NextResponse.json({ success: true, emailSent: false }, { status: 201 });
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
      html: buildHtml(inquiry, clientIp),
    });

    if (error) {
      console.error("[QuestSide Inquiries] Resend error:", error);
      return NextResponse.json(
        { success: true, emailSent: false },
        { status: 201 },
      );
    }

    after(() => {
      console.log("[QuestSide Inquiries] Email sent successfully:", data?.id);
    });
    return NextResponse.json(
      { success: true, emailSent: true },
      { status: 201 },
    );
  } catch (err) {
    console.error("[QuestSide Inquiries] Unexpected error:", err);
    return NextResponse.json(
      { success: true, emailSent: false },
      { status: 201 },
    );
  }
}
