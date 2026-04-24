import { UserCourseProgress, UserSpeciesProgress } from "../../types/domain";

const MASTERY_GAIN = 15;
const MASTERY_LOSS = 5;

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function applySpeciesOutcome(
  existing: UserSpeciesProgress | undefined,
  speciesId: string,
  correct: boolean,
  seenAt: string
): UserSpeciesProgress {
  const current = existing ?? {
    speciesId,
    attempts: 0,
    correct: 0,
    mastery: 0,
    lastSeenAt: null,
  };

  return {
    speciesId,
    attempts: current.attempts + 1,
    correct: current.correct + (correct ? 1 : 0),
    mastery: clamp(current.mastery + (correct ? MASTERY_GAIN : -MASTERY_LOSS), 0, 100),
    lastSeenAt: seenAt,
  };
}

export function applyCourseOutcome(
  existing: UserCourseProgress,
  xpGained: number,
  completedAt: string
): UserCourseProgress {
  const nextXp = existing.xp + xpGained;
  return {
    ...existing,
    xp: nextXp,
    streak: computeNextStreak(existing.updatedAt, completedAt, existing.streak),
    currentLevel: Math.max(1, Math.floor(nextXp / 120) + 1),
    updatedAt: completedAt,
  };
}

export function computeSessionXp(score: number, total: number) {
  const completionBonus = 20;
  const accuracyBonus = Math.round((score / Math.max(total, 1)) * 30);
  return total * 5 + completionBonus + accuracyBonus;
}

function computeNextStreak(previousDate: string | null, nextDate: string, streak: number) {
  if (!previousDate) {
    return 1;
  }

  const previousDay = previousDate.slice(0, 10);
  const nextDay = nextDate.slice(0, 10);

  if (previousDay === nextDay) {
    return streak;
  }

  const previous = new Date(previousDay);
  const current = new Date(nextDay);
  const diffDays = Math.round((current.getTime() - previous.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    return streak + 1;
  }

  return 1;
}
