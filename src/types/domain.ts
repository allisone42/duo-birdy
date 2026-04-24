export type Collection = {
  id: string;
  title: string;
  type: "bird" | "plant" | "animal";
};

export type Species = {
  id: string;
  collectionId: string;
  commonName: string;
  latinName?: string;
  difficulty: number;
  hints?: string[];
  confusers: string[];
};

export type MediaKind = "image" | "audio";

export type Media = {
  id: string;
  speciesId: string;
  kind: MediaKind;
  assetPath: string;
};

export type ResolvedMedia = Media & {
  assetModule: number;
};

export type Lesson = {
  id: string;
  collectionId: string;
  title: string;
  speciesIds: string[];
  quizTypes: Array<"image_mc" | "audio_mc">;
  questionCount: number;
};

export type Question = {
  id: string;
  type: "image_mc" | "audio_mc";
  speciesId: string;
  options: string[];
  correctAnswer: string;
  media: ResolvedMedia;
};

export type QuizSession = {
  id: string;
  collectionId: string;
  lessonId: string;
  questions: Question[];
};

export type UserSpeciesProgress = {
  speciesId: string;
  attempts: number;
  correct: number;
  mastery: number;
  lastSeenAt: string | null;
};

export type UserCourseProgress = {
  collectionId: string;
  xp: number;
  streak: number;
  currentLevel: number;
  updatedAt: string | null;
};

export type SessionHistoryEntry = {
  id: string;
  collectionId: string;
  score: number;
  total: number;
  createdAt: string;
};

export type SessionResult = {
  score: number;
  total: number;
  xpGained: number;
  reviewSpeciesIds: string[];
};
