import { SplashScreen, Stack } from "expo-router";
import { Suspense, useEffect } from "react";
import { ActivityIndicator, Platform, StyleSheet, View } from "react-native";
import { SQLiteProvider } from "expo-sqlite";

import { AppProvider } from "../src/state/AppProvider";
import { runMigrations } from "../src/db/migrations";
import { palette } from "../src/theme/palette";

SplashScreen.preventAutoHideAsync().catch(() => {
  // Ignore duplicate calls during fast refresh.
});

function RootFallback() {
  return (
    <View style={styles.fallback}>
      <ActivityIndicator size="large" color={palette.gold} />
    </View>
  );
}

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {
      // Ignore if splash is already hidden.
    });
  }, []);

  const stack = (
    <AppProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="quiz/[collectionId]" />
        <Stack.Screen
          name="results"
          options={{
            presentation: "card",
          }}
        />
      </Stack>
    </AppProvider>
  );

  return (
    <Suspense fallback={<RootFallback />}>
      {Platform.OS === "web" ? (
        stack
      ) : (
        <SQLiteProvider databaseName="duo-birdy.db" onInit={runMigrations} useSuspense>
          {stack}
        </SQLiteProvider>
      )}
    </Suspense>
  );
}

const styles = StyleSheet.create({
  fallback: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    backgroundColor: palette.background,
    justifyContent: "center",
    zIndex: -1,
  },
});
