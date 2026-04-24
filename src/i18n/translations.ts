export type Language = "de" | "en";

const ui = {
  de: {
    tabHome: "Start",
    tabLearn: "Lernen",
    tabProfile: "Profil",
    appName: "Bird Quiz",
    homeTitle: "Vogelarten per Bild und Klang erkennen.",
    homeSubtitle:
      "Kurze Offline-Lektionen, lokaler Fortschritt und eine Lern-Engine, die spaeter auch fuer andere Arten funktioniert.",
    continueLearning: "Weiterlernen",
    xp: "XP",
    streak: "Serie",
    mastered: "Gelernt",
    accuracy: "Trefferquote",
    sessions: "Sitzungen",
    currentPack: "Aktuelles Paket",
    upNext: "Als Naechstes",
    allLessonsComplete: "Alle Lektionen abgeschlossen",
    reviewMasteredSpecies: "Wiederhole gelernte Arten, um deine Serie zu halten.",
    lessonPath: "Lektionspfad",
    lessonPathSubtitle:
      "Spiele kurze Runden und schalte die naechste Lektion frei, indem du deine Artenkenntnis Schritt fuer Schritt verbesserst.",
    couldNotStartLesson: "Lektion konnte nicht gestartet werden",
    pleaseTryAgain: "Bitte versuche es erneut.",
    start: "Starten",
    locked: "Gesperrt",
    averageMastery: "Durchschnittliche Meisterschaft",
    questions: "Fragen",
    noActiveLesson: "Keine aktive Lektion",
    backToLearn: "Zurueck zu Lernen",
    question: "Frage",
    whichBirdImage: "Welcher Vogel ist auf diesem Bild zu sehen?",
    whichBirdAudio: "Hoer genau hin. Welcher Vogel ist das?",
    playing: "Wird abgespielt...",
    tapToHearBird: "Tippe, um den Vogelruf zu hoeren",
    replay: "Erneut abspielen",
    playSound: "Ton abspielen",
    noResultsYet: "Noch keine Ergebnisse",
    sessionComplete: "Sitzung abgeschlossen",
    correctCount: "{score}/{total} richtig",
    earnedXp: "Du hast in dieser Runde {xp} XP erhalten.",
    needsReview: "Noch einmal ueben",
    nothingMissed: "Nichts falsch. Saubere Runde.",
    startAnotherLesson: "Neue Lektion starten",
    viewProfile: "Profil ansehen",
    profile: "Profil",
    recentSessions: "Letzte Sitzungen",
    noSessionsYet: "Noch keine Sitzungen. Starte eine Lektion, um deine Historie aufzubauen.",
    streakDays: "Serie {count} Tage",
    levelXp: "Level {level} - {xp} XP",
    lessonCountMeta: "{lessons} Lektionen - {species} Arten erfasst",
    nextLessonMeta: "{questions} Fragen - {types}",
    imageQuiz: "Bildquiz",
    audioQuiz: "Audioquiz",
    and: " + ",
    languageNative: "Deutsch",
    languageAlt: "English",
    languageToggleA11y: "Sprache wechseln",
    daySuffix: "T",
  },
  en: {
    tabHome: "Home",
    tabLearn: "Learn",
    tabProfile: "Profile",
    appName: "Bird Quiz",
    homeTitle: "Recognize birds by sight and sound.",
    homeSubtitle:
      "Short offline lessons, local progress, and a learning engine that can later grow beyond birds.",
    continueLearning: "Continue Learning",
    xp: "XP",
    streak: "Streak",
    mastered: "Mastered",
    accuracy: "Accuracy",
    sessions: "Sessions",
    currentPack: "Current Pack",
    upNext: "Up Next",
    allLessonsComplete: "All lessons complete",
    reviewMasteredSpecies: "Review mastered species to keep your streak alive.",
    lessonPath: "Lesson Path",
    lessonPathSubtitle:
      "Work through short rounds and unlock the next lesson by building steady mastery.",
    couldNotStartLesson: "Could not start lesson",
    pleaseTryAgain: "Please try again.",
    start: "Start",
    locked: "Locked",
    averageMastery: "Average mastery",
    questions: "questions",
    noActiveLesson: "No active lesson",
    backToLearn: "Back to Learn",
    question: "Question",
    whichBirdImage: "Which bird is shown here?",
    whichBirdAudio: "Listen closely. Which bird made this sound?",
    playing: "Playing...",
    tapToHearBird: "Tap to hear the bird call",
    replay: "Replay",
    playSound: "Play Sound",
    noResultsYet: "No results yet",
    sessionComplete: "Session Complete",
    correctCount: "{score}/{total} correct",
    earnedXp: "You earned {xp} XP this round.",
    needsReview: "Needs Review",
    nothingMissed: "Nothing missed. Nice clean round.",
    startAnotherLesson: "Start Another Lesson",
    viewProfile: "View Profile",
    profile: "Profile",
    recentSessions: "Recent Sessions",
    noSessionsYet: "No sessions yet. Start a lesson to build your history.",
    streakDays: "Streak {count} days",
    levelXp: "Level {level} - {xp} XP",
    lessonCountMeta: "{lessons} lessons - {species} species tracked",
    nextLessonMeta: "{questions} questions - {types}",
    imageQuiz: "Image quiz",
    audioQuiz: "Audio quiz",
    and: " + ",
    languageNative: "Deutsch",
    languageAlt: "English",
    languageToggleA11y: "Toggle language",
    daySuffix: "d",
  },
} as const;

