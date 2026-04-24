import { Lesson, UserSpeciesProgress } from "../../types/domain";

export function getLessonAverageMastery(
  lesson: Lesson,
  progressMap: Record<string, UserSpeciesProgress>
) {
  const masteryValues = lesson.speciesIds.map((speciesId) => progressMap[speciesId]?.mastery ?? 0);
  const average = masteryValues.reduce((sum, value) => sum + value, 0) / Math.max(masteryValues.length, 1);
  return Math.round(average);
}

export function isLessonUnlocked(
  lesson: Lesson,
  index: number,
  progressMap: Record<string, UserSpeciesProgress>,
  lessons?: Lesson[]
) {
  if (index === 0) {
    return true;
  }

  if (!lessons) {
    return true;
  }

  const previousLesson = lessons[index - 1];
  return getLessonAverageMastery(previousLesson, progressMap) >= 70;
}

export function getNextLesson(
  lessons: Lesson[],
  progressMap: Record<string, UserSpeciesProgress>
) {
  return (
    lessons.find((lesson, index) => {
      if (index === 0) {
        return getLessonAverageMastery(lesson, progressMap) < 100;
      }
      return getLessonAverageMastery(lessons[index - 1], progressMap) < 70;
    }) ?? lessons[lessons.length - 1]
  );
}

export function getMasteredSpeciesCount(progressMap: Record<string, UserSpeciesProgress>) {
  return Object.values(progressMap).filter((item) => item.mastery >= 80).length;
}

export function getOverallAccuracy(progress: UserSpeciesProgress[]) {
  const attempts = progress.reduce((sum, item) => sum + item.attempts, 0);
  const correct = progress.reduce((sum, item) => sum + item.correct, 0);
  if (attempts === 0) {
    return 0;
  }
  return Math.round((correct / attempts) * 100);
}
