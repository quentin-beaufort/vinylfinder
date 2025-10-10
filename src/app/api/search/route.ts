import { type NextRequest, NextResponse } from "next/server";
import { searchDiscogs } from "@/lib/discogs";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get("q");
    const type = searchParams.get("type") as
      | "release"
      | "artist"
      | "label"
      | null;
    const page = searchParams.get("page");

    if (!query) {
      return NextResponse.json(
        { error: "Query parameter is required" },
        { status: 400 },
      );
    }

    const data = await searchDiscogs(
      query,
      type || "release",
      page ? parseInt(page, 10) : 1,
    );

    return NextResponse.json(data);
  } catch (error) {
    console.error("Error searching Discogs:", error);
    return NextResponse.json(
      { error: "Failed to search Discogs" },
      { status: 500 },
    );
  }
}
