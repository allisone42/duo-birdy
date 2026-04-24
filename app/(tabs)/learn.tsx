import { router } from "expo-router";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";

import { LanguageToggle } from "../../src/components/LanguageToggle";
import { LessonNode } from "../../src/components/LessonNode";
import { Screen } from "../../src/components/Screen";
import { useAppState } from "../../src/state/AppProvider";
import { palette } from "../../src/theme/palette";

export default function LearnScreen() {
  const { collection, lessons, speciesProgressMap, startLesson, t } = useAppState();

  const handleStartLesson = async (lessonId: string) => {
    try {
      await startLesson(lessonId);
      router.push(`/quiz/${collection.id}`);
    } catch (error) {
      Alert.alert(t("couldNotStartLesson"), t("pleaseTryAgain"));
      console.error(error);
    }
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <LanguageToggle />
        <View style={styles.header}>
          <Text style={styles.title}>{t("lessonPath")}</Text>
          <Text style={styles.subtitle}>{t("lessonPathSubtitle")}</Text>
        </View>

        <View style={styles.path}>
          {lessons.map((lesson, index) => (
            <LessonNode
              key={lesson.id}
              allLessons={lessons}
              lesson={lesson}
              progressMap={speciesProgressMap}
              index={index}
              onPress={() => handleStartLesson(lesson.id)}
            />
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 20,
    paddingBottom: 40,
  },
  header: {
    gap: 8,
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
  path: {
    gap: 14,
  },
});
