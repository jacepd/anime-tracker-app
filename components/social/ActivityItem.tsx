import { View, Text, Image, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { formatDistanceToNow } from "date-fns";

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

const ACTIVITY_LABELS: Record<string, string> = {
  started_watching: "started watching",
  completed_anime: "completed",
  added_anime: "added",
  dropped_anime: "dropped",
  rated_anime: "rated",
  wrote_review: "reviewed",
  plan_to_watch: "plans to watch",
};

export function ActivityItem({ activity }: { activity: Activity }) {
  const timeAgo = formatDistanceToNow(new Date(activity.created_at), { addSuffix: true });
  const action = ACTIVITY_LABELS[activity.activity_type] ?? activity.activity_type;

  return (
    <TouchableOpacity
      className="flex-row bg-surface rounded-xl mb-3 p-3 items-center"
      onPress={() => activity.mal_id && router.push(`/anime/${activity.mal_id}`)}
      activeOpacity={0.85}
    >
      {/* Avatar */}
      <TouchableOpacity
        className="w-10 h-10 rounded-full bg-muted items-center justify-center mr-3"
        onPress={() => router.push(`/profile/${activity.user_id}`)}
      >
        {activity.profiles.avatar_url ? (
          <Image
            source={{ uri: activity.profiles.avatar_url }}
            className="w-10 h-10 rounded-full"
          />
        ) : (
          <Text className="text-text font-heading text-sm">
            {activity.profiles.display_name?.[0]?.toUpperCase() ?? "?"}
          </Text>
        )}
      </TouchableOpacity>

      {/* Text */}
      <View className="flex-1 mr-3">
        <Text className="text-text text-sm leading-snug" numberOfLines={2}>
          <Text className="font-bold">{activity.profiles.display_name}</Text>
          {" "}{action}{" "}
          <Text className="text-accent font-bold">{activity.anime_title}</Text>
        </Text>
        <Text className="text-subtle text-xs font-body mt-1">{timeAgo}</Text>
      </View>

      {/* Anime Thumbnail */}
      {activity.anime_image && (
        <Image
          source={{ uri: activity.anime_image }}
          style={{ width: 40, height: 56, borderRadius: 6 }}
          resizeMode="cover"
        />
      )}
    </TouchableOpacity>
  );
}
