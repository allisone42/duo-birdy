import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { Platform } from "react-native";
import { useSQLiteContext } from "expo-sqlite";

import { getCollection, getLessons, getMedia, getSpecies } from "../content";
import {
  addSessionHistory,
  getCollectionProgress,
  getSessionHistory,
  getSpeciesProgress,
  upsertCollectionProgress,
  upsertSpeciesProgress,
} from "../db/progressRepository";
import * as webProgressRepository from "../db/webProgressRepository";
import { applyCourseOutcome, applySpeciesOutcome, computeSessionXp } from "../features/progress/rules";
import { isLessonUnlocked } from "../features/progress/selectors";
import { buildQuizSession } from "../features/quiz/quizEngine";
import {
  Language,
  translate,
  translateCollection,
  translateLesson,
  translateSpecies,
} from "../i18n/translations";
import {
  Collection,
  Lesson,
  QuizSession,
  SessionHistoryEntry,
  SessionResult,
  Species,
  UserCourseProgress,
  UserSpeciesProgress,
} from "../types/domain";
import { getSavedLanguage, saveLanguage } from "./languagePreference";

type AnswerLog = {
  questionId: string;
  speciesId: string;
  correct: boolean;
};

type AppStateValue = {
  language: Language;
  collection: Collection;
  lessons: Lesson[];
  species: Species[];
  speciesProgress: UserSpeciesProgress[];
  speciesProgressMap: Record<string, UserSpeciesProgress>;
  courseProgress: UserCourseProgress;
  sessionHistory: SessionHistoryEntry[];
  activeSession: QuizSession | null;
  lastSessionResult: SessionResult | null;
  setLanguage: (language: Language) => void;
  startLesson: (lessonId: string) => Promise<void>;
  completeSession: (session: QuizSession, answerLog: AnswerLog[]) => Promise<void>;
  getSpeciesName: (speciesId: string) => string;
  getCollectionTitle: (collectionId?: string) => string;
  getLessonTitle: (lessonId: string) => string;
  getQuizTypeLabel: (type: "image_mc" | "audio_mc") => string;
  t: (key: Parameters<typeof translate>[1], values?: Record<string, string | number>) => string;
};

const collection = getCollection();
const lessons = getLessons();
const species = getSpecies();
const media = getMedia();
const isWeb = Platform.OS === "web";

const AppStateContext = createContext<AppStateValue | null>(null);

type AppProviderContentProps = {
  children: ReactNode;
  loadProgress: () => Promise<{
    language: Language;
    progressRows: UserSpeciesProgress[];
    courseRow: UserCourseProgress;
    sessions: SessionHistoryEntry[];
  }>;
  persistProgress: (
    nextProgress: UserSpeciesProgress[],
    nextCourseProgress: UserCourseProgress,
    historyEntry: SessionHistoryEntry
  ) => Promise<void>;
  persistLanguage: (language: Language) => Promise<void>;
};

