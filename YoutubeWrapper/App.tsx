import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Navigation from "./src/navigation";
import { NavigationContainer } from '@react-navigation/native';

// const youtube_api_key = "AIzaSyBVnZ7vB8W-lXNPQNHSqixAWsQt_DtXRQ8";
// bla

export default function App() {

  return (
    <SafeAreaProvider style={styles.container}>
      <NavigationContainer>
        <Navigation />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
  },
});
