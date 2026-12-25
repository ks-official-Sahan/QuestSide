import { NextRequest, NextResponse } from "next/server";
import { getCachedAllListings } from "@/lib/propertyfinder/cache";

const MAX_LIMIT = 100;

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const query = searchParams.get("q")?.slice(0, 100).toLowerCase();
    const asked = Number(searchParams.get("limit") ?? MAX_LIMIT);
    const limit = Number.isInteger(asked) && asked > 0 ? Math.min(asked, MAX_LIMIT) : MAX_LIMIT;

    let properties = await getCachedAllListings();

    if (category && category !== "All") {
      properties = properties.filter((p) => p.category === category);
    }

    if (query) {
      properties = properties.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.location.fullAddress.toLowerCase().includes(query) ||
          (p.developer && p.developer.toLowerCase().includes(query)) ||
          (p.type && p.type.toLowerCase().includes(query))
      );
    }

    const page = properties.slice(0, limit);
    return NextResponse.json(
      { success: true, count: page.length, total: properties.length, properties: page },
      { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=600" } },
    );
  } catch (error) {
    console.error("[API Properties GET] Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch properties" },
      { status: 500 }
    );
  }
}
