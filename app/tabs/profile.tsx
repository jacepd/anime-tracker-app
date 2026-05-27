import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "@/stores/authStore";
import { useAnimeListStore } from "@/stores/animeListStore";
import { router } from "expo-router";

export default function ProfileScreen() {
  const { user, profile, signOut } = useAuthStore();
  const { entries, fetchEntries } = useAnimeListStore();

  useEffect(() => {
    if (user) fetchEntries(user.id);
  }, [user]);

  const stats = {
    total: entries.length,
    watching: entries.filter((e) => e.status === "watching").length,
    completed: entries.filter((e) => e.status === "completed").length,
    planned: entries.filter((e) => e.status === "plan_to_watch").length,
    avgScore:
      entries.filter((e) => e.score).length > 0
        ? (
            entries.reduce((acc, e) => acc + (e.score ?? 0), 0) /
            entries.filter((e) => e.score).length
          ).toFixed(1)
        : "—",
  };

  return (
    <SafeAreaView className="flex-1 bg-secondary">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-4 pt-4 pb-2 flex-row items-center justify-between">
          <Text className="text-text text-2xl font-heading">Profile</Text>
          <TouchableOpacity onPress={() => router.push("/profile/settings")}>
            <Ionicons name="settings-outline" size={22} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        {/* Avatar & Name */}
        <View className="items-center mt-4 px-4">
          <View className="w-24 h-24 rounded-full bg-muted items-center justify-center mb-3">
            {profile?.avatar_url ? (
              <Image
                source={{ uri: profile.avatar_url }}
                className="w-24 h-24 rounded-full"
              />
            ) : (
              <Ionicons name="person" size={40} color="#E85D04" />
            )}
          </View>
          <Text className="text-text text-xl font-heading">{profile?.display_name}</Text>
          <Text className="text-subtle text-sm font-body">@{profile?.username}</Text>
          {profile?.bio && (
            <Text className="text-subtle text-sm font-body mt-2 text-center px-8">
              {profile.bio}
            </Text>
          )}
        </View>

        {/* Stats Grid */}
        <View className="mx-4 mt-6 bg-surface rounded-2xl p-4">
          <Text className="text-text font-heading text-base mb-3">My Stats</Text>
          <View className="flex-row flex-wrap">
            <StatCell label="Total Anime" value={stats.total.toString()} />
            <StatCell label="Watching" value={stats.watching.toString()} />
            <StatCell label="Completed" value={stats.completed.toString()} />
            <StatCell label="Avg Score" value={stats.avgScore.toString()} />
          </View>
        </View>

        {/* Actions */}
        <View className="mx-4 mt-4 gap-3">
          <ActionButton
            icon="list"
            label="Manage My List"
            onPress={() => router.push("/tabs/mylist")}
          />
          <ActionButton
            icon="people"
            label="Find Friends"
            onPress={() => router.push("/social/search")}
          />
          <ActionButton
            icon="chatbubbles"
            label="Messages"
            onPress={() => router.push("/social/messages")}
          />
          <ActionButton
            icon="log-out"
            label="Sign Out"
            onPress={signOut}
            danger
          />
        </View>

        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCell({ label, value }: { label: string; value: string }) {
  return (
    <View className="w-1/2 items-center py-3">
      <Text className="text-accent text-2xl font-heading">{value}</Text>
      <Text className="text-subtle text-xs font-body">{label}</Text>
    </View>
  );
}

function ActionButton({
  icon, label, onPress, danger = false,
}: {
  icon: string; label: string; onPress: () => void; danger?: boolean;
}) {
  return (
    <TouchableOpacity
      className="flex-row items-center bg-surface rounded-xl px-4 py-4"
      onPress={onPress}
    >
      <Ionicons
        name={icon as any}
        size={20}
        color={danger ? "#EF4444" : "#E85D04"}
      />
      <Text
        className={`ml-3 font-bold text-sm ${danger ? "text-red-400" : "text-text"}`}
      >
        {label}
      </Text>
      {!danger && (
        <Ionicons
          name="chevron-forward"
          size={16}
          color="#9CA3AF"
          style={{ marginLeft: "auto" }}
        />
      )}
    </TouchableOpacity>
  );
}
