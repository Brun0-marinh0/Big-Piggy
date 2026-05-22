import { colors, palette, radii, spacing, typography } from "@/src/styles";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderColor: colors.borderColor,
    borderBottomWidth: 1,
    padding: spacing.sm,
    justifyContent: "space-between",
  },
  contentCategory: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  textCategory: {
    color: colors.text_subtitle,
    fontWeight: typography.weight.bold,
    fontSize: typography.size.lg,
  },
  textCaption: {
    color: colors.text_caption,
    fontSize: typography.size.sm,
  },
  textAmount: {
    color: colors.text_title,
    fontWeight: typography.weight.regular,
    fontSize: typography.size.lg,
  },
  textExpense: {
    color: palette.red[500],
  },
  typePill: {
    backgroundColor: colors.surface,
    paddingHorizontal: 6,
    borderRadius: radii.full,
    textAlign: "center",
  },
});