function AppProviderContent({
  children,
  loadProgress,
  persistProgress,
  persistLanguage,
}: AppProviderContentProps) {
  const [language, setLanguage] = useState<Language>("de");
  const [speciesProgress, setSpeciesProgress] = useState<UserSpeciesProgress[]>([]);
  const [courseProgress, setCourseProgress] = useState<UserCourseProgress>({
    collectionId: collection.id,
    currentLevel: 1,
    streak: 0,
    updatedAt: null,
    xp: 0,
  });
  const [sessionHistory, setSessionHistory] = useState<SessionHistoryEntry[]>([]);
  const [activeSession, setActiveSession] = useState<QuizSession | null>(null);
  const [lastSessionResult, setLastSessionResult] = useState<SessionResult | null>(null);

  useEffect(() => {
    loadProgress()
      .then(({ language: savedLanguage, progressRows, courseRow, sessions }) => {
        setLanguage(savedLanguage);
        setSpeciesProgress(progressRows);
        setCourseProgress(courseRow);
        setSessionHistory(sessions);
      })
      .catch((error) => {
        console.error("Failed to load app state", error);
      });
  }, [loadProgress]);

  const handleSetLanguage = (nextLanguage: Language) => {
    setLanguage(nextLanguage);
    persistLanguage(nextLanguage).catch((error) => {
      console.error("Failed to persist language preference", error);
    });
  };

  const speciesProgressMap = useMemo(
    () => Object.fromEntries(speciesProgress.map((item) => [item.speciesId, item])),
    [speciesProgress]
  );

  const startLesson = async (lessonId: string) => {
    const lesson = lessons.find((item) => item.id === lessonId);
    if (!lesson) {
      throw new Error(`Unknown lesson ${lessonId}`);
    }

    const lessonIndex = lessons.findIndex((item) => item.id === lessonId);
    if (!isLessonUnlocked(lesson, lessonIndex, speciesProgressMap, lessons)) {
      throw new Error(`Lesson ${lessonId} is locked`);
    }

    setActiveSession(
      buildQuizSession({
        lesson,
        media,
        species,
      })
    );
  };

  const completeSession = async (session: QuizSession, answerLog: AnswerLog[]) => {
    const completedAt = new Date().toISOString();
    const nextProgressMap = { ...speciesProgressMap };

    for (const answer of answerLog) {
      nextProgressMap[answer.speciesId] = applySpeciesOutcome(
        nextProgressMap[answer.speciesId],
        answer.speciesId,
        answer.correct,
        completedAt
      );
    }

    const nextProgress = Object.values(nextProgressMap).sort((left, right) =>
      left.speciesId.localeCompare(right.speciesId)
    );
    const score = answerLog.filter((item) => item.correct).length;
    const total = answerLog.length;
    const xpGained = computeSessionXp(score, total);
    const nextCourseProgress = applyCourseOutcome(courseProgress, xpGained, completedAt);
    const historyEntry: SessionHistoryEntry = {
      id: session.id,
      collectionId: session.collectionId,
      createdAt: completedAt,
      score,
      total,
    };

    await persistProgress(nextProgress, nextCourseProgress, historyEntry);

    setSpeciesProgress(nextProgress);
    setCourseProgress(nextCourseProgress);
    setSessionHistory((current) => [historyEntry, ...current]);
    setLastSessionResult({
      score,
      total,
      xpGained,
      reviewSpeciesIds: Array.from(
        new Set(answerLog.filter((item) => !item.correct).map((item) => item.speciesId))
      ),
    });
    setActiveSession(null);
  };

  const value = useMemo<AppStateValue>(
    () => ({
      activeSession,
      collection,
      completeSession,
      courseProgress,
      getCollectionTitle: (collectionId = collection.id) => translateCollection(language, collectionId),
      getLessonTitle: (lessonId: string) => translateLesson(language, lessonId),
      getQuizTypeLabel: (type: "image_mc" | "audio_mc") =>
        type === "image_mc" ? translate(language, "imageQuiz") : translate(language, "audioQuiz"),
      getSpeciesName: (speciesId: string) => translateSpecies(language, speciesId),
      language,
      lastSessionResult,
      lessons,
      setLanguage: handleSetLanguage,
      sessionHistory,
      species,
      speciesProgress,
      speciesProgressMap,
      startLesson,
      t: (key, values) => translate(language, key, values),
    }),
    [
      activeSession,
      courseProgress,
      language,
      lastSessionResult,
      sessionHistory,
      speciesProgress,
      speciesProgressMap,
    ]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

function NativeAppProvider({ children }: { children: ReactNode }) {
  const db = useSQLiteContext();
  const loadProgress = useMemo(
    () => async () => {
      const [language, progressRows, courseRow, sessions] = await Promise.all([
        getSavedLanguage(),
        getSpeciesProgress(db),
        getCollectionProgress(db, collection.id),
        getSessionHistory(db, collection.id),
      ]);

      return { language, progressRows, courseRow, sessions };
    },
    [db]
  );
  const persistProgress = useMemo(
    () => async (
      nextProgress: UserSpeciesProgress[],
      nextCourseProgress: UserCourseProgress,
      historyEntry: SessionHistoryEntry
    ) => {
      await Promise.all([
        ...nextProgress.map((item) => upsertSpeciesProgress(db, item)),
        upsertCollectionProgress(db, nextCourseProgress),
        addSessionHistory(db, historyEntry),
      ]);
    },
    [db]
  );
  const persistLanguage = useMemo(() => async (language: Language) => saveLanguage(language), []);

  return (
    <AppProviderContent
      loadProgress={loadProgress}
      persistProgress={persistProgress}
      persistLanguage={persistLanguage}
    >
      {children}
    </AppProviderContent>
  );
}

function WebAppProvider({ children }: { children: ReactNode }) {
  const loadProgress = useMemo(
    () => async () => {
      const [language, progressRows, courseRow, sessions] = await Promise.all([
        getSavedLanguage(),
        webProgressRepository.getSpeciesProgress(),
        webProgressRepository.getCollectionProgress(collection.id),
        webProgressRepository.getSessionHistory(collection.id),
      ]);

      return { language, progressRows, courseRow, sessions };
    },
    []
  );
  const persistProgress = useMemo(
    () => async (
      nextProgress: UserSpeciesProgress[],
      nextCourseProgress: UserCourseProgress,
      historyEntry: SessionHistoryEntry
    ) => {
      await Promise.all([
        ...nextProgress.map((item) => webProgressRepository.upsertSpeciesProgress(item)),
        webProgressRepository.upsertCollectionProgress(nextCourseProgress),
        webProgressRepository.addSessionHistory(historyEntry),
      ]);
    },
    []
  );
  const persistLanguage = useMemo(() => async (language: Language) => saveLanguage(language), []);

  return (
    <AppProviderContent
      loadProgress={loadProgress}
      persistProgress={persistProgress}
      persistLanguage={persistLanguage}
    >
      {children}
    </AppProviderContent>
  );
}

export function AppProvider({ children }: { children: ReactNode }) {
  if (isWeb) {
    return <WebAppProvider>{children}</WebAppProvider>;
  }

  return <NativeAppProvider>{children}</NativeAppProvider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppState must be used within AppProvider");
  }
  return context;
}
