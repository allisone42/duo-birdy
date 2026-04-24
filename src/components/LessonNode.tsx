import { Pressable, StyleSheet, Text, View } from "react-native";

import { Lesson, UserSpeciesProgress } from "../types/domain";
import { getLessonAverageMastery, isLessonUnlocked } from "../features/progress/selectors";
import { useAppState } from "../state/AppProvider";
import { palette } from "../theme/palette";

type LessonNodeProps = {
  allLessons: Lesson[];
  lesson: Lesson;
  progressMap: Record<string, UserSpeciesProgress>;
  index: number;
  onPress: () => void;
};

export function LessonNode({ allLessons, lesson, progressMap, index, onPress }: LessonNodeProps) {
  const { getLessonTitle, getQuizTypeLabel, t } = useAppState();
  const unlocked = isLessonUnlocked(lesson, index, progressMap, allLessons);
  const averageMastery = getLessonAverageMastery(lesson, progressMap);

  return (
    <Pressable
      disabled={!unlocked}
      onPress={onPress}
      style={({ pressed }) => [
        styles.node,
        !unlocked && styles.nodeLocked,
        pressed && unlocked && styles.nodePressed,
      ]}
    >
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{index + 1}</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.title}>{getLessonTitle(lesson.id)}</Text>
        <Text style={styles.meta}>
          {lesson.quizTypes.map((type) => getQuizTypeLabel(type)).join(t("and"))} • {lesson.questionCount}{" "}
          {t("questions")}
        </Text>
        <Text style={styles.meta}>{t("averageMastery")} {averageMastery}%</Text>
      </View>
      <Text style={[styles.status, !unlocked && styles.statusLocked]}>
        {unlocked ? t("start") : t("locked")}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  node: {
    alignItems: "center",
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    gap: 14,
    minHeight: 96,
    padding: 16,
  },
  nodeLocked: {
    opacity: 0.6,
  },
  nodePressed: {
    opacity: 0.9,
  },
  badge: {
    alignItems: "center",
    backgroundColor: palette.gold,
    borderRadius: 999,
    height: 40,
    justifyContent: "center",
    width: 40,
  },
  badgeText: {
    color: palette.background,
    fontSize: 16,
    fontWeight: "800",
  },
  body: {
    flex: 1,
    gap: 4,
  },
  title: {
    color: palette.text,
    fontSize: 18,
    fontWeight: "800",
  },
  meta: {
    color: palette.mutedText,
    fontSize: 14,
  },
  status: {
    color: palette.gold,
    fontSize: 15,
    fontWeight: "700",
  },
  statusLocked: {
    color: palette.mutedText,
  },
});
