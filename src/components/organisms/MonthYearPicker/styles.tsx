import { colors, palette, radii, spacing, typography } from "@/src/styles";
import { StyleSheet } from "react-native";

export const ITEM_HEIGHT = 44;

export const styles = StyleSheet.create({
  buttonSelectDate: {
    backgroundColor: colors.surface_bright,
    borderWidth: 1,
    borderColor: colors.surface,
    borderRadius: radii.full,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  textButtonSelectDate: {
    color: colors.text_caption,
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "flex-end",
  },
  pickerContainer: {
    backgroundColor: palette.gray[900],
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingBottom: spacing.xl,
  },
  pickerHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.surface,
  },
  pickerTitle: {
    color: colors.text_title,
    fontSize: typography.size.lg,
    fontWeight: typography.weight.semibold,
  },
  cancelText: {
    color: colors.text_caption,
    fontSize: typography.size.md,
  },
  confirmText: {
    color: colors.primary,
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
  },
  pickerRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  pickerColumn: {
    flex: 1,
    height: ITEM_HEIGHT * 5,
    overflow: "hidden",
  },
  yearColumn: {
    width: 100,
    height: ITEM_HEIGHT * 5,
    overflow: "hidden",
  },
  selectionIndicator: {
    position: "absolute",
    top: ITEM_HEIGHT * 2,
    width: "100%",
    height: ITEM_HEIGHT,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.surface,
    zIndex: 1,
  },
  scrollContentContainer: {
    paddingVertical: ITEM_HEIGHT * 2,
  },
  itemRow: {
    height: ITEM_HEIGHT,
    justifyContent: "center",
    alignItems: "center",
  },
  itemTextActive: {
    color: colors.text_title,
    fontSize: 18,
  },
  itemTextInactive: {
    color: palette.gray[200],
    fontSize: 14,
  },
});
