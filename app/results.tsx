import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { LanguageToggle } from "../src/components/LanguageToggle";
import { Screen } from "../src/components/Screen";
import { useAppState } from "../src/state/AppProvider";
import { palette } from "../src/theme/palette";

export default function ResultsScreen() {
  const { getSpeciesName, lastSessionResult, t } = useAppState();

  if (!lastSessionResult) {
    return (
      <Screen>
        <View style={styles.centered}>
          <Text style={styles.title}>{t("noResultsYet")}</Text>
          <Pressable onPress={() => router.replace("/(tabs)/learn")} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>{t("backToLearn")}</Text>
          </Pressable>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <LanguageToggle />
        <View style={styles.hero}>
          <Text style={styles.overline}>{t("sessionComplete")}</Text>
          <Text style={styles.title}>
            {t("correctCount", {
              score: lastSessionResult.score,
              total: lastSessionResult.total,
            })}
          </Text>
          <Text style={styles.subtitle}>{t("earnedXp", { xp: lastSessionResult.xpGained })}</Text>
        </View>

        <View style={styles.panel}>
          <Text style={styles.panelTitle}>{t("needsReview")}</Text>
          <View style={styles.reviewList}>
            {lastSessionResult.reviewSpeciesIds.length === 0 ? (
              <Text style={styles.reviewItem}>{t("nothingMissed")}</Text>
            ) : (
              lastSessionResult.reviewSpeciesIds.map((speciesId) => (
                <Text key={speciesId} style={styles.reviewItem}>
                  {getSpeciesName(speciesId)}
                </Text>
              ))
            )}
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable onPress={() => router.replace("/(tabs)/learn")} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>{t("startAnotherLesson")}</Text>
          </Pressable>
          <Pressable onPress={() => router.replace("/(tabs)/profile")} style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>{t("viewProfile")}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 18,
    paddingBottom: 32,
  },
  hero: {
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: 8,
    borderWidth: 1,
    gap: 10,
    padding: 20,
  },
  overline: {
    color: palette.gold,
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  title: {
    color: palette.text,
    fontSize: 28,
    fontWeight: "800",
  },
  subtitle: {
    color: palette.mutedText,
    fontSize: 16,
  },
  panel: {
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: 8,
    borderWidth: 1,
    gap: 12,
    padding: 18,
  },
  panelTitle: {
    color: palette.mutedText,
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  reviewList: {
    gap: 10,
  },
  reviewItem: {
    color: palette.text,
    fontSize: 16,
  },
  actions: {
    gap: 12,
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: palette.gold,
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  primaryButtonText: {
    color: palette.background,
    fontSize: 16,
    fontWeight: "800",
  },
  secondaryButton: {
    alignItems: "center",
    backgroundColor: palette.panel,
    borderColor: palette.border,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  secondaryButtonText: {
    color: palette.text,
    fontSize: 16,
    fontWeight: "700",
  },
  centered: {
    alignItems: "center",
    flex: 1,
    gap: 16,
    justifyContent: "center",
  },
});
