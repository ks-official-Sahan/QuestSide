import { NextRequest, NextResponse } from "next/server";
import { getCachedAllListings } from "@/lib/propertyfinder/cache";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const query = searchParams.get("q")?.toLowerCase();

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

    return NextResponse.json({
      success: true,
      count: properties.length,
      properties,
    });
  } catch (error) {
    console.error("[API Properties GET] Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch properties" },
      { status: 500 }
    );
  }
}
