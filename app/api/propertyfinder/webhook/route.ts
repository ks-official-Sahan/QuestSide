import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    console.log("[PF Webhook Received]", body);

    revalidateTag("pf-listings", "max");

    return NextResponse.json({ success: true, message: "Revalidated pf-listings tag" });
  } catch (error) {
    console.error("[PF Webhook Error]", error);
    return NextResponse.json({ error: "Invalid webhook payload" }, { status: 400 });
  }
}
