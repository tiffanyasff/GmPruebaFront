import { StyleSheet } from "react-native";
import { colors } from "./colors";

export const globalStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  text: {
    color: colors.foreground,
    fontSize: 14,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.foreground,
  },

  subtitle: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
});
