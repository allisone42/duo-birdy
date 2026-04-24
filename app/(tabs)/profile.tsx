import { ScrollView, StyleSheet, Text, View } from "react-native";

import { LanguageToggle } from "../../src/components/LanguageToggle";
import { Screen } from "../../src/components/Screen";
import { StatCard } from "../../src/components/StatCard";
import { useAppState } from "../../src/state/AppProvider";
import { getMasteredSpeciesCount, getOverallAccuracy } from "../../src/features/progress/selectors";
import { palette } from "../../src/theme/palette";

export default function ProfileScreen() {
  const { courseProgress, language, sessionHistory, speciesProgress, t } = useAppState();
  const masteredCount = getMasteredSpeciesCount(
    Object.fromEntries(speciesProgress.map((item) => [item.speciesId, item]))
  );
  const overallAccuracy = getOverallAccuracy(speciesProgress);

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <LanguageToggle />
        <View style={styles.statsRow}>
          <StatCard label={t("accuracy")} value={`${overallAccuracy}%`} accent={palette.sky} />
          <StatCard label={t("mastered")} value={`${masteredCount}`} accent={palette.gold} />
          <StatCard label={t("sessions")} value={`${sessionHistory.length}`} accent={palette.mint} />
        </View>

        <View style={styles.panel}>
          <Text style={styles.panelTitle}>{t("profile")}</Text>
          <Text style={styles.panelBody}>{t("streakDays", { count: courseProgress.streak })}</Text>
          <Text style={styles.panelMeta}>
            {t("levelXp", { level: courseProgress.currentLevel, xp: courseProgress.xp })}
          </Text>
        </View>

        <View style={styles.panel}>
          <Text style={styles.panelTitle}>{t("recentSessions")}</Text>
          <View style={styles.historyList}>
            {sessionHistory.slice(0, 8).map((session) => (
              <View key={session.id} style={styles.historyRow}>
                <Text style={styles.historyDate}>
                  {new Date(session.createdAt).toLocaleDateString(language === "de" ? "de-DE" : "en-US")}
                </Text>
                <Text style={styles.historyScore}>
                  {session.score}/{session.total}
                </Text>
              </View>
            ))}
            {sessionHistory.length === 0 ? (
              <Text style={styles.emptyText}>{t("noSessionsYet")}</Text>
            ) : null}
          </View>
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
  statsRow: {
    flexDirection: "row",
    gap: 12,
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
  panelBody: {
    color: palette.text,
    fontSize: 22,
    fontWeight: "700",
  },
  panelMeta: {
    color: palette.mutedText,
    fontSize: 15,
  },
  historyList: {
    gap: 10,
  },
  historyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  historyDate: {
    color: palette.text,
    fontSize: 15,
  },
  historyScore: {
    color: palette.gold,
    fontSize: 15,
    fontWeight: "700",
  },
  emptyText: {
    color: palette.mutedText,
    fontSize: 15,
    lineHeight: 21,
  },
});
