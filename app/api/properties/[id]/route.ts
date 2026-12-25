import { NextRequest, NextResponse } from "next/server";
import { getListingBySlug, getCachedListingById } from "@/lib/propertyfinder/cache";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const property = (await getListingBySlug(id)) || (await getCachedListingById(id));

    if (!property) {
      return NextResponse.json(
        { error: "Property not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, property },
      { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=600" } },
    );
  } catch (error) {
    console.error("[API Property Detail GET] Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch property detail" },
      { status: 500 }
    );
  }
}
