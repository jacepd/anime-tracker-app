import { useEffect, useState } from "react";
import {
  View, Text, ScrollView, TouchableOpacity,
  ActivityIndicator, RefreshControl
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { jikanApi, Anime } from "@/lib/jikan";
import { useAuthStore } from "@/stores/authStore";
import { AnimeCard } from "@/components/anime/AnimeCard";

export default function HomeScreen() {
  const { profile } = useAuthStore();
  const [trending, setTrending] = useState<Anime[]>([]);
  const [seasonal, setSeasonal] = useState<Anime[]>([]);
  const [upcoming, setUpcoming] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const [trendingRes, seasonalRes, upcomingRes] = await Promise.all([
        jikanApi.getTopAnime(1, "bypopularity"),
        jikanApi.getCurrentSeason(),
        jikanApi.getUpcomingSeason(),
      ]);
      setTrending(trendingRes.data.slice(0, 10));
      setSeasonal(seasonalRes.data.slice(0, 10));
      setUpcoming(upcomingRes.data.slice(0, 10));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  if (loading) {
    return (
      <View className="flex-1 bg-secondary items-center justify-center">
        <ActivityIndicator size="large" color="#E85D04" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-secondary">
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => { setRefreshing(true); loadData(); }}
            tintColor="#E85D04"
          />
        }
      >
        {/* Header */}
        <View className="px-4 pt-4 pb-2 flex-row items-center justify-between">
          <View>
            <Text className="text-subtle text-sm font-body">Welcome back,</Text>
            <Text className="text-text text-2xl font-heading">
              {profile?.display_name ?? "Otaku"}
            </Text>
          </View>
          <TouchableOpacity
            className="bg-muted rounded-full px-4 py-2"
            onPress={() => router.push("/tabs/search")}
          >
            <Text className="text-accent font-bold text-sm">+ Add Anime</Text>
          </TouchableOpacity>
        </View>

        {/* Trending */}
        <Section title="🔥 Trending Now">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4">
            {trending.map((anime) => (
              <AnimeCard key={anime.mal_id} anime={anime} size="medium" />
            ))}
          </ScrollView>
        </Section>

        {/* This Season */}
        <Section title="📺 This Season">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4">
            {seasonal.map((anime) => (
              <AnimeCard key={anime.mal_id} anime={anime} size="medium" />
            ))}
          </ScrollView>
        </Section>

        {/* Upcoming */}
        <Section title="🗓️ Coming Soon">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4">
            {upcoming.map((anime) => (
              <AnimeCard key={anime.mal_id} anime={anime} size="medium" />
            ))}
          </ScrollView>
        </Section>

        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View className="mt-6">
      <Text className="text-text text-lg font-heading px-4 mb-3">{title}</Text>
      {children}
    </View>
  );
}
