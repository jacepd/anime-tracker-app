// Jikan v4 — Unofficial MyAnimeList API (no key required)
const BASE_URL = "https://api.jikan.moe/v4";

export interface Anime {
  mal_id: number;
  title: string;
  title_english?: string;
  images: {
    jpg: { image_url: string; large_image_url: string };
    webp: { image_url: string; large_image_url: string };
  };
  synopsis?: string;
  score?: number;
  scored_by?: number;
  rank?: number;
  popularity?: number;
  episodes?: number;
  status: string;
  aired: { string: string };
  genres: { mal_id: number; name: string }[];
  studios: { mal_id: number; name: string }[];
  rating?: string;
  trailer?: { youtube_id?: string; url?: string };
  type?: string;
  season?: string;
  year?: number;
}

export interface JikanResponse<T> {
  data: T;
  pagination?: {
    last_visible_page: number;
    has_next_page: boolean;
    current_page: number;
    items: { count: number; total: number; per_page: number };
  };
}

// Rate limit: 3 req/sec, 60 req/min — add a simple delay helper
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

async function jikanFetch<T>(endpoint: string): Promise<T> {
  await delay(350); // stay under rate limit
  const res = await fetch(`${BASE_URL}${endpoint}`);
  if (!res.ok) throw new Error(`Jikan error: ${res.status}`);
  return res.json();
}

export const jikanApi = {
  // Search anime by query
  searchAnime: (query: string, page = 1) =>
    jikanFetch<JikanResponse<Anime[]>>(
      `/anime?q=${encodeURIComponent(query)}&page=${page}&limit=20&sfw=true`
    ),

  // Get anime by ID
  getAnime: (id: number) =>
    jikanFetch<JikanResponse<Anime>>(`/anime/${id}`),

  // Get full details (includes relations, characters, etc.)
  getAnimeFull: (id: number) =>
    jikanFetch<JikanResponse<Anime>>(`/anime/${id}/full`),

  // Top anime (all time)
  getTopAnime: (page = 1, filter?: "airing" | "upcoming" | "bypopularity") =>
    jikanFetch<JikanResponse<Anime[]>>(
      `/top/anime?page=${page}${filter ? `&filter=${filter}` : ""}`
    ),

  // Currently airing this season
  getCurrentSeason: (page = 1) =>
    jikanFetch<JikanResponse<Anime[]>>(`/seasons/now?page=${page}`),

  // Upcoming next season
  getUpcomingSeason: (page = 1) =>
    jikanFetch<JikanResponse<Anime[]>>(`/seasons/upcoming?page=${page}`),

  // Anime by genre (genre IDs: 1=Action, 2=Adventure, 4=Comedy, 8=Drama, 10=Fantasy, etc.)
  getAnimeByGenre: (genreId: number, page = 1) =>
    jikanFetch<JikanResponse<Anime[]>>(
      `/anime?genres=${genreId}&page=${page}&order_by=score&sort=desc`
    ),

  // Get all genres list
  getGenres: () =>
    jikanFetch<JikanResponse<{ mal_id: number; name: string; count: number }[]>>(
      `/genres/anime`
    ),

  // Get anime recommendations based on an anime
  getRecommendations: (id: number) =>
    jikanFetch<JikanResponse<{ entry: Anime }[]>>(
      `/anime/${id}/recommendations`
    ),
};
