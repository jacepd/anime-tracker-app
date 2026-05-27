import { TouchableOpacity, Text, View, Image } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { AnimeListEntry } from "@/stores/animeListStore";

interface Props {
  entry: AnimeListEntry;
}

const SCORE_COLOR = (score?: number) => {
  if (!score) return "text-subtle";
  if (score >= 8) return "text-green-400";
  if (score >= 6) return "text-accent";
  return "text-red-400";
};

export function AnimeListCard({ entry }: Props) {
  return (
    <TouchableOpacity
      className="flex-row bg-surface rounded-xl mb-3 overflow-hidden"
      onPress={() => router.push(`/anime/${entry.mal_id}`)}
      activeOpacity={0.85}
    >
      <Image
        source={{ uri: entry.image_url }}
        style={{ width: 64, height: 90 }}
        resizeMode="cover"
      />
      <View className="flex-1 px-3 py-3 justify-between">
        <Text className="text-text font-bold text-sm leading-tight" numberOfLines={2}>
          {entry.title}
        </Text>

        <View className="flex-row items-center justify-between mt-2">
          {/* Episodes progress */}
          {entry.total_episodes && (
            <Text className="text-subtle text-xs font-body">
              {entry.episodes_watched ?? 0} / {entry.total_episodes} eps
            </Text>
          )}

          {/* Score */}
          {entry.score ? (
            <View className="flex-row items-center">
              <Ionicons name="star" size={12} color="#F48C06" />
              <Text className={`text-xs font-bold ml-1 ${SCORE_COLOR(entry.score)}`}>
                {entry.score}/10
              </Text>
            </View>
          ) : null}
        </View>

        {/* Progress bar */}
        {entry.total_episodes && entry.episodes_watched && (
          <View className="mt-2 bg-muted rounded-full h-1">
            <View
              className="bg-primary rounded-full h-1"
              style={{
                width: `${Math.min(
                  (entry.episodes_watched / entry.total_episodes) * 100,
                  100
                )}%`,
              }}
            />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}
