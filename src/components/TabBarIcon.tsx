import { StyleSheet, Text } from "react-native";

type TabBarIconProps = {
  name: "home" | "trail-sign" | "person";
  color: string;
  size: number;
};

const iconMap: Record<TabBarIconProps["name"], string> = {
  home: "H",
  person: "P",
  "trail-sign": "L",
};

export function TabBarIcon({ name, color, size }: TabBarIconProps) {
  return (
    <Text style={[styles.icon, { color, fontSize: Math.max(16, size - 2) }]}>
      {iconMap[name]}
    </Text>
  );
}

const styles = StyleSheet.create({
  icon: {
    fontWeight: "800",
  },
});
