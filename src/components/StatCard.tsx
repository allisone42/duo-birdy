import { StyleSheet, Text, View } from "react-native";

import { palette } from "../theme/palette";

type StatCardProps = {
  label: string;
  value: string;
  accent: string;
};

export function StatCard({ label, value, accent }: StatCardProps) {
  return (
    <View style={styles.card}>
      <View style={[styles.dot, { backgroundColor: accent }]} />
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    gap: 8,
    minHeight: 104,
    padding: 14,
  },
  dot: {
    borderRadius: 999,
    height: 10,
    width: 10,
  },
  label: {
    color: palette.mutedText,
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  value: {
    color: palette.text,
    fontSize: 22,
    fontWeight: "800",
  },
});
