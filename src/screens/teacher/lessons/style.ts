import { StyleSheet } from "react-native";
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from "../../../theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  scrollContent: {
    padding: 12,
    paddingBottom: 85, // Space for bottom tab & FAB
  },

  // 1. TOP TOGGLE
  viewToggleContainer: {
    flexDirection: "row",
    backgroundColor: "#EEF2F6",
    borderRadius: RADIUS.md,
    padding: 2,
    marginBottom: 10,
  },
  viewToggleBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
    borderRadius: RADIUS.sm + 2,
    gap: 4,
  },
  viewToggleBtnActive: {
    backgroundColor: COLORS.white,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  viewToggleText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 12,
    color: "#64748B",
  },
  viewToggleTextActive: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    color: COLORS.dark,
  },

  // 2. SUMMARY METRIC CARDS
  metricsRow: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 10,
  },
  metricCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingVertical: 7,
    alignItems: "center",
    justifyContent: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
  },
  metricValue: {
    fontFamily: TYPOGRAPHY.fontFamily.headingBold,
    fontSize: 16,
    color: COLORS.dark,
    marginBottom: 1,
  },
  metricValuePlanned: {
    color: "#2563EB",
  },
  metricValueDone: {
    color: "#16A34A",
  },
  metricValueDraft: {
    color: "#D97706",
  },
  metricLabel: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10,
    color: "#64748B",
  },

  // 3. SEARCH & FILTERS
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingHorizontal: 10,
    height: 36,
    marginBottom: 8,
  },
  searchIcon: {
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 12,
    color: COLORS.dark,
    paddingVertical: 0,
  },
  clearSearchBtn: {
    padding: 3,
  },

  filtersRow: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 10,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: RADIUS.round,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  filterChipActive: {
    backgroundColor: COLORS.dark,
    borderColor: COLORS.dark,
  },
  filterChipText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 11,
    color: "#334155",
  },
  filterChipTextActive: {
    color: COLORS.white,
  },

  // 4. LESSON CARDS
  cardsList: {
    gap: 8,
  },
  lessonCard: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 11,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
  },
  lessonCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  lessonTitle: {
    flex: 1,
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 13,
    color: "#0F172A",
    marginRight: 6,
  },
  statusBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADIUS.round,
  },
  statusBadgePlanned: {
    backgroundColor: "#EFF6FF",
  },
  statusBadgeCompleted: {
    backgroundColor: "#ECFDF5",
  },
  statusBadgeDraft: {
    backgroundColor: "#FEF3C7",
  },
  statusText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 10,
  },
  statusTextPlanned: {
    color: "#2563EB",
  },
  statusTextCompleted: {
    color: "#059669",
  },
  statusTextDraft: {
    color: "#D97706",
  },
  lessonSubtitle: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 11,
    color: "#64748B",
    marginTop: 2,
  },
  lessonFooter: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    gap: 12,
  },
  footerMetaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  footerMetaText: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10,
    color: "#64748B",
  },

  // 5. WEEKLY AGENDA SPECIFICS
  weekNavigatorRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  weekNavButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  weekNavArrow: {
    width: 28,
    height: 28,
    borderRadius: RADIUS.round,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
    justifyContent: "center",
  },
  currentWeekBtn: {
    paddingHorizontal: 9,
    height: 28,
    borderRadius: RADIUS.round,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
    justifyContent: "center",
  },
  currentWeekText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 11,
    color: COLORS.dark,
  },
  weekRangeContainer: {
    alignItems: "flex-end",
  },
  weekRangeLabel: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10,
    color: "#94A3B8",
  },
  weekRangeText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 11,
    color: COLORS.dark,
  },

  daysStrip: {
    flexDirection: "row",
    gap: 4,
    marginBottom: 10,
  },
  dayPill: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 16,
    paddingVertical: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  dayPillActive: {
    backgroundColor: COLORS.dark,
    borderColor: COLORS.dark,
  },
  dayName: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 10,
    color: "#64748B",
    marginBottom: 1,
  },
  dayNameActive: {
    color: "#FFFFFF",
  },
  dayDate: {
    fontFamily: TYPOGRAPHY.fontFamily.headingBold,
    fontSize: 13,
    color: COLORS.dark,
  },
  dayDateActive: {
    color: "#FFFFFF",
  },
  dayDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.dark,
    marginTop: 3,
  },
  dayDotActive: {
    backgroundColor: COLORS.primary,
  },

  agendaDayHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 8,
  },
  agendaDayTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 13,
    color: COLORS.dark,
  },
  agendaDaySubtitle: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10,
    color: "#64748B",
    marginTop: 1,
  },

  // EMPTY STATE
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 32,
  },
  emptyStateText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 12,
    color: "#94A3B8",
    marginTop: 6,
  },
});
