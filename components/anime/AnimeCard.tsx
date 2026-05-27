import { TouchableOpacity, Text, View, Image } from "react-native";
import { router } from "expo-router";
import { Anime } from "@/lib/jikan";

interface Props {
  anime: Anime;
  size?: "small" | "medium" | "large";
}

const SIZE_STYLES = {
  small: { container: "w-24 mr-3", image: { width: 96, height: 136 }, titleLines: 2 },
  medium: { container: "w-36 mr-3", image: { width: 144, height: 200 }, titleLines: 2 },
  large: { container: "w-44 mb-4", image: { width: 176, height: 248 }, titleLines: 2 },
};

export function AnimeCard({ anime, size = "medium" }: Props) {
  const s = SIZE_STYLES[size];

  return (
    <TouchableOpacity
      className={s.container}
      onPress={() => router.push(`/anime/${anime.mal_id}`)}
      activeOpacity={0.85}
    >
      <Image
        source={{ uri: anime.images.jpg.image_url }}
        style={{ ...s.image, borderRadius: 12 }}
        resizeMode="cover"
      />
      <Text
        className="text-text text-xs font-bold mt-2 leading-tight"
        numberOfLines={s.titleLines}
      >
        {anime.title_english ?? anime.title}
      </Text>
      {anime.score && (
        <View className="flex-row items-center mt-1">
          <Text className="text-accent text-xs">★ {anime.score}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}
