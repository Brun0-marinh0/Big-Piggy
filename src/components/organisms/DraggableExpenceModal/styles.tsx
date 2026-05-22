import { colors, spacing, typography } from "@/src/styles";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  textSubtitle: {
    color: colors.text_subtitle,
    fontSize: typography.size.lg,
    fontWeight: typography.weight.regular,
  },
  contentHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: spacing.lg,
  },
});
