import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { LanguageToggle } from "../../src/components/LanguageToggle";
import { Screen } from "../../src/components/Screen";
import { StatCard } from "../../src/components/StatCard";
import { useAppState } from "../../src/state/AppProvider";
import { getMasteredSpeciesCount, getNextLesson } from "../../src/features/progress/selectors";
import { palette } from "../../src/theme/palette";

export default function HomeScreen() {
  const { collection, courseProgress, getCollectionTitle, getLessonTitle, lessons, speciesProgressMap, t } =
    useAppState();
  const nextLesson = getNextLesson(lessons, speciesProgressMap);
  const masteredCount = getMasteredSpeciesCount(speciesProgressMap);

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <LanguageToggle />
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>{t("appName")}</Text>
          <Text style={styles.title}>{t("homeTitle")}</Text>
          <Text style={styles.subtitle}>{t("homeSubtitle")}</Text>
          <Pressable
            onPress={() => router.push("/(tabs)/learn")}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.primaryButtonPressed]}
          >
            <Text style={styles.primaryButtonText}>{t("continueLearning")}</Text>
          </Pressable>
        </View>

        <View style={styles.statsRow}>
          <StatCard label={t("xp")} value={String(courseProgress.xp)} accent={palette.gold} />
          <StatCard
            label={t("streak")}
            value={`${courseProgress.streak}${t("daySuffix")}`}
            accent={palette.mint}
          />
          <StatCard label={t("mastered")} value={`${masteredCount}`} accent={palette.sky} />
        </View>

        <View style={styles.panel}>
          <Text style={styles.panelTitle}>{t("currentPack")}</Text>
          <Text style={styles.panelBody}>{getCollectionTitle(collection.id)}</Text>
          <Text style={styles.panelMeta}>
            {t("lessonCountMeta", {
              lessons: lessons.length,
              species: Object.keys(speciesProgressMap).length,
            })}
          </Text>
        </View>

        <View style={styles.panel}>
          <Text style={styles.panelTitle}>{t("upNext")}</Text>
          <Text style={styles.panelBody}>
            {nextLesson ? getLessonTitle(nextLesson.id) : t("allLessonsComplete")}
          </Text>
          <Text style={styles.panelMeta}>
            {nextLesson
              ? t("nextLessonMeta", {
                  questions: nextLesson.questionCount,
                  types: nextLesson.quizTypes
                    .map((quizType) => (quizType === "image_mc" ? t("imageQuiz") : t("audioQuiz")))
                    .join(t("and")),
                })
              : t("reviewMasteredSpecies")}
          </Text>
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
    gap: 12,
    padding: 20,
  },
  eyebrow: {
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
    lineHeight: 22,
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: palette.gold,
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  primaryButtonPressed: {
    opacity: 0.85,
  },
  primaryButtonText: {
    color: palette.background,
    fontSize: 16,
    fontWeight: "800",
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  panel: {
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: 8,
    borderWidth: 1,
    gap: 8,
    padding: 18,
  },
  panelTitle: {
    color: palette.mutedText,
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  panelBody: {
    color: palette.text,
    fontSize: 20,
    fontWeight: "700",
  },
  panelMeta: {
    color: palette.mutedText,
    fontSize: 15,
    lineHeight: 21,
  },
});
