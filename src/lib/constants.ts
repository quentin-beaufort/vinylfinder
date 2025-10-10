/**
 * Configuration et constantes de l'application Vinyl Finder
 */

export const DISCOGS_CONFIG = {
  API_URL: "https://api.discogs.com",
  USER_AGENT: process.env.DISCOGS_USER_AGENT || "VinylFinder/1.0",
  RATE_LIMIT: {
    WITHOUT_AUTH: 25,
    WITH_AUTH: 60,
  },
  CACHE_DURATION: {
    SEARCH: 3600,
    RELEASE: 86400,
    ARTIST: 86400,
  },
} as const;

export const PAGINATION = {
  SEARCH_RESULTS_PER_PAGE: 20,
  ARTIST_RELEASES_PER_PAGE: 50,
} as const;

export const ERROR_MESSAGES = {
  SEARCH_FAILED: "Erreur lors de la recherche. Veuillez réessayer.",
  FETCH_FAILED: "Impossible de charger les données. Veuillez réessayer.",
  FAVORITE_ADD_FAILED: "Impossible d'ajouter aux favoris.",
  FAVORITE_REMOVE_FAILED: "Impossible de retirer des favoris.",
  FAVORITE_ALREADY_EXISTS: "Ce vinyle est déjà dans vos favoris.",
  NO_RESULTS: "Aucun résultat trouvé pour cette recherche.",
  DATABASE_ERROR: "Erreur de connexion à la base de données.",
  RATE_LIMIT_EXCEEDED:
    "Trop de requêtes. Veuillez patienter quelques instants.",
  VINYL_NOT_FOUND: "Vinyle non trouvé.",
} as const;

export const SUCCESS_MESSAGES = {
  FAVORITE_ADDED: "Vinyle ajouté aux favoris !",
  FAVORITE_REMOVED: "Vinyle retiré des favoris.",
} as const;

export const UI_LABELS = {
  APP_NAME: "Vinyl Finder",
  APP_DESCRIPTION:
    "Recherchez et sauvegardez vos vinyles favoris depuis Discogs",
  SEARCH_PLACEHOLDER: "Rechercher un vinyle, artiste ou label...",
  SEARCH_BUTTON: "Rechercher",
  LOADING: "Chargement...",
  BACK_BUTTON: "← Retour",
  ADD_TO_FAVORITES: "🤍 Ajouter aux favoris",
  REMOVE_FROM_FAVORITES: "❤️ Retirer des favoris",
  NO_FAVORITES: "Vous n'avez pas encore de favoris",
  START_SEARCHING: "Commencer la recherche",
} as const;

export const SEARCH_TYPES = {
  RELEASE: "release",
  ARTIST: "artist",
  LABEL: "label",
} as const;

export const SEARCH_TYPE_LABELS = {
  [SEARCH_TYPES.RELEASE]: "Vinyles",
  [SEARCH_TYPES.ARTIST]: "Artistes",
  [SEARCH_TYPES.LABEL]: "Labels",
} as const;

export const INFO_ICONS = {
  YEAR: "📅",
  GENRE: "🎸",
  COUNTRY: "🌍",
  FORMAT: "💿",
  LABEL: "🏷️",
  DURATION: "⏱️",
  SEARCH: "🔍",
  FAVORITE: "❤️",
  MUSIC: "🎵",
} as const;

export const IMAGE_CONFIG = {
  ALLOWED_DOMAINS: ["i.discogs.com", "img.discogs.com"],
  FALLBACK_ICON: "🎵",
  SIZES: {
    THUMBNAIL: "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
    DETAIL: "(max-width: 768px) 100vw, 400px",
  },
} as const;

export const ROUTES = {
  HOME: "/",
  FAVORITES: "/favorites",
  VINYL_DETAIL: (id: string | number) => `/vinyl/${id}`,
  API: {
    SEARCH: "/api/search",
    FAVORITES: "/api/favorites",
    FAVORITE_BY_ID: (id: string) => `/api/favorites/${id}`,
    VINYL_BY_ID: (id: string) => `/api/vinyl/${id}`,
  },
} as const;

export const APP_CONFIG = {
  LOCALE: "fr",
  TIMEZONE: "Europe/Paris",
  DEFAULT_THEME: "system", // 'light', 'dark', ou 'system'
} as const;

export const DEFAULT_METADATA = {
  TITLE: "Vinyl Finder - Recherche de vinyles sur Discogs",
  DESCRIPTION: "Recherchez et sauvegardez vos vinyles favoris depuis Discogs",
  OG_IMAGE: "/og-image.png",
} as const;
