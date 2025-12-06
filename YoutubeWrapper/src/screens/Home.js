import React, { useState } from "react";
import { View, TextInput, FlatList, StyleSheet, Text } from "react-native";
import VideoCard from "../components/VideoCard";
import { youtubeApiKey } from '../constants';

// const API_KEY = "YOUR_API_KEY"; // <-- Replace this

export default function Home({ navigation }) {
  const [query, setQuery] = useState("");
  const [videos, setVideos] = useState([]);

  async function searchVideos() {
    if (!query.trim()) return;

    console.log("🔍 Searching for:", query);

    const url =
      "https://www.googleapis.com/youtube/v3/search?" +
      new URLSearchParams({
        part: "snippet",
        q: query,
        maxResults: 25,
        type: "video",
        key: youtubeApiKey,
      }).toString();

    try {
      const res = await fetch(url);
      const json = await res.json();

      console.log("📥 API Response:", json);

      if (!json.items) {
        console.log("⚠ No items returned from YouTube API");
        return;
      }

      setVideos(json.items);
    } catch (err) {
      console.log("Error fetching videos:", err);
    }
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search videos..."
        placeholderTextColor="#888"
        style={styles.input}
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={searchVideos}
      />

      <FlatList
        data={videos}
        keyExtractor={(item) => item.id.videoId}
        renderItem={({ item }) => (
          <VideoCard
            item={item}
            onPress={() =>
              navigation.navigate("Player", {
                videoId: item.id.videoId,
              })
            }
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No results yet. Try searching.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 10,
  },
  input: {
    backgroundColor: "#222",
    padding: 12,
    color: "#fff",
    borderRadius: 6,
    marginBottom: 10,
  },
  empty: {
    color: "#555",
    marginTop: 20,
    textAlign: "center",
  },
});
