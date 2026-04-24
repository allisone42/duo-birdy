import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";

import { LanguageToggle } from "../../src/components/LanguageToggle";
import { ProgressBar } from "../../src/components/ProgressBar";
import { QuizOptionButton } from "../../src/components/QuizOptionButton";
import { Screen } from "../../src/components/Screen";
import { useAppState } from "../../src/state/AppProvider";
import { palette } from "../../src/theme/palette";

export default function QuizScreen() {
  const { collectionId } = useLocalSearchParams<{ collectionId: string }>();
  const { activeSession, collection, completeSession, getSpeciesName, t } = useAppState();
  const [index, setIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answerLog, setAnswerLog] = useState<{ questionId: string; speciesId: string; correct: boolean }[]>([]);

  const question = activeSession?.questions[index];
  const audioSource = question?.type === "audio_mc" ? question.media.assetModule : null;
  const player = useAudioPlayer(audioSource ?? undefined);
  const audioStatus = useAudioPlayerStatus(player);

  useEffect(() => {
    if (audioSource) {
      player.replace(audioSource);
      player.pause();
      player.seekTo(0).catch(() => {
        // ignore initial seek errors on web/native load transitions
      });
    }
  }, [audioSource, player, question?.id]);

  useEffect(() => {
    return () => {
      player.pause();
    };
  }, [player]);

  const progress = useMemo(() => {
    if (!activeSession) {
      return 0;
    }
    return (index + 1) / activeSession.questions.length;
  }, [activeSession, index]);

  if (!activeSession || !question || collection.id !== collectionId) {
    return (
      <Screen>
        <View style={styles.centered}>
          <Text style={styles.title}>{t("noActiveLesson")}</Text>
          <Pressable onPress={() => router.replace("/(tabs)/learn")} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>{t("backToLearn")}</Text>
          </Pressable>
        </View>
      </Screen>
    );
  }

  const currentQuestion = question;

  const handleAnswer = (answerId: string) => {
    if (!question || selectedAnswer) {
      return;
    }

    const correct = answerId === currentQuestion.correctAnswer;
    setSelectedAnswer(answerId);
    setAnswerLog((current) => [
      ...current,
      { questionId: currentQuestion.id, speciesId: currentQuestion.speciesId, correct },
    ]);

    setTimeout(async () => {
      if (!activeSession) {
        return;
      }

      const nextIndex = index + 1;
      if (nextIndex < activeSession.questions.length) {
        setIndex(nextIndex);
        setSelectedAnswer(null);
        return;
      }

      await completeSession(activeSession, [
        ...answerLog,
        { questionId: currentQuestion.id, speciesId: currentQuestion.speciesId, correct },
      ]);
      router.replace("/results");
    }, 700);
  };

  const promptText =
    currentQuestion.type === "image_mc"
      ? t("whichBirdImage")
      : t("whichBirdAudio");

  return (
    <Screen>
      <View style={styles.container}>
        <LanguageToggle />
        <View style={styles.top}>
          <Text style={styles.counter}>
            {t("question")} {index + 1} / {activeSession.questions.length}
          </Text>
          <ProgressBar progress={progress} />
        </View>

        <View style={styles.card}>
          <Text style={styles.prompt}>{promptText}</Text>

          {currentQuestion.type === "image_mc" ? (
            <Image source={currentQuestion.media.assetModule} style={styles.image} resizeMode="cover" />
          ) : (
            <View style={styles.audioCard}>
              <Text style={styles.audioHint}>
                {audioStatus.playing ? t("playing") : t("tapToHearBird")}
              </Text>
              <Pressable
                onPress={() => {
                  player.seekTo(0).catch(() => {
                    // best effort reset
                  });
                  player.play();
                }}
                style={({ pressed }) => [styles.playButton, pressed && styles.playButtonPressed]}
              >
                <Text style={styles.playButtonText}>
                  {audioStatus.playing ? t("replay") : t("playSound")}
                </Text>
              </Pressable>
            </View>
          )}

          <View style={styles.options}>
            {currentQuestion.options.map((optionId) => {
              const isCorrect = optionId === currentQuestion.correctAnswer;
              const isSelected = optionId === selectedAnswer;
              const state =
                selectedAnswer == null
                  ? "idle"
                  : isCorrect
                    ? "correct"
                    : isSelected
                      ? "incorrect"
                      : "idle";

              return (
                <QuizOptionButton
                  key={optionId}
                  label={getSpeciesName(optionId)}
                  onPress={() => handleAnswer(optionId)}
                  state={state}
                  disabled={selectedAnswer !== null}
                />
              );
            })}
          </View>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 18,
  },
  top: {
    gap: 10,
  },
  counter: {
    color: palette.mutedText,
    fontSize: 14,
    fontWeight: "700",
  },
  card: {
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    gap: 18,
    padding: 18,
  },
  prompt: {
    color: palette.text,
    fontSize: 24,
    fontWeight: "800",
  },
  image: {
    borderRadius: 8,
    height: 240,
    width: "100%",
  },
  audioCard: {
    alignItems: "center",
    backgroundColor: palette.panel,
    borderRadius: 8,
    gap: 16,
    padding: 24,
  },
  audioHint: {
    color: palette.mutedText,
    fontSize: 15,
    textAlign: "center",
  },
  playButton: {
    backgroundColor: palette.gold,
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  playButtonPressed: {
    opacity: 0.85,
  },
  playButtonText: {
    color: palette.background,
    fontSize: 16,
    fontWeight: "800",
  },
  options: {
    gap: 12,
  },
  centered: {
    alignItems: "center",
    flex: 1,
    gap: 16,
    justifyContent: "center",
  },
  title: {
    color: palette.text,
    fontSize: 24,
    fontWeight: "800",
  },
  primaryButton: {
    backgroundColor: palette.gold,
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  primaryButtonText: {
    color: palette.background,
    fontSize: 16,
    fontWeight: "800",
  },
});
