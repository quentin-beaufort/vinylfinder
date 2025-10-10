import { type NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/db";

// GET - Récupérer tous les favoris de l'utilisateur connecté
export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const favorites = await prisma.vinyl.findMany({
      where: {
        userId: session.user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(favorites);
  } catch (error) {
    console.error("Error fetching favorites:", error);
    return NextResponse.json(
      { error: "Failed to fetch favorites" },
      { status: 500 },
    );
  }
}

// POST - Ajouter un vinyle aux favoris de l'utilisateur connecté
export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const body = await request.json();
    const {
      discogsId,
      title,
      artist,
      year,
      genre,
      style,
      coverImage,
      label,
      country,
      format,
      tracklist,
      notes,
    } = body;

    // Vérifier si le vinyle existe déjà pour cet utilisateur
    const existing = await prisma.vinyl.findUnique({
      where: {
        discogsId_userId: {
          discogsId,
          userId: session.user.id,
        },
      },
    });

    if (existing) {
      return NextResponse.json(
        { error: "This vinyl is already in your favorites" },
        { status: 409 },
      );
    }

    // Créer le nouveau favori
    const favorite = await prisma.vinyl.create({
      data: {
        discogsId,
        title,
        artist,
        year,
        genre,
        style,
        coverImage,
        label,
        country,
        format,
        tracklist,
        notes,
        userId: session.user.id,
      },
    });

    return NextResponse.json(favorite, { status: 201 });
  } catch (error) {
    console.error("Error adding favorite:", error);
    return NextResponse.json(
      { error: "Failed to add favorite" },
      { status: 500 },
    );
  }
}
