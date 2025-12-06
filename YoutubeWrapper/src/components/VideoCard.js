import { Text, Image, Pressable, StyleSheet, View } from "react-native";

export default function VideoCard({ item, onPress }) {
  const thumb =
    item?.snippet?.thumbnails?.medium?.url ||
    item?.snippet?.thumbnails?.default?.url ||
    null;

  return (
    <Pressable style={styles.card} onPress={onPress}>
      {thumb ? (
        <Image source={{ uri: thumb }} style={styles.thumbnail} />
      ) : (
        <View style={[styles.thumbnail, styles.placeholder]}>
          <Text style={{ color: "#888" }}>No image</Text>
        </View>
      )}
      <Text style={styles.title} numberOfLines={2}>
        {item.snippet.title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  thumbnail: {
    width: "100%",
    height: 200,
    borderRadius: 6,
  },
  placeholder: {
    backgroundColor: "#222",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "#fff",
    marginTop: 6,
  },
});
