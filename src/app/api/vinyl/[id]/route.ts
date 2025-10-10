import { type NextRequest, NextResponse } from "next/server";
import { getDiscogsRelease } from "@/lib/discogs";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const data = await getDiscogsRelease(id);
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching vinyl details:", error);
    return NextResponse.json(
      { error: "Failed to fetch vinyl details" },
      { status: 500 },
    );
  }
}
