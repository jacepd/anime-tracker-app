import { useEffect, useState } from "react";
import {
  View, Text, ScrollView, TouchableOpacity,
  ActivityIndicator, Modal, Image
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { jikanApi, Anime } from "@/lib/jikan";
import { useAnimeListStore, WatchStatus } from "@/stores/animeListStore";
import { useAuthStore } from "@/stores/authStore";
import { supabase } from "@/lib/supabase";

const STATUS_OPTIONS: { label: string; value: WatchStatus; emoji: string }[] = [
  { label: "Currently Watching", value: "watching", emoji: "▶️" },
  { label: "Completed", value: "completed", emoji: "✅" },
  { label: "Plan to Watch", value: "plan_to_watch", emoji: "📋" },
  { label: "On Hold", value: "on_hold", emoji: "⏸️" },
  { label: "Dropped", value: "dropped", emoji: "🗑️" },
];

export default function AnimeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuthStore();
  const { addEntry, updateEntry, removeEntry, getEntryByMalId } = useAnimeListStore();
  const [anime, setAnime] = useState<Anime | null>(null);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [saving, setSaving] = useState(false);

  const entry = anime ? getEntryByMalId(anime.mal_id) : undefined;

  useEffect(() => {
    jikanApi.getAnimeFull(Number(id)).then((res) => {
      setAnime(res.data);
      setLoading(false);
    });
  }, [id]);

  const handleAddOrUpdate = async (status: WatchStatus) => {
    if (!anime || !user) return;
    setSaving(true);

    const payload = {
      user_id: user.id,
      mal_id: anime.mal_id,
      title: anime.title_english ?? anime.title,
      image_url: anime.images.jpg.large_image_url,
      status,
      total_episodes: anime.episodes,
    };

    if (entry) {
      await updateEntry(entry.id, { status });
    } else {
      await addEntry(payload);
      // Log to activity feed
      await supabase.from("activity_feed").insert({
        user_id: user.id,
        activity_type: status === "watching" ? "started_watching" : "added_anime",
        mal_id: anime.mal_id,
        anime_title: payload.title,
        anime_image: payload.image_url,
        metadata: { status },
      });
    }
    setSaving(false);
    setModalVisible(false);
  };

  const handleRemove = async () => {
    if (!entry) return;
    await removeEntry(entry.id);
    setModalVisible(false);
  };

  if (loading || !anime) {
    return (
      <View className="flex-1 bg-secondary items-center justify-center">
        <ActivityIndicator size="large" color="#E85D04" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-secondary">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View className="relative">
          <Image
            source={{ uri: anime.images.jpg.large_image_url }}
            className="w-full h-72"
            resizeMode="cover"
          />
          <View className="absolute inset-0 bg-secondary/60" />
          <TouchableOpacity
            className="absolute top-4 left-4 bg-surface/80 rounded-full p-2"
            onPress={() => router.back()}
          >
            <Ionicons name="close" size={20} color="white" />
          </TouchableOpacity>
        </View>

        <View className="px-4 -mt-8">
          {/* Title & Score */}
          <View className="flex-row items-start justify-between">
            <View className="flex-1 mr-4">
              <Text className="text-text text-2xl font-heading leading-tight">
                {anime.title_english ?? anime.title}
              </Text>
              {anime.title_english && (
                <Text className="text-subtle text-sm font-body mt-1">{anime.title}</Text>
              )}
            </View>
            {anime.score && (
              <View className="bg-accent/20 rounded-xl px-3 py-2 items-center">
                <Text className="text-accent text-xl font-heading">{anime.score}</Text>
                <Text className="text-subtle text-xs font-body">MAL Score</Text>
              </View>
            )}
          </View>

          {/* Meta Info */}
          <View className="flex-row flex-wrap gap-2 mt-3">
            {anime.type && <Chip text={anime.type} />}
            {anime.episodes && <Chip text={`${anime.episodes} eps`} />}
            {anime.status && <Chip text={anime.status} />}
            {anime.year && <Chip text={`${anime.season ?? ""} ${anime.year}`} />}
          </View>

          {/* Genres */}
          <View className="flex-row flex-wrap gap-2 mt-2">
            {anime.genres.map((g) => (
              <View key={g.mal_id} className="bg-primary/20 rounded-full px-3 py-1">
                <Text className="text-primary text-xs font-bold">{g.name}</Text>
              </View>
            ))}
          </View>

          {/* Studios */}
          {anime.studios.length > 0 && (
            <Text className="text-subtle text-sm font-body mt-2">
              Studio: {anime.studios.map((s) => s.name).join(", ")}
            </Text>
          )}

          {/* Add to List Button */}
          <TouchableOpacity
            className={`mt-4 rounded-xl py-4 items-center flex-row justify-center ${
              entry ? "bg-surface border border-primary" : "bg-primary"
            }`}
            onPress={() => setModalVisible(true)}
          >
            <Ionicons
              name={entry ? "checkmark-circle" : "add-circle"}
              size={20}
              color={entry ? "#E85D04" : "white"}
            />
            <Text
              className={`ml-2 font-heading text-base ${entry ? "text-primary" : "text-white"}`}
            >
              {entry
                ? STATUS_OPTIONS.find((s) => s.value === entry.status)?.label ?? "In List"
                : "Add to List"}
            </Text>
          </TouchableOpacity>

          {/* Synopsis */}
          {anime.synopsis && (
            <View className="mt-6">
              <Text className="text-text font-heading text-lg mb-2">Synopsis</Text>
              <Text className="text-subtle font-body text-sm leading-relaxed">
                {anime.synopsis}
              </Text>
            </View>
          )}

          <View className="h-8" />
        </View>
      </ScrollView>

      {/* Add to List Modal */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <TouchableOpacity
          className="flex-1 bg-black/50"
          onPress={() => setModalVisible(false)}
        />
        <View className="bg-surface rounded-t-3xl px-6 pt-4 pb-8">
          <View className="w-12 h-1 bg-muted rounded-full self-center mb-4" />
          <Text className="text-text font-heading text-xl mb-4">Add to List</Text>
          {STATUS_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.value}
              className={`flex-row items-center py-4 border-b border-muted/50 ${
                entry?.status === opt.value ? "opacity-100" : "opacity-80"
              }`}
              onPress={() => handleAddOrUpdate(opt.value)}
              disabled={saving}
            >
              <Text className="text-xl mr-3">{opt.emoji}</Text>
              <Text className="text-text font-bold flex-1">{opt.label}</Text>
              {entry?.status === opt.value && (
                <Ionicons name="checkmark" size={18} color="#E85D04" />
              )}
            </TouchableOpacity>
          ))}
          {entry && (
            <TouchableOpacity
              className="flex-row items-center py-4 mt-2"
              onPress={handleRemove}
            >
              <Ionicons name="trash-outline" size={18} color="#EF4444" />
              <Text className="text-red-400 font-bold ml-3">Remove from List</Text>
            </TouchableOpacity>
          )}
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function Chip({ text }: { text: string }) {
  return (
    <View className="bg-muted rounded-full px-3 py-1">
      <Text className="text-text text-xs font-body">{text}</Text>
    </View>
  );
}
