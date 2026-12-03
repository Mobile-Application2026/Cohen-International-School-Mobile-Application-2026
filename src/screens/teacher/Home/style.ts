import { StyleSheet, Dimensions } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS, SHADOWS } from "../../../theme";

const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xxxl,
  },

  // =========================================================
  // 2x2 STATS GRID (Responsive)
  // =========================================================
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 10,
    marginBottom: SPACING.md,
  },
});

