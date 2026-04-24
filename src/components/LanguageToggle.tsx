import { Pressable, StyleSheet, Text, View } from "react-native";

import { useAppState } from "../state/AppProvider";
import { palette } from "../theme/palette";

export function LanguageToggle() {
  const { language, setLanguage, t } = useAppState();

  return (
    <View accessibilityLabel={t("languageToggleA11y")} style={styles.wrapper}>
      <Pressable
        onPress={() => setLanguage("de")}
        style={({ pressed }) => [
          styles.button,
          language === "de" && styles.buttonActive,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={[styles.label, language === "de" && styles.labelActive]}>{t("languageNative")}</Text>
      </Pressable>
      <Pressable
        onPress={() => setLanguage("en")}
        style={({ pressed }) => [
          styles.button,
          language === "en" && styles.buttonActive,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={[styles.label, language === "en" && styles.labelActive]}>{t("languageAlt")}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignSelf: "flex-end",
    backgroundColor: palette.panel,
    borderColor: palette.border,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    marginBottom: 12,
    overflow: "hidden",
  },
  button: {
    minWidth: 88,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  buttonActive: {
    backgroundColor: palette.gold,
  },
  buttonPressed: {
    opacity: 0.88,
  },
  label: {
    color: palette.text,
    fontSize: 14,
    fontWeight: "700",
    textAlign: "center",
  },
  labelActive: {
    color: palette.background,
  },
});
