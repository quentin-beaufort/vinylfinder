import { type NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/db";

// DELETE - Supprimer un vinyle des favoris par son discogsId
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const { id } = await params;

    const deleted = await prisma.vinyl.delete({
      where: {
        discogsId_userId: {
          discogsId: id,
          userId: session.user.id,
        },
      },
    });

    return NextResponse.json(deleted);
  } catch (error) {
    console.error("Error deleting favorite:", error);
    return NextResponse.json(
      { error: "Failed to delete favorite or favorite not found" },
      { status: 404 },
    );
  }
}

// GET - Récupérer un favori spécifique par son discogsId
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const { id } = await params;

    const favorite = await prisma.vinyl.findUnique({
      where: {
        discogsId_userId: {
          discogsId: id,
          userId: session.user.id,
        },
      },
    });

    if (!favorite) {
      return NextResponse.json(
        { error: "Favorite not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(favorite);
  } catch (error) {
    console.error("Error fetching favorite:", error);
    return NextResponse.json(
      { error: "Failed to fetch favorite" },
      { status: 500 },
    );
  }
}
