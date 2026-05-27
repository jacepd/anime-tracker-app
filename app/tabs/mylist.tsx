import { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuthStore } from "@/stores/authStore";
import { useAnimeListStore, WatchStatus } from "@/stores/animeListStore";
import { AnimeListCard } from "@/components/anime/AnimeListCard";

const TABS: { label: string; value: WatchStatus }[] = [
  { label: "Watching", value: "watching" },
  { label: "Completed", value: "completed" },
  { label: "Plan to Watch", value: "plan_to_watch" },
  { label: "On Hold", value: "on_hold" },
  { label: "Dropped", value: "dropped" },
];

export default function MyListScreen() {
  const { user } = useAuthStore();
  const { entries, fetchEntries } = useAnimeListStore();
  const [activeTab, setActiveTab] = useState<WatchStatus>("watching");

  useEffect(() => {
    if (user) fetchEntries(user.id);
  }, [user]);

  const filtered = entries.filter((e) => e.status === activeTab);

  const stats = {
    watching: entries.filter((e) => e.status === "watching").length,
    completed: entries.filter((e) => e.status === "completed").length,
    plan_to_watch: entries.filter((e) => e.status === "plan_to_watch").length,
  };

  return (
    <SafeAreaView className="flex-1 bg-secondary">
      {/* Header */}
      <View className="px-4 pt-4 pb-2">
        <Text className="text-text text-2xl font-heading">My Anime List</Text>
        <View className="flex-row mt-3 gap-4">
          <StatBadge label="Watching" value={stats.watching} color="text-accent" />
          <StatBadge label="Completed" value={stats.completed} color="text-green-400" />
          <StatBadge label="Planned" value={stats.plan_to_watch} color="text-blue-400" />
        </View>
      </View>

      {/* Status Tabs */}
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={TABS}
        keyExtractor={(t) => t.value}
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            className={`mr-2 px-4 py-2 rounded-full ${
              activeTab === item.value ? "bg-primary" : "bg-surface"
            }`}
            onPress={() => setActiveTab(item.value)}
          >
            <Text
              className={`text-sm font-bold ${
                activeTab === item.value ? "text-white" : "text-subtle"
              }`}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Anime Entries */}
      <FlatList
        data={filtered}
        keyExtractor={(e) => e.id}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        renderItem={({ item }) => <AnimeListCard entry={item} />}
        ListEmptyComponent={
          <View className="items-center mt-20">
            <Text className="text-4xl mb-3">📭</Text>
            <Text className="text-subtle font-body text-base text-center">
              No anime in this list yet.{"\n"}Search and add some!
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

function StatBadge({
  label, value, color,
}: {
  label: string; value: number; color: string;
}) {
  return (
    <View className="items-center">
      <Text className={`text-xl font-heading ${color}`}>{value}</Text>
      <Text className="text-subtle text-xs font-body">{label}</Text>
    </View>
  );
}
