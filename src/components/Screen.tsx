import { ReactNode } from "react";
import { SafeAreaView, StyleSheet, View } from "react-native";

import { palette } from "../theme/palette";

type ScreenProps = {
  children: ReactNode;
};

export function Screen({ children }: ScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.inner}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: palette.background,
    flex: 1,
  },
  inner: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 14,
  },
});
