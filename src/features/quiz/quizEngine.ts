import { Lesson, Question, QuizSession, ResolvedMedia, Species } from "../../types/domain";

type BuildQuizSessionParams = {
  lesson: Lesson;
  species: Species[];
  media: ResolvedMedia[];
};

function randomItem<T>(items: T[]) {
  return items[Math.floor(Math.random() * items.length)];
}

function shuffle<T>(items: T[]) {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [next[index], next[swapIndex]] = [next[swapIndex], next[index]];
  }
  return next;
}

export function buildQuizSession({ lesson, species, media }: BuildQuizSessionParams): QuizSession {
  const speciesById = new Map(species.map((item) => [item.id, item]));
  const mediaBySpecies = new Map<string, ResolvedMedia[]>();

  for (const item of media) {
    const existing = mediaBySpecies.get(item.speciesId) ?? [];
    existing.push(item);
    mediaBySpecies.set(item.speciesId, existing);
  }

  const speciesRotation = shuffle(lesson.speciesIds);

  const questions: Question[] = Array.from({ length: lesson.questionCount }, (_, index) => {
    const speciesId = speciesRotation[index % speciesRotation.length];
    const promptSpecies = speciesById.get(speciesId);
    if (!promptSpecies) {
      throw new Error(`Missing species ${speciesId}`);
    }

    const type = lesson.quizTypes[index % lesson.quizTypes.length];
    const requiredKind = type === "image_mc" ? "image" : "audio";
    const speciesMedia = (mediaBySpecies.get(speciesId) ?? []).filter((item) => item.kind === requiredKind);

    if (speciesMedia.length === 0) {
      throw new Error(`Missing ${requiredKind} media for ${speciesId}`);
    }

    const correctMedia = randomItem(speciesMedia);
    const confusers = shuffle(
      promptSpecies.confusers.filter((candidateId) => lesson.speciesIds.includes(candidateId))
    ).slice(0, 3);
    const fallbackConfusers = shuffle(
      lesson.speciesIds.filter((candidateId) => candidateId !== speciesId && !confusers.includes(candidateId))
    ).slice(0, Math.max(0, 3 - confusers.length));
    const options = shuffle([speciesId, ...confusers, ...fallbackConfusers]).slice(0, 4);

    return {
      id: `${lesson.id}-${index + 1}`,
      type,
      speciesId,
      options,
      correctAnswer: speciesId,
      media: correctMedia,
    };
  });

  return {
    id: `${lesson.id}-${Date.now()}`,
    collectionId: lesson.collectionId,
    lessonId: lesson.id,
    questions,
  };
}
