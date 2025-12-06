import React, { useCallback } from "react";
import { View, StyleSheet } from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useTVEventHandler } from "react-native-tvos";
import { videoId } from '../constants';

export default function Player() {
  // const route = useRoute();
  const navigation = useNavigation();
  // const { videoId } = route.params;

  function remoteHandler(evt) {
    if (evt.eventType === "back") {
      navigation.goBack();
    }
  }

  useTVEventHandler(remoteHandler);

  const onReady = useCallback(() => {
    console.log("Player ready.");
  }, []);

  return (
    <View style={styles.container}>
      <YoutubePlayer
        height={300}
        play={true}
        videoId={videoId}
        onReady={onReady}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
  },
});
