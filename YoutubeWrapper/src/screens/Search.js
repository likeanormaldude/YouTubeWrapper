// src/screens/Search.js
import React, { useState } from "react";
import {
  View,
  TextInput,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import VideoCard from "../components/VideoCard";

// Good public Invidious instance
const BASE_URL = "https://invidious.snopyta.org";
const SEARCH_ENDPOINT = `${BASE_URL}/api/v1/search?q=`;

export default function Search({ navigation }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleSearch() {
    if (!query.trim()) return;

    try {
      setLoading(true);
      const res = await fetch(SEARCH_ENDPOINT + encodeURIComponent(query));
      const json = await res.json();

      // filter only videos
      const videos = json.filter((item) => item.type === "video");

      setResults(videos);
    } catch (err) {
      console.log("Search error:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <TextInput
        placeholder="Search videos..."
        placeholderTextColor="#777"
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={handleSearch}
        style={styles.input}
      />

      {loading && <ActivityIndicator size="large" color="#e91e63" />}

      <FlatList
        data={results}
        keyExtractor={(item) => item.videoId}
        renderItem={({ item }) => (
          <VideoCard
            item={item}
            onPress={() =>
              navigation.navigate("Player", { videoId: item.videoId })
            }
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 12,
  },
  input: {
    backgroundColor: "#111",
    padding: 14,
    borderRadius: 8,
    fontSize: 18,
    color: "#fff",
    marginBottom: 12,
  },
});
