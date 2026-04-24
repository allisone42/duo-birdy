import { StyleSheet, View } from "react-native";

import { palette } from "../theme/palette";

type ProgressBarProps = {
  progress: number;
};

export function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${Math.max(0, Math.min(progress, 1)) * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    backgroundColor: palette.panel,
    borderRadius: 999,
    height: 10,
    overflow: "hidden",
  },
  fill: {
    backgroundColor: palette.gold,
    height: "100%",
  },
});
