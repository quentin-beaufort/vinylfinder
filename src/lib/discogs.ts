import type {
  DiscogsSearchResponse,
  DiscogsReleaseDetails,
} from "@/types/discogs";

const DISCOGS_API_URL = "https://api.discogs.com";
const USER_AGENT = process.env.DISCOGS_USER_AGENT || "VinylFinder/1.0";
const API_KEY = process.env.DISCOGS_API_KEY;
const API_SECRET = process.env.DISCOGS_API_SECRET;

/**
 * Génère les headers d'authentification pour l'API Discogs
 */
function getAuthHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    "User-Agent": USER_AGENT,
  };

  if (API_KEY && API_SECRET) {
    headers["Authorization"] = `Discogs key=${API_KEY}, secret=${API_SECRET}`;
  }

  return headers;
}

/**
 * Recherche des vinyles, artistes ou labels sur Discogs
 * @param query - Le terme de recherche
 * @param type - Le type de recherche (release, artist, label)
 * @param page - Le numéro de page pour la pagination
 */
export async function searchDiscogs(
  query: string,
  type: "release" | "artist" | "label" = "release",
  page = 1,
): Promise<DiscogsSearchResponse> {
  const params = new URLSearchParams({
    q: query,
    type,
    page: page.toString(),
    per_page: "20",
  });

  const response = await fetch(
    `${DISCOGS_API_URL}/database/search?${params.toString()}`,
    {
      headers: getAuthHeaders(),
      next: { revalidate: 3600 }, // Cache for 1 hour
    },
  );

  if (!response.ok) {
    throw new Error(`Discogs API error: ${response.status}`);
  }

  return response.json();
}

/**
 * Récupère les détails complets d'un release Discogs
 * @param releaseId - L'ID du release sur Discogs
 */
export async function getDiscogsRelease(
  releaseId: string,
): Promise<DiscogsReleaseDetails> {
  const response = await fetch(`${DISCOGS_API_URL}/releases/${releaseId}`, {
    headers: getAuthHeaders(),
    next: { revalidate: 86400 }, // Cache for 24 hours
  });

  if (!response.ok) {
    throw new Error(`Discogs API error: ${response.status}`);
  }

  return response.json();
}

/**
 * Récupère les détails d'un artiste Discogs
 * @param artistId - L'ID de l'artiste sur Discogs
 */
export async function getDiscogsArtist(artistId: string) {
  const response = await fetch(`${DISCOGS_API_URL}/artists/${artistId}`, {
    headers: getAuthHeaders(),
    next: { revalidate: 86400 },
  });

  if (!response.ok) {
    throw new Error(`Discogs API error: ${response.status}`);
  }

  return response.json();
}

/**
 * Récupère les releases d'un artiste
 * @param artistId - L'ID de l'artiste sur Discogs
 * @param page - Le numéro de page
 */
export async function getArtistReleases(artistId: string, page = 1) {
  const params = new URLSearchParams({
    page: page.toString(),
    per_page: "50",
  });

  const response = await fetch(
    `${DISCOGS_API_URL}/artists/${artistId}/releases?${params.toString()}`,
    {
      headers: getAuthHeaders(),
      next: { revalidate: 3600 },
    },
  );

  if (!response.ok) {
    throw new Error(`Discogs API error: ${response.status}`);
  }

  return response.json();
}
