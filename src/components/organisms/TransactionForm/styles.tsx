import { colors, palette, radii, spacing, typography } from "@/src/styles";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background,
    gap: spacing.md,
    paddingTop: 40,
  },
  coontentSpacing: {
    padding: spacing.md,
    paddingHorizontal: 24,
    flexDirection: "column",
    gap: spacing.lg,
  },
  transactionType: {
    flexDirection: "column",
    alignItems: "center",
  },
  line: {
    height: 3,
    width: 30,
    borderRadius: radii.sm,
    backgroundColor: palette.gray[0],
  },
  contentTypeTransaction: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  transactionTypeButton: {
    color: colors.text_title,
  },
  inputValueContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    justifyContent: "flex-end",
  },
  inputValueText: {
    color: colors.text_title,
    fontSize: typography.size["4xl"],
  },
  paymentStatusButton: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background + "50",
    padding: spacing.md,
    width: "50%",
  },
  textpaymentStatusButton: {
    color: colors.text_title,
  },
  contentPaymentStatus: {
    flexDirection: "row",
  },
});
