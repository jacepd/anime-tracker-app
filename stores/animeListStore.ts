import { create } from "zustand";
import { supabase } from "@/lib/supabase";

export type WatchStatus = "watching" | "completed" | "plan_to_watch" | "dropped" | "on_hold";

export interface AnimeListEntry {
  id: string;
  user_id: string;
  mal_id: number;
  title: string;
  image_url: string;
  status: WatchStatus;
  score?: number;
  review?: string;
  episodes_watched?: number;
  total_episodes?: number;
  created_at: string;
  updated_at: string;
}

interface AnimeListState {
  entries: AnimeListEntry[];
  loading: boolean;
  fetchEntries: (userId: string) => Promise<void>;
  addEntry: (entry: Omit<AnimeListEntry, "id" | "created_at" | "updated_at">) => Promise<void>;
  updateEntry: (id: string, updates: Partial<AnimeListEntry>) => Promise<void>;
  removeEntry: (id: string) => Promise<void>;
  getEntryByMalId: (malId: number) => AnimeListEntry | undefined;
}

export const useAnimeListStore = create<AnimeListState>((set, get) => ({
  entries: [],
  loading: false,

  fetchEntries: async (userId: string) => {
    set({ loading: true });
    const { data, error } = await supabase
      .from("anime_list")
      .select("*")
      .eq("user_id", userId)
      .order("updated_at", { ascending: false });
    if (!error && data) set({ entries: data });
    set({ loading: false });
  },

  addEntry: async (entry) => {
    const { data, error } = await supabase
      .from("anime_list")
      .insert(entry)
      .select()
      .single();
    if (!error && data) {
      set((state) => ({ entries: [data, ...state.entries] }));
    }
  },

  updateEntry: async (id, updates) => {
    const { data, error } = await supabase
      .from("anime_list")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select()
      .single();
    if (!error && data) {
      set((state) => ({
        entries: state.entries.map((e) => (e.id === id ? data : e)),
      }));
    }
  },

  removeEntry: async (id) => {
    await supabase.from("anime_list").delete().eq("id", id);
    set((state) => ({ entries: state.entries.filter((e) => e.id !== id) }));
  },

  getEntryByMalId: (malId) => {
    return get().entries.find((e) => e.mal_id === malId);
  },
}));
