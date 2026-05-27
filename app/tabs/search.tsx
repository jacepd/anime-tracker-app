import { useState, useCallback } from "react";
import {
  View, Text, TextInput, FlatList,
  TouchableOpacity, ActivityIndicator
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { jikanApi, Anime } from "@/lib/jikan";
import { AnimeCard } from "@/components/anime/AnimeCard";

const GENRES = [
  { id: 1, name: "Action" }, { id: 2, name: "Adventure" },
  { id: 4, name: "Comedy" }, { id: 8, name: "Drama" },
  { id: 10, name: "Fantasy" }, { id: 14, name: "Horror" },
  { id: 22, name: "Romance" }, { id: 24, name: "Sci-Fi" },
  { id: 36, name: "Slice of Life" }, { id: 37, name: "Supernatural" },
];

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const search = useCallback(async (q: string) => {
    if (!q.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await jikanApi.searchAnime(q);
      setResults(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  const searchByGenre = async (genreId: number) => {
    setLoading(true);
    setSearched(true);
    try {
      const res = await jikanApi.getAnimeByGenre(genreId);
      setResults(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-secondary">
      {/* Search Bar */}
      <View className="px-4 pt-4 pb-3">
        <Text className="text-text text-2xl font-heading mb-3">Search Anime</Text>
        <View className="flex-row items-center bg-surface rounded-xl px-4 py-3">
          <Ionicons name="search" size={18} color="#9CA3AF" />
          <TextInput
            className="flex-1 ml-3 text-text font-body text-base"
            placeholder="Search 20,000+ anime titles..."
            placeholderTextColor="#9CA3AF"
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={() => search(query)}
            returnKeyType="search"
            autoCapitalize="none"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => { setQuery(""); setResults([]); setSearched(false); }}>
              <Ionicons name="close-circle" size={18} color="#9CA3AF" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Genre Pills */}
      {!searched && (
        <View>
          <Text className="text-subtle text-sm font-body px-4 mb-2">Browse by Genre</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={GENRES}
            keyExtractor={(g) => g.id.toString()}
            contentContainerStyle={{ paddingHorizontal: 16 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                className="bg-muted rounded-full px-4 py-2 mr-2"
                onPress={() => searchByGenre(item.id)}
              >
                <Text className="text-text font-bold text-sm">{item.name}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      {/* Results */}
      {loading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#E85D04" />
          <Text className="text-subtle mt-3 font-body">Searching anime...</Text>
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(a) => a.mal_id.toString()}
          numColumns={2}
          contentContainerStyle={{ padding: 12 }}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          renderItem={({ item }) => (
            <AnimeCard anime={item} size="large" />
          )}
          ListEmptyComponent={
            searched ? (
              <View className="items-center mt-16">
                <Text className="text-subtle font-body text-base">No results found.</Text>
              </View>
            ) : null
          }
        />
      )}
    </SafeAreaView>
  );
}
