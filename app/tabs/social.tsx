import { useEffect, useState } from "react";
import { View, Text, FlatList, RefreshControl, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/authStore";
import { ActivityItem } from "@/components/social/ActivityItem";

interface Activity {
  id: string;
  user_id: string;
  activity_type: string;
  mal_id?: number;
  anime_title?: string;
  anime_image?: string;
  metadata: Record<string, unknown>;
  created_at: string;
  profiles: {
    username: string;
    display_name: string;
    avatar_url?: string;
  };
}

export default function SocialScreen() {
  const { user } = useAuthStore();
  const [feed, setFeed] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchFeed = async () => {
    if (!user) return;

    // Get who we follow
    const { data: follows } = await supabase
      .from("follows")
      .select("following_id")
      .eq("follower_id", user.id);

    const followingIds = follows?.map((f) => f.following_id) ?? [];

    if (followingIds.length === 0) {
      setLoading(false);
      setRefreshing(false);
      return;
    }

    const { data } = await supabase
      .from("activity_feed")
      .select("*, profiles(username, display_name, avatar_url)")
      .in("user_id", followingIds)
      .order("created_at", { ascending: false })
      .limit(50);

    if (data) setFeed(data as Activity[]);
    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => { fetchFeed(); }, [user]);

  if (loading) {
    return (
      <View className="flex-1 bg-secondary items-center justify-center">
        <ActivityIndicator size="large" color="#E85D04" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-secondary">
      <View className="px-4 pt-4 pb-2">
        <Text className="text-text text-2xl font-heading">Friend Activity</Text>
      </View>

      <FlatList
        data={feed}
        keyExtractor={(a) => a.id}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => { setRefreshing(true); fetchFeed(); }}
            tintColor="#E85D04"
          />
        }
        renderItem={({ item }) => <ActivityItem activity={item} />}
        ListEmptyComponent={
          <View className="items-center mt-20">
            <Text className="text-4xl mb-3">👥</Text>
            <Text className="text-subtle font-body text-base text-center px-8">
              Follow friends to see what they're watching!
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
