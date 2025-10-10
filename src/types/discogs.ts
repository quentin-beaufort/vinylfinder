// Types pour la recherche Discogs
export interface DiscogsSearchResult {
  id: number;
  type: string;
  title: string;
  thumb: string;
  cover_image: string;
  year?: string;
  genre?: string[];
  style?: string[];
  country?: string;
  format?: string[];
  label?: string[];
  resource_url: string;
}

export interface DiscogsSearchResponse {
  results: DiscogsSearchResult[];
  pagination: {
    page: number;
    pages: number;
    per_page: number;
    items: number;
    urls: {
      next?: string;
      prev?: string;
    };
  };
}

// Types pour les détails d'un release
export interface DiscogsTrack {
  position: string;
  type_: string;
  title: string;
  duration: string;
}

export interface DiscogsArtist {
  name: string;
  anv: string;
  join: string;
  role: string;
  tracks: string;
  id: number;
  resource_url: string;
}

export interface DiscogsLabel {
  name: string;
  catno: string;
  entity_type: string;
  entity_type_name: string;
  id: number;
  resource_url: string;
}

export interface DiscogsFormat {
  name: string;
  qty: string;
  descriptions?: string[];
}

export interface DiscogsReleaseDetails {
  id: number;
  title: string;
  artists: DiscogsArtist[];
  labels: DiscogsLabel[];
  formats: DiscogsFormat[];
  year: number;
  released: string;
  country: string;
  genres: string[];
  styles: string[];
  tracklist: DiscogsTrack[];
  notes?: string;
  images?: {
    type: string;
    uri: string;
    resource_url: string;
    uri150: string;
    width: number;
    height: number;
  }[];
  thumb: string;
  cover_image: string;
  resource_url: string;
  uri: string;
}

// Type pour les favoris locaux
export interface Favorite {
  id: number;
  discogsId: string;
  title: string;
  artist: string;
  year?: string;
  genre?: string;
  style?: string;
  coverImage?: string;
  label?: string;
  country?: string;
  format?: string;
  tracklist?: DiscogsTrack[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