const collections = {
  de: {
    "birds-europe": "Haeufige Gartenvogel",
  },
  en: {
    "birds-europe": "Common Garden Birds",
  },
} as const;

const lessons = {
  de: {
    "lesson-garden-basics": "Gartenvoegel Basics",
    "lesson-garden-sounds": "Gartenklaenge",
  },
  en: {
    "lesson-garden-basics": "Garden Basics",
    "lesson-garden-sounds": "Garden Sounds",
  },
} as const;

const species = {
  de: {
    robin: "Rotkehlchen",
    blackbird: "Amsel",
    "blue-tit": "Blaumeise",
    "great-tit": "Kohlmeise",
    wren: "Zaunkoenig",
    goldfinch: "Stieglitz",
    greenfinch: "Gruenfink",
    chaffinch: "Buchfink",
    "song-thrush": "Singdrossel",
    "mistle-thrush": "Misteldrossel",
    starling: "Star",
    redstart: "Gartenrotschwanz",
  },
  en: {
    robin: "Robin",
    blackbird: "Blackbird",
    "blue-tit": "Blue Tit",
    "great-tit": "Great Tit",
    wren: "Wren",
    goldfinch: "Goldfinch",
    greenfinch: "Greenfinch",
    chaffinch: "Chaffinch",
    "song-thrush": "Song Thrush",
    "mistle-thrush": "Mistle Thrush",
    starling: "Starling",
    redstart: "Redstart",
  },
} as const;

type UiKey = keyof typeof ui.de;

export function translate(
  language: Language,
  key: UiKey,
  values?: Record<string, string | number>
) {
  let template = String(ui[language][key]);

  if (!values) {
    return template;
  }

  for (const [token, value] of Object.entries(values)) {
    template = template.replace(`{${token}}`, String(value));
  }

  return template;
}

export function translateCollection(language: Language, collectionId: string) {
  return collections[language][collectionId as keyof typeof collections.de] ?? collectionId;
}

export function translateLesson(language: Language, lessonId: string) {
  return lessons[language][lessonId as keyof typeof lessons.de] ?? lessonId;
}

export function translateSpecies(language: Language, speciesId: string) {
  return species[language][speciesId as keyof typeof species.de] ?? speciesId;
}
