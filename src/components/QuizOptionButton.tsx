import { Pressable, StyleSheet, Text } from "react-native";

import { palette } from "../theme/palette";

type QuizOptionButtonProps = {
  label: string;
  onPress: () => void;
  state: "idle" | "correct" | "incorrect";
  disabled?: boolean;
};

export function QuizOptionButton({
  label,
  onPress,
  state,
  disabled = false,
}: QuizOptionButtonProps) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        state === "correct" && styles.correct,
        state === "incorrect" && styles.incorrect,
        pressed && !disabled && styles.pressed,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: palette.panel,
    borderColor: palette.border,
    borderRadius: 8,
    borderWidth: 1,
    minHeight: 60,
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  pressed: {
    opacity: 0.9,
  },
  correct: {
    backgroundColor: palette.correct,
    borderColor: palette.correct,
  },
  incorrect: {
    backgroundColor: palette.incorrect,
    borderColor: palette.incorrect,
  },
  label: {
    color: palette.text,
    fontSize: 16,
    fontWeight: "700",
  },
});
