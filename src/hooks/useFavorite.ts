import { useCallback, useEffect, useState } from "react";
import type { DiscogsReleaseDetails } from "@/types/discogs";

export function useFavorite(vinylId: string) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Vérifier si le vinyle est déjà un favori
  useEffect(() => {
    const checkFavorite = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`/api/favorites/${vinylId}`);
        setIsFavorite(response.ok);
      } catch (err) {
        console.error("Error checking favorite:", err);
      } finally {
        setIsLoading(false);
      }
    };

    if (vinylId) {
      checkFavorite();
    }
  }, [vinylId]);

  // Ajouter aux favoris
  const addToFavorites = useCallback(async (vinyl: DiscogsReleaseDetails) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/favorites", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          discogsId: vinyl.id.toString(),
          title: vinyl.title,
          artist: vinyl.artists?.[0]?.name || "Unknown Artist",
          year: vinyl.year?.toString(),
          genre: vinyl.genres?.[0],
          style: vinyl.styles?.[0],
          coverImage: vinyl.cover_image || vinyl.thumb,
          label: vinyl.labels?.[0]?.name,
          country: vinyl.country,
          format: vinyl.formats?.[0]?.name,
          tracklist: vinyl.tracklist,
          notes: vinyl.notes,
        }),
      });

      if (response.ok) {
        setIsFavorite(true);
        return { success: true };
      } else if (response.status === 409) {
        // Déjà dans les favoris
        setIsFavorite(true);
        return { success: true, alreadyExists: true };
      } else {
        const data = await response.json();
        setError(data.error || "Failed to add favorite");
        return { success: false, error: data.error };
      }
    } catch (err) {
      const errorMessage = "Une erreur est survenue";
      setError(errorMessage);
      console.error("Error adding favorite:", err);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Retirer des favoris
  const removeFromFavorites = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/favorites/${vinylId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setIsFavorite(false);
        return { success: true };
      } else {
        const data = await response.json();
        setError(data.error || "Failed to remove favorite");
        return { success: false, error: data.error };
      }
    } catch (err) {
      const errorMessage = "Une erreur est survenue";
      setError(errorMessage);
      console.error("Error removing favorite:", err);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, [vinylId]);

  // Toggle favori
  const toggleFavorite = useCallback(
    async (vinyl?: DiscogsReleaseDetails) => {
      if (isFavorite) {
        return removeFromFavorites();
      } else if (vinyl) {
        return addToFavorites(vinyl);
      }
      return { success: false, error: "Vinyl data required to add favorite" };
    },
    [isFavorite, addToFavorites, removeFromFavorites],
  );

  return {
    isFavorite,
    isLoading,
    error,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
  };
}
