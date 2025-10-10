"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import prisma from "@/lib/db";
import { getDiscogsRelease, searchDiscogs } from "@/lib/discogs";

/**
 * Recherche des vinyles, artistes ou labels sur Discogs
 */
export async function searchVinylsAction(
  query: string,
  type: "release" | "artist" | "label" = "release",
  page = 1,
) {
  try {
    const data = await searchDiscogs(query, type, page);
    return { success: true, data };
  } catch (error) {
    console.error("Error searching Discogs:", error);
    return { success: false, error: "Failed to search Discogs" };
  }
}

/**
 * Récupère les détails d'un vinyle depuis Discogs
 */
export async function getVinylDetailsAction(id: string) {
  try {
    const data = await getDiscogsRelease(id);
    return { success: true, data };
  } catch (error) {
    console.error("Error fetching vinyl details:", error);
    return { success: false, error: "Failed to fetch vinyl details" };
  }
}

/**
 * Récupère tous les favoris de l'utilisateur connecté
 */
export async function getFavoritesAction() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return { success: false, error: "Non authentifié" };
    }

    const favorites = await prisma.vinyl.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
    });

    return { success: true, data: favorites };
  } catch (error) {
    console.error("Error fetching favorites:", error);
    return { success: false, error: "Failed to fetch favorites" };
  }
}

/**
 * Récupère un favori spécifique de l'utilisateur
 */
export async function getFavoriteByIdAction(discogsId: string) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return { success: false, error: "Non authentifié" };
    }

    const favorite = await prisma.vinyl.findUnique({
      where: {
        discogsId_userId: {
          discogsId,
          userId: session.user.id,
        },
      },
    });

    if (!favorite) {
      return { success: false, error: "Favorite not found" };
    }

    return { success: true, data: favorite };
  } catch (error) {
    console.error("Error fetching favorite:", error);
    return { success: false, error: "Failed to fetch favorite" };
  }
}

/**
 * Vérifie si un vinyle est dans les favoris de l'utilisateur
 */
export async function checkIsFavoriteAction(discogsId: string) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return { success: true, data: { isFavorite: false } };
    }

    const favorite = await prisma.vinyl.findUnique({
      where: {
        discogsId_userId: {
          discogsId,
          userId: session.user.id,
        },
      },
    });

    return { success: true, data: { isFavorite: !!favorite } };
  } catch (error) {
    console.error("Error checking favorite:", error);
    return { success: false, error: "Failed to check favorite" };
  }
}

/**
 * Ajoute un vinyle aux favoris de l'utilisateur
 */
export async function addFavoriteAction(vinylData: {
  discogsId: string;
  title: string;
  artist: string;
  year?: number;
  thumb?: string;
  coverImage?: string;
  genre?: string[];
  label?: string[];
}) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return { success: false, error: "Non authentifié" };
    }

    // Vérifier si déjà en favoris
    const existing = await prisma.vinyl.findUnique({
      where: {
        discogsId_userId: {
          discogsId: vinylData.discogsId,
          userId: session.user.id,
        },
      },
    });

    if (existing) {
      return { success: false, error: "Déjà dans vos favoris" };
    }

    const favorite = await prisma.vinyl.create({
      data: {
        discogsId: vinylData.discogsId,
        title: vinylData.title,
        artist: vinylData.artist,
        year: vinylData.year?.toString(),
        thumb: vinylData.thumb,
        coverImage: vinylData.coverImage,
        genre: vinylData.genre?.join(", "),
        label: vinylData.label?.join(", "),
        userId: session.user.id,
      },
    });

    revalidatePath("/favorites");
    return { success: true, data: favorite };
  } catch (error) {
    console.error("Error adding favorite:", error);
    return { success: false, error: "Failed to add favorite" };
  }
}

/**
 * Supprime un vinyle des favoris de l'utilisateur
 */
export async function removeFavoriteAction(discogsId: string) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return { success: false, error: "Non authentifié" };
    }

    await prisma.vinyl.delete({
      where: {
        discogsId_userId: {
          discogsId,
          userId: session.user.id,
        },
      },
    });

    revalidatePath("/favorites");
    return { success: true, data: { message: "Favori supprimé" } };
  } catch (error) {
    console.error("Error removing favorite:", error);
    return { success: false, error: "Failed to remove favorite" };
  }
}

/**
 * Toggle un favori (ajoute ou supprime)
 */
export async function toggleFavoriteAction(vinylData: {
  discogsId: string;
  title: string;
  artist: string;
  year?: number;
  thumb?: string;
  coverImage?: string;
  genre?: string[];
  label?: string[];
}) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return { success: false, error: "Non authentifié" };
    }

    // Vérifier si existe
    const existing = await prisma.vinyl.findUnique({
      where: {
        discogsId_userId: {
          discogsId: vinylData.discogsId,
          userId: session.user.id,
        },
      },
    });

    if (existing) {
      // Supprimer
      await prisma.vinyl.delete({
        where: {
          discogsId_userId: {
            discogsId: vinylData.discogsId,
            userId: session.user.id,
          },
        },
      });
      revalidatePath("/favorites");
      return { success: true, data: { action: "removed", isFavorite: false } };
    } else {
      // Ajouter
      await prisma.vinyl.create({
        data: {
          discogsId: vinylData.discogsId,
          title: vinylData.title,
          artist: vinylData.artist,
          year: vinylData.year?.toString(),
          thumb: vinylData.thumb,
          coverImage: vinylData.coverImage,
          genre: vinylData.genre?.join(", "),
          label: vinylData.label?.join(", "),
          userId: session.user.id,
        },
      });
      revalidatePath("/favorites");
      return { success: true, data: { action: "added", isFavorite: true } };
    }
  } catch (error) {
    console.error("Error toggling favorite:", error);
    return { success: false, error: "Failed to toggle favorite" };
  }
}
